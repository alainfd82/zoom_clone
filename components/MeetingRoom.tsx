'use client';
import { cn } from '@/lib/utils';
import {
  CallControls,
  CallingState,
  CallParticipantsList,
  CallStatsButton,
  PaginatedGridLayout,
  SpeakerLayout,
  useCallStateHooks,
} from '@stream-io/video-react-sdk';
import { useMemo, useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LayoutList, Users } from 'lucide-react';
import { DropdownMenuRadioItem } from '@radix-ui/react-dropdown-menu';
import { Button } from '@/components/ui/button';
import EndCallButton from '@/components/EndCallButton';
import Loader from '@/components/Loader';
import { useRouter } from 'next/navigation';

type CallLayoutType = 'speaker-left' | 'speaker-right' | 'grid';

const MeetingRoom = () => {
  const [layout, setLayout] = useState<CallLayoutType>('speaker-left');
  const [showParticipants, setShowParticipants] = useState(false);
  const router = useRouter();
  const { useCallCallingState } = useCallStateHooks();
  const callingState = useCallCallingState();

  const CallLayout = useMemo(() => {
    switch (layout) {
      case 'speaker-left':
        return <SpeakerLayout participantsBarPosition="left" />;
      case 'grid':
        return <PaginatedGridLayout />;
      default:
        return <SpeakerLayout participantsBarPosition="right" />;
    }
  }, [layout]);

  if (callingState === CallingState.JOINING) return <Loader />;

  return (
    <section className="relative h-screen w-full overflow-hidden pt-4 text-white">
      <div className="relative flex size-full items-center justify-center">
        <div className="flex size-full max-w-[1000px] items-center">{CallLayout}</div>
        <div className={cn('ml-2 hidden h-[calc(100vh-86px)]', { block: showParticipants })}>
          <CallParticipantsList onClose={() => setShowParticipants(false)} />
        </div>
      </div>

      <div className="fixed bottom-2 flex w-full flex-wrap items-center justify-center gap-5">
        <CallControls onLeave={() => router.push('/')} />
        <DropdownMenu>
          <div className="flex items-center">
            <DropdownMenuTrigger className="cursor-pointer rounded-full bg-[#19232D] p-2 hover:bg-[#4C535B]">
              <LayoutList size={20} />
            </DropdownMenuTrigger>
          </div>
          <DropdownMenuContent className="border-dark-1 bg-dark-1 text-white">
            <DropdownMenuRadioGroup
              value={layout}
              onValueChange={(value) => setLayout(value as CallLayoutType)}
            >
              {['Grid', 'Speaker-Left', 'Speaker-Right'].map((item) => (
                <div key={item}>
                  <DropdownMenuRadioItem className="cursor-pointer" value={item.toLowerCase()}>
                    {item}
                  </DropdownMenuRadioItem>
                  <DropdownMenuSeparator className="bg-dark-1" />
                </div>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <CallStatsButton />
        <Button
          onClick={() => setShowParticipants((prev) => !prev)}
          className="cursor-pointer rounded-full bg-[#19232D] p-2 hover:bg-[#4C535B]"
        >
          <Users size={20} />
        </Button>
        <EndCallButton />
      </div>
    </section>
  );
};

export default MeetingRoom;
