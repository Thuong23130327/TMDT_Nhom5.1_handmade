document.addEventListener('DOMContentLoaded', function () {
    const API_BASE = 'http://localhost:8080/api/v1/seller';
    const formatVND = (n) => Number(n || 0).toLocaleString('vi-VN') + ' đ';

    function getAuthHeaders() {
        const token = localStorage.getItem('token') || localStorage.getItem('accessToken');
        const headers = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;
        return headers;
    }

    function isSuccessResponse(json) {
        return json && (json.code === 200 || json.code === 201 || json.code === 1000 || json.success);
    }

    async function loadSellerProfile() {
        try {
            const res = await fetch(`${API_BASE}/profile`, { headers: getAuthHeaders() });
            if (!res.ok) return;
            const json = await res.json();
            if (isSuccessResponse(json) && json.result) {
                const p = json.result;
                const nameEl = document.querySelector('.seller-profile h3');
                const roleEl = document.querySelector('.seller-profile .seller-role');
                if (nameEl && p.fullName) nameEl.textContent = p.fullName;
                if (roleEl && p.email) roleEl.textContent = p.email;
            }
        } catch (err) {
            console.warn('Không tải được hồ sơ người bán:', err);
        }
    }

    async function loadSellerRevenue() {
        try {
            const res = await fetch(`${API_BASE}/revenue`, { headers: getAuthHeaders() });
            if (!res.ok) return;
            const json = await res.json();
            if (isSuccessResponse(json) && json.result) {
                const r = json.result;
                const statCards = document.querySelectorAll('.stats-grid .stat-card h3');
                if (statCards.length >= 3) {
                    statCards[0].textContent = formatVND(r.completedRevenue);
                    statCards[1].textContent = formatVND(r.totalRevenue);
                    statCards[2].textContent = `${r.totalOrdersCount || 0} Đơn`;
                }
                const modalBalance = document.querySelector('#withdrawModal .balance-card h2');
                if (modalBalance) modalBalance.textContent = formatVND(r.completedRevenue);
            }
        } catch (err) {
            console.warn('Không tải được doanh thu người bán:', err);
        }
    }

    async function loadSellerOrders() {
        const tbody = document.querySelector('.data-table tbody');
        if (!tbody) return;

        try {
            const res = await fetch(`${API_BASE}/orders`, { headers: getAuthHeaders() });
            if (!res.ok) return;
            const json = await res.json();
            if (isSuccessResponse(json) && Array.isArray(json.result)) {
                const orders = json.result;
                if (orders.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#888;">Chưa có đơn hàng nào cho shop của bạn.</td></tr>';
                    return;
                }

                tbody.innerHTML = '';
                orders.forEach(o => {
                    const tr = document.createElement('tr');
                    const dateStr = o.createdAt ? new Date(o.createdAt).toLocaleDateString('vi-VN') : '';
                    const itemsText = (o.productNames || []).join(', ');
                    const badgeClass = o.orderStatus === 'COMPLETED' ? 'success' : (o.orderStatus === 'CANCELLED' ? 'danger' : 'warning');

                    tr.innerHTML = `
                        <td><strong>#${o.orderCode}</strong></td>
                        <td>${dateStr}</td>
                        <td>${o.recipientName || 'Khách hàng'}<br><small style="color:#666;">${itemsText}</small></td>
                        <td class="text-success">+ ${formatVND(o.shopAmount)}</td>
                        <td>
                            <select class="form-control" style="padding:4px 8px;font-size:13px;" onchange="updateSellerOrderStatus(${o.orderId}, this.value)">
                                <option value="PENDING" ${o.orderStatus === 'PENDING' ? 'selected' : ''}>Chờ xử lý (PENDING)</option>
                                <option value="CRAFTING" ${o.orderStatus === 'CRAFTING' ? 'selected' : ''}>Đang gia công (CRAFTING)</option>
                                <option value="SHIPPING" ${o.orderStatus === 'SHIPPING' ? 'selected' : ''}>Đang giao (SHIPPING)</option>
                                <option value="COMPLETED" ${o.orderStatus === 'COMPLETED' ? 'selected' : ''}>Hoàn thành (COMPLETED)</option>
                            </select>
                        </td>
                    `;
                    tbody.appendChild(tr);
                });
            }
        } catch (err) {
            console.warn('Không tải được đơn hàng người bán:', err);
        }
    }

    window.updateSellerOrderStatus = async function (orderId, newStatus) {
        try {
            const res = await fetch(`${API_BASE}/orders/${orderId}/status`, {
                method: 'PUT',
                headers: getAuthHeaders(),
                body: JSON.stringify({ status: newStatus })
            });
            const json = await res.json();
            if (isSuccessResponse(json)) {
                loadSellerRevenue();
            } else {
                alert(json.message || 'Cập nhật thất bại');
            }
        } catch (err) {
            alert('Lỗi kết nối tới server khi cập nhật trạng thái đơn!');
        }
    };

    loadSellerProfile();
    loadSellerRevenue();
    loadSellerOrders();
});

