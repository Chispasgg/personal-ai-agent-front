import { useState } from "react";
import { ChevronDown, ChevronRight, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface JsonViewerProps {
  data: any;
  defaultExpanded?: boolean;
}

const syntaxHighlight = (json: string) => {
  json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return json.replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
    (match) => {
      let cls = 'text-primary';
      if (/^"/.test(match)) {
        if (/:$/.test(match)) {
          cls = 'text-accent font-semibold';
        } else {
          cls = 'text-success';
        }
      } else if (/true|false/.test(match)) {
        cls = 'text-chart-2 font-medium';
      } else if (/null/.test(match)) {
        cls = 'text-muted-foreground italic';
      } else {
        cls = 'text-chart-1';
      }
      return `<span class="${cls}">${match}</span>`;
    }
  );
};

export const JsonViewer = ({ data, defaultExpanded = true }: JsonViewerProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedJson = JSON.stringify(data, null, 2);
  const highlightedJson = syntaxHighlight(formattedJson);

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-medium">Session Data</h4>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-8"
        >
          {copied ? (
            <Check className="h-4 w-4 text-success" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </Button>
      </div>
      <div className="bg-muted/50 border border-border rounded-lg p-4 overflow-x-auto max-h-[600px] overflow-y-auto">
        <pre 
          className="text-xs font-mono leading-relaxed"
          dangerouslySetInnerHTML={{ __html: highlightedJson }}
        />
      </div>
    </div>
  );
};

interface CollapsibleJsonNodeProps {
  data: any;
  level?: number;
  defaultExpanded?: boolean;
}

export const CollapsibleJsonNode = ({
  data,
  level = 0,
  defaultExpanded = true,
}: CollapsibleJsonNodeProps) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  if (typeof data !== "object" || data === null) {
    return <span className="text-primary">{JSON.stringify(data)}</span>;
  }

  const isArray = Array.isArray(data);
  const entries = Object.entries(data);
  const indent = level * 16;

  return (
    <div style={{ marginLeft: `${indent}px` }}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-1 hover:bg-muted rounded px-1"
      >
        {isExpanded ? (
          <ChevronDown className="h-3 w-3" />
        ) : (
          <ChevronRight className="h-3 w-3" />
        )}
        <span className="font-mono text-xs">
          {isArray ? "[" : "{"} {entries.length} items {isArray ? "]" : "}"}
        </span>
      </button>
      {isExpanded && (
        <div className="ml-4">
          {entries.map(([key, value]) => (
            <div key={key} className="font-mono text-xs">
              <span className="text-muted-foreground">{key}:</span>{" "}
              <CollapsibleJsonNode data={value} level={level + 1} defaultExpanded={false} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
