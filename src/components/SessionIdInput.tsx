import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface SessionIdInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export const SessionIdInput = ({ value, onChange, error }: SessionIdInputProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="session-id" className="text-sm font-medium">
        Session ID <span className="text-destructive">*</span>
      </Label>
      <Input
        id="session-id"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter session ID (min 3 characters)"
        className={error ? "border-destructive" : ""}
      />
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
      {!error && value.length > 0 && value.length < 3 && (
        <p className="text-sm text-muted-foreground">
          At least {3 - value.length} more character{3 - value.length > 1 ? 's' : ''} required
        </p>
      )}
    </div>
  );
};
