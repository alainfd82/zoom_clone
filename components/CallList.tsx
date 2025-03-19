'use client';

import { useGetCalls } from '@/hooks/useGetCalls';
import { Call, CallRecording } from '@stream-io/video-react-sdk';
import { useEffect, useState } from 'react';
import Loader from '@/components/Loader';
import MeetingCard from './MeetingCard';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { CalendarArrowDown, CalendarArrowUp, PlayIcon, Video } from 'lucide-react';

const CallList = ({ type }: { type: 'ended' | 'upcoming' | 'recordings' }) => {
  const { endedCalls, upcomingCalls, recordingCalls, isLoading } = useGetCalls();
  const [recordings, setRecordings] = useState<CallRecording[]>([]);
  const router = useRouter();
  const [isLoadingRecordings, setIsLoadingRecordings] = useState(false);

  const getCalls = () => {
    switch (type) {
      case 'ended':
        return endedCalls;
      case 'upcoming':
        return upcomingCalls;
      case 'recordings':
        return recordings;
      default:
        return [];
    }
  };

  const getNoCallsMessage = () => {
    switch (type) {
      case 'ended':
        return 'No Previous Calls';
      case 'upcoming':
        return 'No Upcoming Calls';
      case 'recordings':
        return 'No Recordings';
      default:
        return '';
    }
  };

  useEffect(() => {
    if (type === 'recordings')
      (async () => {
        setIsLoadingRecordings(true);
        try {
          const callData = await Promise.all(recordingCalls.map((call) => call.queryRecordings()));
          const recordings = callData
            .filter((call) => call.recordings.length > 0)
            .flatMap((call) => call.recordings);

          setRecordings(recordings);
        } catch (error) {
          console.log(error);
          toast.error('Failed to fetch recordings, try again later.');
        } finally {
          setIsLoadingRecordings(false);
        }
      })();
  }, [type, recordingCalls]);

  const calls = getCalls();
  const noCallMessage = getNoCallsMessage();

  if (isLoading || isLoadingRecordings) return <Loader />;

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      {calls.length > 0 ? (
        calls.map((call: Call | CallRecording) => (
          <MeetingCard
            key={(call as Call).id || (call as CallRecording).filename}
            icon={
              type === 'ended' ? (
                <CalendarArrowUp width={28} height={28} />
              ) : type === 'upcoming' ? (
                <CalendarArrowDown width={28} height={28} />
              ) : (
                <Video width={28} height={28} />
              )
            }
            title={
              (call as Call).state?.custom.description?.substring(0, 20) ||
              (call as CallRecording).filename?.substring(0, 20) ||
              'Personal Meeting'
            }
            date={
              (call as Call).state?.startsAt?.toLocaleString() ||
              new Date((call as CallRecording).start_time).toLocaleString()
            }
            isPreviousMeeting={type === 'ended'}
            buttonIcon={type === 'recordings' ? <PlayIcon /> : null}
            handleClick={
              type === 'recordings'
                ? () => router.push(`${(call as CallRecording).url}`)
                : () => router.push(`/meeting/${(call as Call).id}`)
            }
            link={
              type === 'recordings'
                ? (call as CallRecording).url
                : `${process.env.NEXT_PUBLIC_BASE_URL}/meeting/${(call as Call).id}`
            }
            buttonText={type === 'recordings' ? 'Play' : 'Join'}
            isRecording={type === 'recordings'}
          />
        ))
      ) : (
        <h1>{noCallMessage}</h1>
      )}
    </div>
  );
};

export default CallList;
