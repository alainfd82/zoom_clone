'use client';

import { useCall, useCallStateHooks } from '@stream-io/video-react-sdk';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Phone } from 'lucide-react';

const EndCallButton = () => {
  const call = useCall();
  const router = useRouter();

  const { useLocalParticipant } = useCallStateHooks();
  const localParticipant = useLocalParticipant();

  const isMeetingOwner = localParticipant?.userId === call?.state.createdBy?.id;

  if (!isMeetingOwner) return null;

  return (
    <Button
      onClick={async () => {
        await call?.endCall();
        router.push('/');
      }}
      className="rounded-full bg-red-500 hover:cursor-pointer hover:bg-red-400"
    >
      End Call for Everyone
    </Button>
  );
};

export default EndCallButton;
