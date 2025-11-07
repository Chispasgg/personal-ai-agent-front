import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Volume2, VolumeX } from "lucide-react";

interface AudioToggleProps {
  readonly value: boolean;
  readonly onChange: (value: boolean) => void;
}

export function AudioToggle({ value, onChange }: AudioToggleProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="audio-toggle" className="text-sm font-medium">
        Audio Response
      </Label>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {value ? (
            <Volume2 className="h-4 w-4 text-muted-foreground" />
          ) : (
            <VolumeX className="h-4 w-4 text-muted-foreground" />
          )}
          <span className="text-sm text-muted-foreground">
            {value ? "Enabled" : "Disabled"}
          </span>
        </div>
        <Switch
          id="audio-toggle"
          checked={value}
          onCheckedChange={onChange}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Optional: request audio in the response
      </p>
    </div>
  );
}
