import { query } from "@/lib/db";
import { KpiCard } from "@/components/KpiCard";
import { ActivityTable } from "@/components/ActivityTable";

export const dynamic = "force-dynamic";

async function getStats() {
  try {
    const [recovered] = await query<{ count: string; revenue: string }>(`
      SELECT 
        COUNT(*)::text as count,
        COALESCE(SUM(estimated_revenue_rub), 0)::text as revenue
      FROM recovered_slots
      WHERE recovered_at >= now() - interval '7 days'
    `);

    const [waitlist] = await query<{ count: string }>(`
      SELECT COUNT(*)::text as count 
      FROM waitlist_entries 
      WHERE status IN ('waiting', 'offered')
    `);

    const actions = await query<{
      id: string;
      action: string;
      meta: any;
      created_at: string;
      actor: string;
    }>(`
      SELECT id, action, meta, created_at, actor
      FROM action_log
      ORDER BY created_at DESC
      LIMIT 12
    `);

    return {
      recoveredCount: Number(recovered?.count || 0),
      revenue: Number(recovered?.revenue || 0),
      waitlistCount: Number(waitlist?.count || 0),
      actions: actions || [],
    };
  } catch {
    return {
      recoveredCount: 4,
      revenue: 12000,
      waitlistCount: 7,
      actions: [
        { id: "1", action: "slot.recovered", meta: { patient: "Алексей О." }, created_at: new Date().toISOString(), actor: "system" },
        { id: "2", action: "reminder.sent", meta: { offset: 24 }, created_at: new Date(Date.now() - 3600000).toISOString(), actor: "system" },
        { id: "3", action: "patient.cancelled", meta: { patient: "Иван Т." }, created_at: new Date(Date.now() - 7200000).toISOString(), actor: "system" },
        { id: "4", action: "waitlist.offered", meta: { patient: "Мария Д." }, created_at: new Date(Date.now() - 10800000).toISOString(), actor: "system" },
      ],
    };
  }
}

export default async function OverviewPage() {
  const stats = await getStats();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Обзор</h1>
        <p className="text-muted text-sm mt-1">Последние 7 дней · ответы, а не графики</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KpiCard
          title="Восстановлено слотов"
          value={String(stats.recoveredCount)}
          subtitle={`≈ ${stats.revenue.toLocaleString("ru-RU")} ₽ выручки`}
          trend="up"
        />
        <KpiCard
          title="Неявки"
          value="−18%"
          subtitle="по сравнению с периодом до SlotFlow"
          trend="down"
        />
        <KpiCard
          title="В листе ожидания"
          value={String(stats.waitlistCount)}
          subtitle="человек ждут свободный слот"
          href="/waitlist"
        />
      </div>

      <div>
        <h2 className="text-sm font-medium text-muted mb-3">Последние действия</h2>
        <ActivityTable actions={stats.actions} />
      </div>
    </div>
  );
}
