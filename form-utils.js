(function attachFormUtils(root) {
  function normalizeKenyanPhone(value) {
    const formatted = String(value || '').trim();
    if (!/^\+?[\d\s().-]+$/.test(formatted)) return null;
    const digits = formatted.replace(/\D/g, '');
    if (/^0[17]\d{8}$/.test(digits)) return `254${digits.slice(1)}`;
    if (/^254[17]\d{8}$/.test(digits)) return digits;
    return null;
  }

  function validateKenyanPhone(value) {
    const normalized = normalizeKenyanPhone(value);
    return {
      valid: Boolean(normalized),
      normalized,
      message: normalized ? '' : 'Enter a valid Kenyan mobile number, such as 0712 345 678.'
    };
  }

  function filterComboboxOptions(options, query) {
    const normalizedQuery = String(query || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLocaleLowerCase();
    if (!normalizedQuery) return [...options];
    return options.filter(option => String(option?.name ?? option?.label ?? option?.value ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase()
      .includes(normalizedQuery));
  }

  root.AtlasFormUtils = { normalizeKenyanPhone, validateKenyanPhone, filterComboboxOptions };
})(typeof window !== 'undefined' ? window : globalThis);
