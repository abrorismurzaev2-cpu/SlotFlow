import { clsx } from "clsx";
import { Zap, Phone } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ru } from "date-fns/locale";

interface Entry {
  id: string;
  full_name: string;
  phone_e164: string;
  status: string;
  priority: number;
  preferred_from: string | null;
  preferred_to: string | null;
  created_at: string;
}

export function WaitlistCard({ entry }: { entry: Entry }) {
  const isOffered = entry.status === "offered";

  return (
    <div className="bg-surface border border-border rounded-lg p-4 flex items-center gap-4 shadow-card hover:border-border/80 transition-colors">
      <div className="w-10 h-10 rounded-full bg-surface-2 flex items-center justify-center text-sm font-medium text-muted">
        {entry.full_name?.charAt(0) || "?"}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium truncate">{entry.full_name || "Без имени"}</span>
          {isOffered && (
            <span className="inline-flex items-center gap-1 text-xs text-accent">
              <Zap className="w-3 h-3" /> авто
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 text-sm text-muted mt-0.5">
          <span className="flex items-center gap-1">
            <Phone className="w-3 h-3" />
            {entry.phone_e164}
          </span>
          <span>
            {formatDistanceToNow(new Date(entry.created_at), {
              addSuffix: true,
              locale: ru,
            })}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={clsx(
            "text-xs px-2 py-0.5 rounded border font-medium",
            isOffered ? "status-pending" : "status-waiting"
          )}
        >
          {isOffered ? "предложен слот" : "ждёт"}
        </span>
        <button
          className="text-xs px-3 py-1.5 rounded-md bg-surface-2 border border-border hover:bg-border/40 transition-colors"
          type="button"
        >
          Предложить
        </button>
      </div>
    </div>
  );
}
