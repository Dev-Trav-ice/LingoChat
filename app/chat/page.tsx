import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FaMicrophone } from "react-icons/fa";

export default function ChatPage() {
  return (
    <div>
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col py-10 h-screen items-center justify-between">
          <h1 className="text-4xl text-white font-bold mb-6 text-center">
            Chat Page
          </h1>

          <div className="flex w-full items-center gap-2">
            <Input className="text-white " placeholder="Start chatting..." />
            <Button>
              <FaMicrophone className="text-white" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
