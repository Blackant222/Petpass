import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ChatWindow } from './_components/chat-window';
import { petData, timelineEvents } from '@/lib/data';

export default function ChatbotPage() {
  // For demonstration, we'll use the first pet and their timeline.
  const pet = petData[0];
  const healthTimeline =
    timelineEvents[pet.id]
      ?.map((e) => `${e.date}: ${e.title} - ${e.description}`)
      .join('\n') || 'No health events recorded.';

  return (
    <div className="flex flex-col gap-8 h-[85vh]">
      <PageHeader
        title="AI Chatbot"
        description="Your pocket vet buddy. Ask questions about your pet's health."
      />
      <div className="flex-1">
        <ChatWindow pet={pet} healthTimeline={healthTimeline} />
      </div>
    </div>
  );
}
