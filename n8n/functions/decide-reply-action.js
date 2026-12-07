const CONFIRM_KEYWORDS = ['подтверждаю','подтвердить','да','ок','хорошо','буду','confirm','yes','ok','y'];
const CANCEL_KEYWORDS = ['отмена','отменить','не смогу','не приду','нет','cancel','no','n'];

function normalizeText(t) {
  if (!t) return '';
  return String(t).toLowerCase().trim().replace(/[!.?,]/g, '');
}

const items = $input.all();
return items.map(item => {
  const raw = item.json.text || item.json.body || item.json.button_payload || '';
  const text = normalizeText(raw);
  let action = 'unknown';
  if (['confirm','yes','confirmed'].includes(text)) action = 'confirm';
  else if (['cancel','no','cancelled'].includes(text)) action = 'cancel';
  else {
    const isConfirm = CONFIRM_KEYWORDS.some(k => text === k || text.startsWith(k + ' '));
    const isCancel = CANCEL_KEYWORDS.some(k => text === k || text.startsWith(k + ' '));
    if (isConfirm && !isCancel) action = 'confirm';
    else if (isCancel && !isConfirm) action = 'cancel';
  }
  return { json: { ...item.json, parsed_action: action, needs_human: action === 'unknown' } };
});
