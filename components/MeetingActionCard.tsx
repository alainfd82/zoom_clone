import { cn } from '@/lib/utils';
import Image from 'next/image';

interface ActionCardProps {
  img: string;
  title: string;
  description: string;
  className: string;
  handleCick: () => void;
}

const MeetingActionCard = ({ img, title, description, className, handleCick }: ActionCardProps) => {
  return (
    <div
      onClick={handleCick}
      className={cn(
        'flex min-h-[260px] w-full cursor-pointer flex-col justify-between rounded-[14px] px-4 py-6',
        className,
      )}
    >
      <div className="flex-center glassmorphism size-12 rounded-[10px]">
        <Image src={img} alt="add meeting" width={27} height={27} />
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-lg font-normal">{description}</p>
      </div>
    </div>
  );
};

export default MeetingActionCard;
