export default function SettingsPage() {
  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Настройки</h1>
        <p className="text-muted text-sm mt-1">Подключение и правила без звонка разработчику</p>
      </div>

      <section className="bg-surface border border-border rounded-lg p-5 space-y-4 shadow-card">
        <h2 className="font-medium">Расписание</h2>
        <div className="space-y-3">
          <label className="block text-sm">
            <span className="text-muted">Источник</span>
            <select className="mt-1 w-full bg-surface-2 border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent">
              <option>YClients</option>
              <option>Google Calendar</option>
              <option>CSV / ручной</option>
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-muted">API-ключ / токен</span>
            <input
              type="password"
              placeholder="••••••••••••"
              className="mt-1 w-full bg-surface-2 border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </label>
          <button className="text-sm px-3 py-1.5 rounded-md bg-accent text-white hover:bg-accent-hover transition-colors">
            Проверить подключение
          </button>
        </div>
      </section>

      <section className="bg-surface border border-border rounded-lg p-5 space-y-4 shadow-card">
        <h2 className="font-medium">Сообщения</h2>
        <p className="text-xs text-muted">Переменные: {'{'}{'{'}'имя'{'}'}{'}'}, {'{'}{'{'}'дата'{'}'}{'}'}, {'{'}{'{'}'время'{'}'}{'}'}</p>
        {[
          { label: "За 48 часов", key: "48h" },
          { label: "За 24 часа", key: "24h" },
          { label: "За 2 часа", key: "2h" },
        ].map((t) => (
          <label key={t.key} className="block text-sm">
            <span className="text-muted">{t.label}</span>
            <textarea
              rows={2}
              defaultValue={`Здравствуйте, {имя}! Напоминаем о записи {дата} в {время}. Подтвердите, пожалуйста.`}
              className="mt-1 w-full bg-surface-2 border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent resize-none"
            />
          </label>
        ))}
      </section>

      <section className="bg-surface border border-border rounded-lg p-5 space-y-4 shadow-card">
        <h2 className="font-medium">Правила</h2>
        <div className="space-y-3">
          {[
            { label: "Отправлять напоминание за 48ч", checked: true },
            { label: "Отправлять напоминание за 24ч", checked: true },
            { label: "Отправлять напоминание за 2ч", checked: true },
            { label: "Автоматически предлагать слот из листа ожидания", checked: true },
          ].map((r) => (
            <label key={r.label} className="flex items-center gap-3 text-sm cursor-pointer">
              <input
                type="checkbox"
                defaultChecked={r.checked}
                className="w-4 h-4 rounded border-border bg-surface-2 text-accent focus:ring-accent"
              />
              {r.label}
            </label>
          ))}
        </div>
      </section>

      <section className="bg-surface border border-border rounded-lg p-5 space-y-3 shadow-card">
        <h2 className="font-medium">Биллинг</h2>
        <p className="text-sm text-muted">План: Пилот · следующие 14 дней бесплатно</p>
        <button className="text-sm px-3 py-1.5 rounded-md border border-border hover:bg-surface-2 transition-colors">
          Подключить ЮKassa / СБП
        </button>
      </section>
    </div>
  );
}
