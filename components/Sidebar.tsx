'use client';

import { sidebarLinks } from '@/constants';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Sidebar = () => {
  const pathName = usePathname();
  return (
    <section className="bg-dark-1 sticky top-0 left-0 flex h-screen w-fit flex-col justify-between p-6 pt-28 text-white max-sm:hidden lg:w-[264px]">
      <div className="flex flex-1 flex-col gap-6">
        {sidebarLinks.map((link) => {
          const isActive = pathName === link.route;
          return (
            <Link
              href={link.route}
              key={link.route}
              className={cn('flex items-center justify-start gap-4 rounded-md p-4', {
                'bg-blue-1': isActive,
              })}
            >
              <Image src={link.imageUrl} alt={link.label} width={24} height={24} />
              <p className="text-lg font-semibold max-lg:hidden">{link.label}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Sidebar;
