import MeetingContainer from '@/components/MeetingContainer';

const Meeting = async ({ params }: { params: Promise<{ id: string }> }) => {
  const id = (await params).id;

  return (
    <main className="h-screen w-full">
      <MeetingContainer id={id} />
    </main>
  );
};

export default Meeting;
