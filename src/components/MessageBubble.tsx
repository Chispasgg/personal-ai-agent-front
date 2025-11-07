import { cn } from "@/lib/utils";
import { StoredMessage } from "@/lib/storage";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button";
import { Play, Square } from "lucide-react";
import { useAudioPlayer } from "@/hooks/use-audio-player";

interface MessageBubbleProps {
  readonly message: StoredMessage;
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.role === "user";
  const { isPlaying, playAudioFromBase64, stopAudio } = useAudioPlayer();
  const hasAudio = !isUser && message.soundFileBase64;

  const handlePlayAudio = () => {
    if (isPlaying) {
      stopAudio();
    } else if (message.soundFileBase64) {
      playAudioFromBase64(message.soundFileBase64);
    }
  };

  return (
    <div
      className={cn(
        "flex w-full mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-3 shadow-sm",
          isUser
            ? "bg-chat-user text-chat-user-foreground rounded-br-sm"
            : "bg-chat-assistant text-chat-assistant-foreground rounded-bl-sm"
        )}
      >
        <div className="text-sm prose prose-sm max-w-none dark:prose-invert
          prose-p:my-2 prose-p:leading-relaxed
          prose-ul:my-2 prose-ol:my-2 prose-li:my-1
          prose-headings:mt-3 prose-headings:mb-2
          prose-table:my-3 prose-table:border prose-table:border-border
          prose-th:border prose-th:border-border prose-th:bg-muted prose-th:px-3 prose-th:py-2
          prose-td:border prose-td:border-border prose-td:px-3 prose-td:py-2
          prose-code:bg-muted prose-code:px-1 prose-code:py-0.5 prose-code:rounded
          prose-pre:bg-muted prose-pre:border prose-pre:border-border
          break-words">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {message.content}
          </ReactMarkdown>
        </div>
        {message.turnNumber !== undefined && (
          <span className="text-xs opacity-70 mt-1 block">
            Turn {message.turnNumber}
          </span>
        )}
        {hasAudio && (
          <div className="mt-2 pt-2 border-t border-current/20">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePlayAudio}
              className="gap-2"
            >
              {isPlaying ? (
                <>
                  <Square className="h-4 w-4" />
                  Stop Audio
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Play Audio
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
