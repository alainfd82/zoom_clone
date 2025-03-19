import {
  CalendarArrowDownIcon,
  CalendarArrowUpIcon,
  Home,
  HomeIcon,
  PlusIcon,
  VideoIcon,
} from 'lucide-react';

export const sidebarLinks = [
  { label: 'Home', route: '/', icon: HomeIcon },
  { label: 'Upcoming', route: '/upcoming', icon: CalendarArrowDownIcon },
  { label: 'Previous', route: '/previous', icon: CalendarArrowUpIcon },
  { label: 'Recordings', route: '/recordings', icon: VideoIcon },
  { label: 'Personal Room', route: '/personal-room', icon: PlusIcon },
];

export const avatarImages = [
  '/images/avatar-1.jpeg',
  '/images/avatar-2.jpeg',
  '/images/avatar-3.png',
  '/images/avatar-4.png',
  '/images/avatar-5.png',
];
