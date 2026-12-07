# Как работает SlotFlow

SlotFlow — автономный слой рядом с YClients/DIKIDI.

1. Запись → 3 напоминания (48/24/2ч)
2. Ответ пациента → confirm / cancel / human
3. Отмена → предложение первому из листа ожидания
4. Принятие → recovered_slots + выручка в дашборде

Состояние только в PostgreSQL. Fail closed to a human.
