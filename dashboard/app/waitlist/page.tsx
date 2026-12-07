import { query } from "@/lib/db";
import { WaitlistCard } from "@/components/WaitlistCard";

export const dynamic = "force-dynamic";

async function getWaitlist() {
  try {
    return await query<{
      id: string;
      full_name: string;
      phone_e164: string;
      status: string;
      priority: number;
      preferred_from: string | null;
      preferred_to: string | null;
      created_at: string;
    }>(`
      SELECT w.id, p.full_name, p.phone_e164, w.status, w.priority,
             w.preferred_from, w.preferred_to, w.created_at
      FROM waitlist_entries w
      JOIN patients p ON p.id = w.patient_id
      WHERE w.status IN ('waiting', 'offered')
      ORDER BY w.priority ASC, w.created_at ASC
    `);
  } catch {
    return [
      {
        id: "1",
        full_name: "Алексей Ожидание",
        phone_e164: "+79001112203",
        status: "waiting",
        priority: 10,
        preferred_from: null,
        preferred_to: null,
        created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        id: "2",
        full_name: "Елена Свободная",
        phone_e164: "+79001112204",
        status: "offered",
        priority: 20,
        preferred_from: null,
        preferred_to: null,
        created_at: new Date(Date.now() - 86400000).toISOString(),
      },
    ];
  }
}

export default async function WaitlistPage() {
  const entries = await getWaitlist();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Лист ожидания</h1>
          <p className="text-muted text-sm mt-1">
            {entries.length} человек · автоматика предлагает слот первой в очереди
          </p>
        </div>
      </div>

      <div className="grid gap-3">
        {entries.map((entry) => (
          <WaitlistCard key={entry.id} entry={entry} />
        ))}
        {entries.length === 0 && (
          <div className="bg-surface border border-border rounded-lg p-10 text-center text-muted">
            Лист ожидания пуст
          </div>
        )}
      </div>
    </div>
  );
}
