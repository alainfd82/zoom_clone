'use client';

import MeetingActionCard from '@/components/MeetingActionCard';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import MeetingModal from './MeetingModal';
import { useUser } from '@clerk/nextjs';
import { Call, useStreamVideoClient } from '@stream-io/video-react-sdk';
import { toast } from 'sonner';
import { Textarea } from '@/components/ui/textarea';
import ReactDatePicker from 'react-datepicker';
import { Calendar, Plus, UserPlus, Video } from 'lucide-react';
import { Input } from '@/components/ui/input';

const MeetingTypeList = () => {
  const router = useRouter();
  const [meetingType, setMeetingType] = useState<
    'isScheduleMeeting' | 'isJoiningMeeting' | 'isInstantMeeting' | undefined
  >();
  const { user } = useUser();
  const client = useStreamVideoClient();
  const [values, setValues] = useState({
    dateTime: new Date(),
    description: '',
    link: '',
  });
  const [callDetails, setCallDetails] = useState<Call>();

  const createMeetting = async () => {
    if (!client || !user) return;

    try {
      if (!values.dateTime) {
        toast.info('Please select a date and time');
        return;
      }

      const id = crypto.randomUUID();
      const call = client.call('default', id);
      if (!call) throw new Error('Failed to create a call');
      const startsAt = values.dateTime.toISOString() || new Date().toISOString();
      const description = values.description || 'Instant Meeting';

      await call.getOrCreate({
        data: {
          starts_at: startsAt,
          custom: { description },
        },
      });

      setCallDetails(call);

      if (!values.description) {
        router.push(`/meeting/${call.id}`);
      }

      toast.success('Meeting Created');
    } catch (error) {
      console.log(error);
      toast.error('Failed to create meeting');
    }
  };

  const meetingLink = `${process.env.NEXT_PUBLIC_BASE_URL}/meeting/${callDetails?.id}`;

  return (
    <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
      <MeetingActionCard
        icon={<Plus />}
        title="New Meeting"
        description="Start an instant meeting"
        handleCick={() => setMeetingType('isInstantMeeting')}
        className="bg-orange-1"
      />
      <MeetingActionCard
        icon={<Calendar />}
        title="Schedule Meeting"
        description="Plan your meeting"
        handleCick={() => setMeetingType('isScheduleMeeting')}
        className="bg-blue-1"
      />
      <MeetingActionCard
        icon={<Video width={27} height={27} />}
        title="View Recordings"
        description="Check out your recordings"
        handleCick={() => router.push('/recordings')}
        className="bg-purple-1"
      />
      <MeetingActionCard
        icon={<UserPlus width={27} height={27} />}
        title="Join Meeting"
        description="Via invitation link"
        handleCick={() => setMeetingType('isJoiningMeeting')}
        className="bg-yellow-1"
      />

      {!callDetails ? (
        <MeetingModal
          isOpen={meetingType === 'isScheduleMeeting'}
          onClose={() => setMeetingType(undefined)}
          title="Create Meeting"
          handleClick={createMeetting}
        >
          <div className="flex flex-col gap-2.5">
            <label className="text-normal text-sky-2 text-base leading-[22px]">
              Add a description
            </label>
            <Textarea
              className="bg-dark-3 border-none focus-visible:ring-0 focus-visible:ring-offset-0"
              onChange={(e) => setValues({ ...values, description: e.target.value })}
            />
          </div>
          <div className="flex flex-col gap-2.5">
            <label className="text-normal text-sky-2 text-base leading-[22px]">
              Select Date and Time
            </label>
            <ReactDatePicker
              selected={values.dateTime}
              showTimeSelect
              timeFormat="HH:mm"
              timeIntervals={15}
              timeCaption="time"
              dateFormat="MMMM d, yyyy h:mm aa"
              className="bg-dark-3 w-full rounded p-2 focus:outline-none"
              onChange={(date) => setValues({ ...values, dateTime: date || new Date() })}
            />
          </div>
        </MeetingModal>
      ) : (
        <MeetingModal
          isOpen={meetingType === 'isScheduleMeeting'}
          onClose={() => setMeetingType(undefined)}
          title="Meeting Creating"
          className="text-center"
          handleClick={() => {
            navigator.clipboard.writeText(meetingLink);
            toast.info('Meeting Created');
          }}
          image="/icons/checked.svg"
          buttonIcon="/icons/copy.svg"
          buttonText="Copy Meeting Link"
        />
      )}
      <MeetingModal
        isOpen={meetingType === 'isInstantMeeting'}
        onClose={() => setMeetingType(undefined)}
        title="Start an Instant Meeting"
        className="text-center"
        buttonText="Start Meeting"
        handleClick={createMeetting}
      />
      <MeetingModal
        isOpen={meetingType === 'isJoiningMeeting'}
        onClose={() => setMeetingType(undefined)}
        title="Type the link here"
        className="text-center"
        buttonText="Join Meeting"
        handleClick={() => router.push(values.link)}
      >
        <Input
          placeholder="Meeting Link"
          className="bg-dark-3 border-none focus-visible:ring-0 focus-visible:ring-offset-0"
          onChange={(e) => setValues({ ...values, link: e.target.value })}
        />
      </MeetingModal>
    </section>
  );
};

export default MeetingTypeList;
