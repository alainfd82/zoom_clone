import MeetingTypeList from '@/components/MeetingTypeList';
import React from 'react';

const Home = () => {
  const now = new Date();
  const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: 'numeric' });
  const date = now.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    weekday: 'long',
  });

  return (
    <section className="flex size-full flex-col gap-10 text-white">
      <div className="bg-hero h-[300px] w-full rounded-[20px] bg-cover">
        <div className="flex h-full flex-col justify-between px-5 py-8 lg:p-11">
          <h2 className="glassmorphism max-w-[270px] rounded py-2 text-center text-base">
            Upcoming Meeting at: 12:30 PM
          </h2>
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-extrabold lg:text-7xl">{time}</h1>
            <p className="text-sky-1 text-lg font-medium lg:text-2xl">{date}</p>
          </div>
        </div>
      </div>

      <MeetingTypeList />
    </section>
  );
};

export default Home;
