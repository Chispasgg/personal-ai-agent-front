import { useState, useEffect } from "react";
import { ApiKeyInput } from "@/components/Admin/ApiKeyInput";
import { IngestForm } from "@/components/Admin/IngestForm";
import { SessionLookup } from "@/components/Admin/SessionLookup";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getHealth } from "@/api/chat";
import { Activity } from "lucide-react";

export default function AdminPage() {
  const [apiKey, setApiKey] = useState("");
  const [healthStatus, setHealthStatus] = useState<"ok" | "error" | "loading">("loading");
  const [healthVersion, setHealthVersion] = useState("");

  useEffect(() => {
    checkHealth();
  }, []);

  const checkHealth = async () => {
    setHealthStatus("loading");
    try {
      const result = await getHealth();
      setHealthStatus("ok");
      setHealthVersion(result.version);
    } catch (error) {
      setHealthStatus("error");
      console.error("Health check failed:", error);
    }
  };

  return (
    <div className="container mx-auto max-w-6xl p-4">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            <span className="text-sm font-medium">Health:</span>
            {healthStatus === "loading" && (
              <Badge variant="secondary">Checking...</Badge>
            )}
            {healthStatus === "ok" && (
              <Badge className="bg-success text-success-foreground">
                OK {healthVersion && `(v${healthVersion})`}
              </Badge>
            )}
            {healthStatus === "error" && (
              <Badge variant="destructive">Failed</Badge>
            )}
          </div>
        </div>
        <p className="text-muted-foreground">
          Administrative operations for the conversational agent
        </p>
      </div>

      <div className="space-y-6">
        {/* API Key Section */}
        <Card>
          <CardHeader>
            <CardTitle>Authentication</CardTitle>
          </CardHeader>
          <CardContent>
            <ApiKeyInput value={apiKey} onChange={setApiKey} />
          </CardContent>
        </Card>

        {/* Operations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <IngestForm apiKey={apiKey} />
          <SessionLookup apiKey={apiKey} />
        </div>

        {/* Security Notice */}
        <Card className="border-warning/50 bg-warning/5">
          <CardContent className="pt-6">
            <div className="flex gap-3">
              <div className="text-warning text-xl">⚠️</div>
              <div className="space-y-1">
                <h4 className="font-semibold">Security Notice</h4>
                <p className="text-sm text-muted-foreground">
                  The API key is not persisted in localStorage for security reasons. 
                  You'll need to re-enter it if you refresh the page or open a new tab.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
