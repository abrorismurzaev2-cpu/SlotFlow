import { formatDistanceToNow } from "date-fns";
import { ru } from "date-fns/locale";
import { clsx } from "clsx";

interface Action {
  id: string;
  action: string;
  meta: any;
  created_at: string;
  actor: string;
}

const ACTION_LABELS: Record<string, string> = {
  "slot.recovered": "Слот восстановлен",
  "reminder.sent": "Напоминание отправлено",
  "reminder.failed": "Ошибка отправки",
  "patient.cancelled": "Пациент отменил",
  "waitlist.offered": "Предложен слот из листа",
  "waitlist.accepted": "Пациент принял слот",
  "appointment.synced": "Запись синхронизирована",
};

function statusClass(action: string) {
  if (action.includes("recovered") || action.includes("accepted") || action.includes("sent"))
    return "status-confirmed";
  if (action.includes("failed") || action.includes("cancelled"))
    return "status-failed";
  return "status-pending";
}

export function ActivityTable({ actions }: { actions: Action[] }) {
  return (
    <div className="bg-surface border border-border rounded-lg overflow-hidden shadow-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs text-muted">
            <th className="px-4 py-3 font-medium">Действие</th>
            <th className="px-4 py-3 font-medium">Детали</th>
            <th className="px-4 py-3 font-medium">Время</th>
            <th className="px-4 py-3 font-medium">Статус</th>
          </tr>
        </thead>
        <tbody>
          {actions.map((a) => (
            <tr key={a.id} className="border-b border-border-subtle last:border-0 hover:bg-surface-2/40">
              <td className="px-4 py-3 font-medium">
                {ACTION_LABELS[a.action] || a.action}
              </td>
              <td className="px-4 py-3 text-muted">
                {a.meta?.patient || a.meta?.offset ? (
                  <>
                    {a.meta.patient && <span>{a.meta.patient}</span>}
                    {a.meta.offset && <span>за {a.meta.offset}ч</span>}
                  </>
                ) : (
                  "—"
                )}
              </td>
              <td className="px-4 py-3 text-muted whitespace-nowrap">
                {formatDistanceToNow(new Date(a.created_at), {
                  addSuffix: true,
                  locale: ru,
                })}
              </td>
              <td className="px-4 py-3">
                <span
                  className={clsx(
                    "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border",
                    statusClass(a.action)
                  )}
                >
                  {a.action.includes("failed") ? "ошибка" : "ok"}
                </span>
              </td>
            </tr>
          ))}
          {actions.length === 0 && (
            <tr>
              <td colSpan={4} className="px-4 py-8 text-center text-muted">
                Пока нет действий
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
