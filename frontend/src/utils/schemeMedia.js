const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '');

/** Resolve scheme poster/image URL for display (handles relative /uploads paths). */
export const getSchemePosterUrl = (scheme) => {
  const raw = (scheme?.posterUrl || scheme?.imageUrl || '').trim();
  if (!raw) return '';

  if (raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('data:')) {
    return raw;
  }

  if (raw.startsWith('/uploads/') || raw.startsWith('uploads/')) {
    const path = raw.startsWith('/') ? raw : `/${raw}`;
    return `${API_ORIGIN}${path}`;
  }

  return raw;
};

export const getSchemeAmount = (scheme) =>
  Number(scheme?.amount ?? scheme?.authorizedAmount ?? 0);

export const getSchemeTitle = (scheme) =>
  scheme?.title || scheme?.schemeName || 'Compensation Scheme';

export const getSchemeEligibility = (scheme) =>
  scheme?.eligibilityDescription || scheme?.eligibility || '';
