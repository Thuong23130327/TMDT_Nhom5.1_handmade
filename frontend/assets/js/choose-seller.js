
document.addEventListener('DOMContentLoaded', () => {
  let requestId = new URLSearchParams(window.location.search).get('requestId');
  const quoteList = document.getElementById('quoteList');
  const infoOverlay = document.getElementById('csInfoOverlay');
  const infoClose = document.getElementById('csInfoClose');
  const infoNameEl = document.getElementById('csInfoName');
  const infoExperienceEl = document.getElementById('csInfoExperience');
  const infoYearsEl = document.getElementById('csInfoYears');
  const infoSpecialtyEl = document.getElementById('csInfoSpecialty');

  if (!requestId && window.AuraCraftCustom) {
    const allReqs = window.AuraCraftCustom.listRequests();
    if (allReqs.length > 0) {
      const sorted = [...allReqs].sort((a, b) =>
        new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
      );
      const withQuotes = sorted.find(r => window.AuraCraftCustom.listQuotes(r.id).length > 0);
      requestId = (withQuotes || sorted[0]).id;
    }
  }

  function renderQuotes() {
    const request = window.AuraCraftCustom.getRequest(requestId);
    if (!request) return;
    const summary = document.getElementById('requestSummary');
    summary.replaceChildren();

    const head = document.createElement('div');
    head.className = 'req-summary-head';

    const titleWrap = document.createElement('div');
    const title = document.createElement('h2');
    title.style.margin = '0';
    title.textContent = `Yêu cầu của bạn: ${request.productType}`;
    const statusText = request.status === 'awarded'
      ? 'Đã chọn thợ chế tác'
      : (request.status === 'quoted' ? 'Đã có báo giá' : 'Đang mở nhận báo giá');
    const subMeta = document.createElement('span');
    subMeta.style.cssText = 'font-size:13px;color:#7A6F6E;';
    subMeta.textContent = `Mã yêu cầu: ${request.id} · Người đăng: ${request.buyerName || 'Khách hàng'} · Trạng thái: ${statusText}`;
    titleWrap.append(title, subMeta);
    head.appendChild(titleWrap);

    const allReqs = window.AuraCraftCustom.listRequests();
    if (allReqs.length > 1) {
      const select = document.createElement('select');
      select.className = 'form-control';
      select.style.cssText = 'padding:8px 12px;border-radius:10px;border:1px solid #d9c5b8;max-width:300px;font-size:13.5px;';
      [...allReqs]
        .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
        .forEach(r => {
          const opt = document.createElement('option');
          opt.value = r.id;
          const qCount = window.AuraCraftCustom.listQuotes(r.id).length;
          opt.textContent = `${r.productType} (${qCount} báo giá)`;
          if (r.id === request.id) opt.selected = true;
          select.appendChild(opt);
        });
      select.addEventListener('change', (e) => {
        requestId = e.target.value;
        renderQuotes();
      });
      head.appendChild(select);
    }

    const body = document.createElement('div');
    body.className = 'req-summary-body';

    const allImages = [
      ...(Array.isArray(request.designImages) ? request.designImages : []),
      ...(Array.isArray(request.charmImages) ? request.charmImages : []),
      ...(request.referenceImage ? [request.referenceImage] : [])
    ].filter(Boolean);

    if (allImages.length > 0) {
      const thumbWrap = document.createElement('div');
      thumbWrap.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;flex-shrink:0;';
      allImages.forEach((src) => {
        const img = document.createElement('img');
        img.className = 'req-ref-thumb';
        img.src = src;
        img.alt = request.productType;
        img.onerror = function () { this.style.display = 'none'; };
        thumbWrap.appendChild(img);
      });
      body.appendChild(thumbWrap);
    }

    const grid = document.createElement('div');
    grid.className = 'req-detail-grid';

    const addField = (label, value, full = false) => {
      if (!value) return;
      const item = document.createElement('div');
      item.className = 'req-detail-item' + (full ? ' req-detail-full' : '');
      const lbl = document.createElement('strong');
      lbl.textContent = label;
      const val = document.createElement('span');
      val.textContent = value;
      item.append(lbl, val);
      grid.appendChild(item);
    };

    addField('Loại sản phẩm', request.productType);
    addField('Ngân sách dự kiến', `${Number(request.budget || 0).toLocaleString('vi-VN')} đ`);
    addField('Chất liệu & Charm', request.materials || 'Theo mô tả');
    addField('Số lượng', String(request.quantity || 1));
    if (request.size) addField('Kích thước', request.size);
    if (request.deadline) addField('Thời gian mong muốn', request.deadline);
    addField('Mô tả chi tiết yêu cầu', request.charmDescription || 'Chưa có mô tả thêm.', true);

    body.appendChild(grid);
    summary.append(head, body);

    quoteList.replaceChildren();
    window.AuraCraftCustom.listQuotes(requestId).forEach((quote) => {
      const card = document.createElement('article');
      const info = document.createElement('div');
      const nameButton = document.createElement('button');
      const meta = document.createElement('div');
      const note = document.createElement('div');
      const quoteActions = document.createElement('div');
      const amount = document.createElement('div');
      const status = document.createElement('span');
      card.className = `seller-card${quote.status === 'selected' ? ' selected' : quote.status === 'rejected' ? ' rejected' : ''}`;
      card.dataset.quoteId = quote.id;
      card.dataset.experience = quote.note || 'Thợ thủ công nhận đơn theo yêu cầu.';
      card.dataset.years = 'Hồ sơ thợ';
      card.dataset.specialty = quote.note || request.materials;
      info.className = 'seller-info';
      nameButton.type = 'button';
      nameButton.className = 'seller-name-btn';
      nameButton.innerHTML = `<h3>${escapeText(quote.sellerName)}</h3>`;
      nameButton.addEventListener('click', () => {
        infoNameEl.textContent = quote.sellerName;
        infoExperienceEl.textContent = quote.note || 'Chưa có thông tin.';
        infoYearsEl.textContent = `${quote.completedOrders} đơn hoàn thành`;
        infoSpecialtyEl.textContent = request.materials;
        if (quote.portfolio) {
          const portfolio = document.createElement('a');
          portfolio.href = quote.portfolio;
          portfolio.target = '_blank';
          portfolio.rel = 'noopener noreferrer';
          portfolio.textContent = 'Xem portfolio';
          infoSpecialtyEl.append(' ', portfolio);
        }
        infoOverlay.classList.add('cs-open');
      });
      meta.className = 'meta-info';
      meta.textContent = `★ ${quote.rating} · ${quote.completedOrders} đơn · Chế tác: ${quote.days} ngày`;
      note.className = 'quote-details';
      note.textContent = quote.note || 'Thợ chưa thêm ghi chú.';
      status.className = 'status-badge approved';
      status.textContent = quote.status === 'selected' ? 'Đã chọn' : quote.status === 'rejected' ? 'Không được chọn' : 'Đang chờ';
      amount.className = 'quote-price';
      amount.textContent = `${Number(quote.price).toLocaleString('vi-VN')} ₫`;
      quoteActions.className = 'seller-quote';
      quoteActions.append(amount, status);
      if (quote.status === 'pending' && request.status !== 'awarded') {
        const selectButton = document.createElement('button');
        selectButton.type = 'button';
        selectButton.className = 'btn btn-primary btn-sm';
        selectButton.textContent = 'Chọn thợ này';
        selectButton.addEventListener('click', () => {
          try {
            const order = window.AuraCraftCustom.selectQuote(quote.id);
            window.location.href = `checkout.html?orderId=${encodeURIComponent(order.id)}`;
          } catch (error) {
            alert(error.message);
          }
        });
        quoteActions.append(selectButton);
      }
      if (quote.status === 'selected') {
        const chatLink = document.createElement('a');
        chatLink.className = 'btn btn-outline btn-sm';
        chatLink.href = `chat-buyer.html?requestId=${encodeURIComponent(request.id)}`;
        chatLink.textContent = 'Mở chat';
        quoteActions.append(chatLink);
      }
      info.append(nameButton, meta, note);
      card.append(info, quoteActions);
      quoteList.append(card);
    });
    if (!quoteList.children.length) {
      const empty = document.createElement('p');
      empty.textContent = 'Chưa có báo giá nào. Hãy chờ thợ gửi báo giá từ chợ yêu cầu.';
      quoteList.append(empty);
    }
  }

  function escapeText(value) {
    const element = document.createElement('span');
    element.textContent = value;
    return element.innerHTML;
  }

  if (requestId) renderQuotes();

  function openSellerInfo(card, sellerName) {
    infoNameEl.textContent = sellerName;
    infoExperienceEl.textContent = card.dataset.experience || 'Chưa có thông tin.';
    infoYearsEl.textContent = card.dataset.years || 'Chưa có thông tin.';
    infoSpecialtyEl.textContent = card.dataset.specialty || 'Chưa có thông tin.';
    infoOverlay.classList.add('cs-open');
  }
  function closeSellerInfo() {
    infoOverlay.classList.remove('cs-open');
  }
  infoClose.addEventListener('click', closeSellerInfo);
  infoOverlay.addEventListener('click', e => {
    if (e.target === infoOverlay) closeSellerInfo();
  });

  if (!requestId) {
    const cards = document.querySelectorAll('.seller-card');
    cards.forEach(card => {
      const chooseBtn = card.querySelector('.quote-choose-btn');
      const chatBtn = card.querySelector('.quote-chat-btn');
      const nameBtn = card.querySelector('.seller-name-btn');
      const sellerName = card.querySelector('.seller-info h3').textContent;

      nameBtn.addEventListener('click', () => openSellerInfo(card, sellerName));
      chooseBtn.addEventListener('click', () => {
        const alreadyChosen = document.querySelector('.seller-card.selected');
        if (alreadyChosen) return;
        cards.forEach(c => {
          const cChooseBtn = c.querySelector('.quote-choose-btn');
          if (c === card) {
            c.classList.add('selected');
            c.classList.remove('rejected');
            cChooseBtn.textContent = 'Đã chọn';
            cChooseBtn.disabled = true;
            
            // Redirect to checkout for the demo flow
            const virtualOrderId = "ORD-" + Math.floor(1000 + Math.random() * 9000);
            const total = parseInt(c.querySelector('.quote-price').textContent.replace(/[^\d]/g, ''), 10);
            
            // Simulate saving an order
            const orderData = {
                id: virtualOrderId,
                productType: `Custom Mẫu Yêu Cầu`,
                sellerName: sellerName,
                price: total,
                days: parseInt(c.querySelector('.meta-info span:nth-child(3)').textContent.replace(/[^\d]/g, ''), 10) || 5,
                paymentStatus: 'unpaid',
                buyerName: 'Khách hàng',
                buyerEmail: 'khachhang@example.com'
            };
            try {
                const stateStr = localStorage.getItem("auracraft_custom_workflow");
                if (stateStr) {
                    const state = JSON.parse(stateStr);
                    state.orders.push(orderData);
                    localStorage.setItem("auracraft_custom_workflow", JSON.stringify(state));
                }
            } catch (e) {
                console.error(e);
            }
            
            setTimeout(() => {
                window.location.href = `checkout.html?orderId=${virtualOrderId}`;
            }, 500);
          } else {
            c.classList.add('rejected');
            cChooseBtn.textContent = 'Không được chọn';
            cChooseBtn.disabled = true;
          }
        });
      });
      chatBtn.addEventListener('click', () => {
        alert(`Đang mở đoạn chat với ${sellerName}...`);
      });
    });
  }
});