import { cn } from "@/lib/utils";
import { StoredMessage } from "@/lib/storage";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MessageBubbleProps {
  message: StoredMessage;
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.role === "user";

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
      </div>
    </div>
  );
};
