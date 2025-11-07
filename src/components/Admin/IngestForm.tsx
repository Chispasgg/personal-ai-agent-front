import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { triggerIngest } from "@/api/chat";
import { toast } from "sonner";
import { Loader2, Upload } from "lucide-react";

interface IngestFormProps {
  apiKey: string;
}

export const IngestForm = ({ apiKey }: IngestFormProps) => {
  const [kbPath, setKbPath] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [lastResult, setLastResult] = useState<{ status: string; message: string } | null>(null);

  const handleIngest = async () => {
    if (!apiKey) {
      toast.error("API key is required");
      return;
    }

    setIsLoading(true);
    setLastResult(null);

    try {
      const request = kbPath.trim() ? { kb_path: kbPath } : {};
      const result = await triggerIngest(request, apiKey);
      setLastResult(result);
      toast.success("Ingest triggered successfully");
    } catch (error) {
      console.error("Ingest error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Trigger Knowledge Base Ingest
        </CardTitle>
        <CardDescription>
          Start the ingestion process for the knowledge base
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="kb-path">Knowledge Base Path (Optional)</Label>
          <Input
            id="kb-path"
            type="text"
            value={kbPath}
            onChange={(e) => setKbPath(e.target.value)}
            placeholder="Leave empty to use default path"
            disabled={isLoading}
          />
        </div>

        <Button
          onClick={handleIngest}
          disabled={!apiKey || isLoading}
          className="w-full"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Upload className="mr-2 h-4 w-4" />
              Trigger Ingest
            </>
          )}
        </Button>

        {lastResult && (
          <div className="p-4 rounded-lg bg-muted space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Status:</span>
              <span
                className={`text-sm font-semibold ${
                  lastResult.status === "success" ? "text-success" : "text-warning"
                }`}
              >
                {lastResult.status}
              </span>
            </div>
            <div>
              <span className="text-sm font-medium">Message:</span>
              <p className="text-sm text-muted-foreground mt-1">{lastResult.message}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
