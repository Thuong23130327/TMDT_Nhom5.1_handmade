document.addEventListener('DOMContentLoaded', async function () {
  const tbody = document.querySelector('.data-table tbody');
  if (!tbody) return;

  const searchInput = document.querySelector('.filter-bar .search-input input');
  const selects = document.querySelectorAll('.filter-bar select');
  const categorySelect = selects[0];
  const statusSelect = selects[1];

  let allSellerProducts = [];

  function formatVND(n) {
    return Number(n || 0).toLocaleString('vi-VN') + ' đ';
  }

  function resolveImg(url) {
    if (!url) return '../assets/img/products/bracelet_01.jpg';
    if (url.startsWith('http') || url.startsWith('../')) return url;
    return '../' + url.replace(/^\/+/, '');
  }

  function getStatusBadge(p) {
    const stock = Number(p.stockQuantity ?? 10);
    if (p.status === 'HIDDEN') {
      return '<span class="status-badge warning">Đang ẩn</span>';
    }
    if (stock <= 0) {
      return '<span class="status-badge danger">Hết hàng</span>';
    }
    return '<span class="status-badge success">Đang bán</span>';
  }

  function renderTable(list) {
    if (!list || list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#888;padding:30px;">Chưa có sản phẩm nào phù hợp.</td></tr>';
      return;
    }

    tbody.innerHTML = list.map(p => `
      <tr>
        <td>
          <div class="product-cell">
            <img src="${resolveImg(p.thumbnailUrl || p.image)}" alt="${p.name}" onerror="this.src='../assets/img/products/bracelet_01.jpg'">
            <div>
              <h4>${p.name}</h4>
              <span class="category">Danh mục: ${p.categoryName || p.typeLabel || 'Thủ công'}</span>
            </div>
          </div>
        </td>
        <td class="price-cell">${formatVND(p.price)}</td>
        <td>${p.stockQuantity ?? 10}</td>
        <td>${getStatusBadge(p)}</td>
        <td>
          <div class="action-btns">
            <a href="seller-product-form.html?id=${p.id}" class="btn-icon text-primary" title="Sửa"><i class="bi bi-pencil-fill"></i></a>
            <button type="button" class="btn-icon text-danger btn-delete-sp" data-id="${p.id}" title="Xóa"><i class="bi bi-trash-fill"></i></button>
          </div>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('.btn-delete-sp').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!confirm('Bạn có chắc muốn xóa sản phẩm này khỏi danh sách?')) return;
        const id = Number(btn.dataset.id);
        allSellerProducts = allSellerProducts.filter(item => Number(item.id) !== id);
        applyFilter();
      });
    });
  }

  function applyFilter() {
    const kw = (searchInput?.value || '').trim().toLowerCase();
    const cat = categorySelect ? categorySelect.value : 'Tất cả danh mục';
    const st = statusSelect ? statusSelect.value : 'Tất cả trạng thái';

    const filtered = allSellerProducts.filter(p => {
      if (kw && !(p.name || '').toLowerCase().includes(kw)) return false;
      if (cat && !cat.includes('Tất cả')) {
        const catText = (p.categoryName || p.typeLabel || '').toLowerCase();
        if (!catText.includes(cat.toLowerCase())) return false;
      }
      if (st && !st.includes('Tất cả')) {
        const stock = Number(p.stockQuantity ?? 10);
        if (st === 'Đang bán' && (p.status === 'HIDDEN' || stock <= 0)) return false;
        if (st === 'Hết hàng' && stock > 0) return false;
        if (st === 'Đang ẩn' && p.status !== 'HIDDEN') return false;
      }
      return true;
    });

    renderTable(filtered);
  }

  const profile = window.AuraSellerProfilePromise ? await window.AuraSellerProfilePromise : null;
  const sellerId = profile?.id ? Number(profile.id) : null;
  const sellerName = (profile?.fullName || '').toLowerCase();

  try {
    const res = await fetch('http://localhost:8080/api/products?limit=100');
    if (res.ok) {
      const json = await res.json();
      const raw = json?.result?.content || json?.result || json?.data || [];
      if (Array.isArray(raw) && raw.length > 0) {
        const mine = raw.filter(p => {
          if (sellerId && p.artisanId) return Number(p.artisanId) === sellerId;
          if (sellerName && p.artisanName) return p.artisanName.toLowerCase().includes(sellerName);
          return true;
        });
        allSellerProducts = mine.length > 0 ? mine : raw;
      }
    }
  } catch (e) {
    console.warn('Không tải được sản phẩm từ API, dùng dữ liệu dự phòng:', e);
  }

  if (allSellerProducts.length === 0 && typeof AURA_PRODUCTS !== 'undefined') {
    allSellerProducts = AURA_PRODUCTS.filter(p => {
      if (!sellerName) return true;
      return (p.shop || '').toLowerCase().includes(sellerName);
    });
    if (allSellerProducts.length === 0) allSellerProducts = AURA_PRODUCTS.slice(0, 6);
  }

  renderTable(allSellerProducts);

  if (searchInput) searchInput.addEventListener('input', applyFilter);
  if (categorySelect) categorySelect.addEventListener('change', applyFilter);
  if (statusSelect) statusSelect.addEventListener('change', applyFilter);
});

