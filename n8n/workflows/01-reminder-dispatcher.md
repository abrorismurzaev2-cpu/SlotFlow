# Workflow: Reminder Dispatcher

Schedule every 5-10 min.
1. Query v_upcoming_reminders
2. Build text via Function
3. Send via Telegram/WhatsApp
4. Update reminder_jobs + message_log + action_log
5. On fail after 3 attempts -> notify human
