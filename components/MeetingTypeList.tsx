'use client';

import MeetingActionCard from '@/components/MeetingActionCard';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import MeetingModal from './MeetingModal';
import { useUser } from '@clerk/nextjs';
import { Call, useStreamVideoClient } from '@stream-io/video-react-sdk';
import { toast } from 'sonner';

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

  return (
    <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
      <MeetingActionCard
        img="/icons/add-meeting.svg"
        title="New Meeting"
        description="Start an instant meeting"
        handleCick={() => setMeetingType('isInstantMeeting')}
        className="bg-orange-1"
      />
      <MeetingActionCard
        img="/icons/schedule.svg"
        title="Schedule Meeting"
        description="Plan your meeting"
        handleCick={() => setMeetingType('isScheduleMeeting')}
        className="bg-blue-1"
      />
      <MeetingActionCard
        img="/icons/recordings.svg"
        title="View Recordings"
        description="Check out your recordings"
        handleCick={() => router.push('/recordings')}
        className="bg-purple-1"
      />
      <MeetingActionCard
        img="/icons/join-meeting.svg"
        title="Join Meeting"
        description="Via invitation link"
        handleCick={() => setMeetingType('isJoiningMeeting')}
        className="bg-yellow-1"
      />

      <MeetingModal
        isOpen={meetingType === 'isInstantMeeting'}
        onClose={() => setMeetingType(undefined)}
        title="Start an Instant Meeting"
        className="text-center"
        buttonText="Start Meeting"
        handleClick={createMeetting}
      />
    </section>
  );
};

export default MeetingTypeList;
