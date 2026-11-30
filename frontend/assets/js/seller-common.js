(function () {
  const API_BASE = 'http://localhost:8080/api/v1/seller';

  function getAuthHeaders() {
    const token = localStorage.getItem('token') || localStorage.getItem('accessToken');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
  }

  function applySellerProfile(p) {
    if (!p) return;
    const nameEl = document.querySelector('.seller-profile h3');
    const roleEl = document.querySelector('.seller-profile .seller-role');
    if (nameEl && p.fullName) nameEl.textContent = p.fullName;
    if (roleEl && p.email) roleEl.textContent = p.email;
  }

  try {
    const cached = JSON.parse(sessionStorage.getItem('auracraft_seller_profile') || 'null');
    if (cached) applySellerProfile(cached);
  } catch (e) {}

  window.AuraSellerProfilePromise = (async function loadSellerProfile() {
    try {
      const res = await fetch(`${API_BASE}/profile`, { headers: getAuthHeaders() });
      if (!res.ok) return null;
      const json = await res.json();
      if (json && (json.code === 200 || json.success) && json.result) {
        sessionStorage.setItem('auracraft_seller_profile', JSON.stringify(json.result));
        applySellerProfile(json.result);
        return json.result;
      }
    } catch (e) {
      console.warn('Không tải được hồ sơ người bán:', e);
    }
    return null;
  })();
})();

