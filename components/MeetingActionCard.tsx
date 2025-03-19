import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface ActionCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className: string;
  handleCick: () => void;
}

const MeetingActionCard = ({
  icon,
  title,
  description,
  className,
  handleCick,
}: ActionCardProps) => {
  return (
    <div
      onClick={handleCick}
      className={cn(
        'flex min-h-[260px] w-full cursor-pointer flex-col justify-between rounded-[14px] px-4 py-6',
        className,
      )}
    >
      <div className="flex-center glassmorphism size-12 rounded-[10px]">{icon}</div>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-lg font-normal">{description}</p>
      </div>
    </div>
  );
};

export default MeetingActionCard;
