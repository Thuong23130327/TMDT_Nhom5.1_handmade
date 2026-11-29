document.addEventListener('DOMContentLoaded', function () {
    const API_URL = 'http://localhost:8080/api/v1/admin/products';
    const formatVND = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ';

    const tbody = document.getElementById('productTableBody');
    const emptyEl = document.getElementById('emptyProducts');
    const searchInput = document.getElementById('productSearch');
    const statusFilter = document.getElementById('statusFilter');

    function isSuccessResponse(json) {
        return json && (json.code === 200 || json.code === 201 || json.code === 1000 || json.success);
    }

    async function loadProducts() {
        const status = statusFilter ? statusFilter.value : 'all';
        const keyword = searchInput ? searchInput.value.trim() : '';

        let url = `${API_URL}?status=${encodeURIComponent(status)}`;
        if (keyword) url += `&keyword=${encodeURIComponent(keyword)}`;

        try {
            const res = await fetch(url);
            if (!res.ok) return;
            const json = await res.json();
            if (isSuccessResponse(json) && Array.isArray(json.result)) {
                renderTable(json.result);
                updateStats(json.result, status, keyword);
            }
        } catch (err) {
            console.error('Lỗi tải danh sách sản phẩm Admin:', err);
        }
    }

    function updateStats(list, status, keyword) {
        if (status !== 'all' || keyword) return;
        const total = list.length;
        const active = list.filter(p => p.status === 'ACTIVE').length;
        const hidden = list.filter(p => p.status === 'HIDDEN').length;

        const elTotal = document.getElementById('totalProducts');
        const elActive = document.getElementById('activeProducts');
        const elHidden = document.getElementById('hiddenProducts');
        if (elTotal) elTotal.textContent = total;
        if (elActive) elActive.textContent = active;
        if (elHidden) elHidden.textContent = hidden;
    }

    function renderTable(products) {
        tbody.innerHTML = '';
        if (products.length === 0) {
            emptyEl.hidden = false;
            return;
        }
        emptyEl.hidden = true;

        products.forEach(p => {
            const tr = document.createElement('tr');
            const imgPath = p.thumbnailUrl ? (p.thumbnailUrl.startsWith('http') ? p.thumbnailUrl : `../${p.thumbnailUrl}`) : '../assets/img/products/bracelet_01.jpg';
            tr.innerHTML = `
                <td>
                    <div style="display:flex;align-items:center;gap:12px;">
                        <img src="${imgPath}" alt="" style="width:48px;height:48px;border-radius:8px;object-fit:cover;border:1px solid #eee;">
                        <div>
                            <strong style="display:block;color:#333;">${p.name}</strong>
                            <small style="color:#888;">ID: #${p.id}</small>
                        </div>
                    </div>
                </td>
                <td>
                    <strong style="color:#425B9A;">${formatVND(p.price)}</strong><br>
                    <small style="color:#666;">Kho: ${p.stockQuantity || 0} cái</small>
                </td>
                <td>
                    <strong>${p.artisanName || 'N/A'}</strong><br>
                    <small style="color:#666;">${p.artisanEmail || ''}</small>
                </td>
                <td>
                    <select class="filter-select" style="padding:5px 10px;font-size:13px;" onchange="changeProductStatus(${p.id}, this.value)">
                        <option value="ACTIVE" ${p.status === 'ACTIVE' ? 'selected' : ''}>Đang mở bán (ACTIVE)</option>
                        <option value="HIDDEN" ${p.status === 'HIDDEN' ? 'selected' : ''}>Đã ẩn / Khóa (HIDDEN)</option>
                    </select>
                </td>
                <td>
                    <button class="btn" style="background:#FDEDEC;color:#E74C3C;padding:6px 12px;border-radius:6px;border:none;cursor:pointer;font-weight:600;" onclick="deleteAdminProduct(${p.id})">
                        <i class="fa-solid fa-trash"></i> Xóa
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    window.changeProductStatus = async function (id, newStatus) {
        try {
            const res = await fetch(`${API_URL}/${id}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            const json = await res.json();
            if (isSuccessResponse(json)) {
                loadProducts();
            } else {
                alert(json.message || 'Cập nhật thất bại');
            }
        } catch (err) {
            alert('Lỗi kết nối tới server!');
        }
    };

    window.deleteAdminProduct = async function (id) {
        if (!confirm('Bạn chắc chắn muốn xóa sản phẩm vi phạm này khỏi sàn?')) return;
        try {
            const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            const json = await res.json();
            if (isSuccessResponse(json)) {
                loadProducts();
            } else {
                alert(json.message || 'Không thể xóa sản phẩm (có thể đã có trong đơn hàng)');
            }
        } catch (err) {
            alert('Lỗi kết nối tới server!');
        }
    };

    if (searchInput) searchInput.addEventListener('input', loadProducts);
    if (statusFilter) statusFilter.addEventListener('change', loadProducts);

    loadProducts();
});

