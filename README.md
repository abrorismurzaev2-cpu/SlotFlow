# SlotFlow

**Автономный слой поверх расписания клиники.**  
Не заменяет YClients / DIKIDI — работает рядом. Задача одна: ни один слот не должен пропасть.

## Что внутри (готово)

| Часть | Путь | Статус |
|-------|------|--------|
| PostgreSQL схема + security | `db/schema.sql` | ✅ |
| Docker Compose (Postgres + n8n) | `docker-compose.yml` | ✅ |
| Принципы безопасности | `docs/SECURITY.md` | ✅ |
| Описание всех flow’ов | `docs/CORE_FLOWS.md` | ✅ |
| Полное объяснение как работает | `docs/HOW_IT_WORKS.md` | ✅ |
| Инструкция запуска | `docs/DEPLOY.md` | ✅ |
| n8n Function-ноды | `n8n/functions/` | ✅ |
| Чертежи workflow’ов | `n8n/workflows/` | ✅ |
| Дашборд (Next.js, Linear-стиль) | `dashboard/` | ✅ |
| Лендинг | `landing/index.html` | ✅ |
| Тестовые данные | `scripts/seed.sql` | ✅ |

## Быстрый старт

```bash
cp .env.example .env          # поставь сильные пароли
docker compose up -d          # Postgres + n8n
cd dashboard && npm i && npm run dev
```

Подробности — в `docs/DEPLOY.md` и `docs/HOW_IT_WORKS.md`.

## Стиль

- Тёмный фон, тихий chrome (как Linear)
- Таблицы и крупные цифры вместо графиков
- Цвет только у статусов (зелёный / жёлтый / красный)
- Единый язык у лендинга и дашборда

## Что остаётся тебе (минимум)

1. Заполнить `.env` и поднять `docker compose`.
2. В n8n создать credentials и собрать 4 workflow по готовым чертежам (Function-код уже написан).
3. Подключить реальный канал (Telegram Bot или WhatsApp) и источник расписания (YClients API).
4. (Опционально) Доработать Settings-страницу дашборда под запись настроек в БД.

Всё остальное — схема, логика, защита, стиль, объяснения — уже сделано.
