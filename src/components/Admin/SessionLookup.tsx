import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession } from "@/api/chat";
import { toast } from "sonner";
import { Loader2, Search } from "lucide-react";
import { JsonViewer } from "../JsonViewer";
import { sessionIdSchema } from "@/lib/validators";

interface SessionLookupProps {
  apiKey: string;
}

export const SessionLookup = ({ apiKey }: SessionLookupProps) => {
  const [sessionId, setSessionId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionData, setSessionData] = useState<any>(null);
  const [error, setError] = useState("");

  const handleLookup = async () => {
    setError("");
    
    // Validate session ID
    const validation = sessionIdSchema.safeParse(sessionId);
    if (!validation.success) {
      setError(validation.error.errors[0].message);
      return;
    }

    if (!apiKey) {
      toast.error("API key is required");
      return;
    }

    setIsLoading(true);
    setSessionData(null);

    try {
      const data = await getSession(sessionId, apiKey);
      setSessionData(data);
      toast.success("Session retrieved successfully");
    } catch (error) {
      console.error("Session lookup error:", error);
      setSessionData(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Search className="h-5 w-5" />
          Session Lookup
        </CardTitle>
        <CardDescription>
          Retrieve session data by session ID
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="lookup-session-id">
            Session ID <span className="text-destructive">*</span>
          </Label>
          <Input
            id="lookup-session-id"
            type="text"
            value={sessionId}
            onChange={(e) => {
              setSessionId(e.target.value);
              setError("");
            }}
            placeholder="Enter session ID (min 3 characters)"
            disabled={isLoading}
            className={error ? "border-destructive" : ""}
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>

        <Button
          onClick={handleLookup}
          disabled={!apiKey || sessionId.length < 3 || isLoading}
          className="w-full"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Retrieving...
            </>
          ) : (
            <>
              <Search className="mr-2 h-4 w-4" />
              Retrieve Session
            </>
          )}
        </Button>

        {sessionData && (
          <div className="mt-4">
            <JsonViewer data={sessionData} />
          </div>
        )}
      </CardContent>
    </Card>
  );
};
