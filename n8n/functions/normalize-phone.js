/**
 * n8n Function node: Normalize phone to E.164 (RU-focused)
 */
function normalizeRuPhone(raw) {
  if (!raw || typeof raw !== 'string') return null;
  let cleaned = raw.replace(/[^\d+]/g, '');
  if (cleaned.startsWith('8') && cleaned.length === 11) {
    cleaned = '+7' + cleaned.slice(1);
  } else if (cleaned.startsWith('7') && cleaned.length === 11) {
    cleaned = '+' + cleaned;
  } else if (cleaned.startsWith('+7') && cleaned.length === 12) {
    // ok
  } else if (cleaned.length === 10 && cleaned.startsWith('9')) {
    cleaned = '+7' + cleaned;
  } else {
    return null;
  }
  if (!/^\+7\d{10}$/.test(cleaned)) return null;
  return cleaned;
}

const items = $input.all();
return items.map(item => {
  const phone_e164 = normalizeRuPhone(item.json.phone || item.json.phone_number || item.json.tel);
  return {
    json: {
      ...item.json,
      phone_e164,
      phone_valid: phone_e164 !== null
    }
  };
});
