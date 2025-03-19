import { avatarImages } from '@/constants';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import React, { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { CopyIcon } from 'lucide-react';

interface MeetingCardProps {
  icon: ReactNode;
  title: string;
  date: string;
  isPreviousMeeting?: boolean;
  isRecording?: boolean;
  buttonIcon?: ReactNode;
  buttonText?: string;
  handleClick?: () => void;
  link: string;
}

const MeetingCard = ({
  icon,
  title,
  date,
  isPreviousMeeting,
  isRecording,
  buttonIcon,
  handleClick,
  link,
  buttonText,
}: MeetingCardProps) => {
  return (
    <section className="bg-dark-1 flex min-h-[258px] w-full flex-col justify-between rounded-[14px] px-5 py-8 xl:max-w-[568px]">
      <article className="flex flex-col gap-5">
        {/* <Image src={icon} alt="upcoming" width={28} height={28} /> */}
        {icon}
        <div className="flex justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="text-base font-normal">{date}</p>
          </div>
        </div>
      </article>
      <article className={cn('relative flex justify-center', {})}>
        {!isRecording && (
          <div className="relative flex flex-1 max-sm:hidden">
            {avatarImages.map((img, index) => (
              <Image
                key={index}
                src={img}
                alt="attendees"
                width={40}
                height={40}
                className={cn('rounded-full', { absolute: index > 0 })}
                style={{ top: 0, left: index * 28 }}
              />
            ))}
            <div className="flex-center border-dark-3 bg-dark-4 absolute left-[136px] size-10 rounded-full border-[5px]">
              +5
            </div>
          </div>
        )}
        {!isPreviousMeeting && (
          <div className={cn('flex justify-between gap-2', { 'w-full': isRecording })}>
            <Button
              onClick={handleClick}
              className={cn('bg-blue-1 px-6', { 'w-1/2': isRecording })}
            >
              {buttonIcon}
              {buttonText}
            </Button>
            <Button
              onClick={() => {
                navigator.clipboard.writeText(link);
                toast.info('Link Copied');
              }}
              className={cn('bg-dark-4 px-6', { 'w-1/2': isRecording })}
            >
              <CopyIcon width={18} height={18} />
              Copy Link
            </Button>
          </div>
        )}
      </article>
    </section>
  );
};

export default MeetingCard;
