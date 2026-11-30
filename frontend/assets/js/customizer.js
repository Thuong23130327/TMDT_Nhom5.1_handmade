document.addEventListener('DOMContentLoaded', () => {
  const TYPE_CONFIG = {
    bracelet: { label: 'Vòng tay', heading: 'Vòng tay của bạn', slotCount: 14 },
    necklace: { label: 'Dây chuyền', heading: 'Dây chuyền của bạn', slotCount: 10 },
    ring: { label: 'Nhẫn', heading: 'Nhẫn của bạn', slotCount: 6 },
    charm: { label: 'Móc khóa điện thoại', heading: 'Móc khóa điện thoại của bạn', slotCount: 3 }
  };


  const CHARM_IMAGES = (typeof AURA_CHARM_LIBRARY_IMAGES !== 'undefined') ? AURA_CHARM_LIBRARY_IMAGES : {};
  const EXTRA_CHARMS = (typeof AURA_CHARM_LIBRARY_EXTRA !== 'undefined') ? AURA_CHARM_LIBRARY_EXTRA : [];

  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id'), 10);
  const product = (typeof AURA_PRODUCTS !== 'undefined') ? AURA_PRODUCTS.find(p => p.id === productId) : null;
  const type = product ? product.type : (TYPE_CONFIG[params.get('type')] ? params.get('type') : 'bracelet');
  const cfg = TYPE_CONFIG[type];
  let shopName = product ? product.shop : (params.get('shop') || 'Xưởng Mộc An');

  const backHref = 'shop-profile.html';
  const updateShopHeader = () => {
    document.getElementById('czBackLink').href = `${backHref}?shop=${encodeURIComponent(shopName)}`;
    document.getElementById('czBackLink').textContent = `← Quay lại cửa hàng (${shopName})`;
    document.getElementById('czShopInfo').innerHTML =
      `Yêu cầu Custom này sẽ gửi trực tiếp đến <strong>${shopName}</strong> — dùng bộ charm &amp; hạt riêng của thợ.`;
    const libTitle = document.getElementById('czLibraryTitle');
    if (libTitle) libTitle.textContent = `Thư viện vật liệu · ${shopName}`;
  };
  document.getElementById('czCancelLink').href = backHref;
  document.getElementById('czCancelLink').textContent = `Không muốn custom nữa? Quay lại cửa hàng`;

  document.getElementById('czTag').textContent = `Thiết kế Custom · ${cfg.label}`;
  document.getElementById('czHeading').textContent = product ? `Custom: ${product.name}` : cfg.heading;
  updateShopHeader();

  // Kho Charm Ý (Mắt vuông & Tròn)
  const C_DAISY     = { name: 'Charm Hoa Cúc', price: 35000, image: '../assets/img/custom/charm_daisy.jpg' };
  const C_HEART     = { name: 'Charm Trái Tim', price: 35000, image: '../assets/img/custom/charm_heart.jpg' };
  const C_MOON      = { name: 'Charm Trăng Sao', price: 38000, image: '../assets/img/custom/charm_moon.jpg' };
  const C_CLOVER    = { name: 'Charm Cỏ 4 Lá', price: 38000, image: '../assets/img/custom/charm_clover.jpg' };
  const C_BUTTERFLY = { name: 'Charm Bướm Xanh', price: 40000, image: '../assets/img/custom/charm_butterfly.jpg' };
  const C_PLAIN_SLV = { name: 'Mắt Trơn Bạc Ý', price: 15000, image: '', color: '#CFD5DB' };
  const C_PLAIN_GLD = { name: 'Mắt Trơn Vàng 18K', price: 22000, image: '', color: '#E5C158' };

  // Bộ Charm Biển & Thiên Nhiên
  const C_BEACH_SUNSET   = { name: 'Charm Hoàng Hôn Biển', price: 42000, image: '../assets/img/custom/italian/charm_beach_sunset.png' };
  const C_BEACH_UMBRELLA = { name: 'Charm Dù Biển Pastel', price: 42000, image: '../assets/img/custom/italian/charm_beach_umbrella.png' };
  const C_BEACH_STARFISH = { name: 'Charm Sao Biển Mùa Hè', price: 42000, image: '../assets/img/custom/italian/charm_beach_starfish.png' };
  const C_NATURE_HILLS   = { name: 'Charm Đồi Xanh Bình Minh', price: 40000, image: '../assets/img/custom/italian/charm_nature_hills.png' };
  const C_BEACH_ISLAND   = { name: 'Charm Đảo Dừa Nhiệt Đới', price: 42000, image: '../assets/img/custom/italian/charm_beach_island.png' };
  const C_OCEAN_STINGRAY = { name: 'Charm Cá Đuối Đại Dương', price: 45000, image: '../assets/img/custom/italian/charm_ocean_stingray.png' };
  const C_BEACH_SUMMER   = { name: 'Charm Bãi Biển Nắng Vàng', price: 42000, image: '../assets/img/custom/italian/charm_beach_summer.png' };

  // Bộ Charm 12 Cung Hoàng Đạo
  const C_ZODIAC_ARIES       = { name: 'Charm Cung Bạch Dương', price: 32000, image: '../assets/img/custom/italian/charm_zodiac_aries.png' };
  const C_ZODIAC_TAURUS      = { name: 'Charm Cung Kim Ngưu', price: 32000, image: '../assets/img/custom/italian/charm_zodiac_taurus.png' };
  const C_ZODIAC_GEMINI      = { name: 'Charm Cung Song Tử', price: 32000, image: '../assets/img/custom/italian/charm_zodiac_gemini.png' };
  const C_ZODIAC_CANCER      = { name: 'Charm Cung Cự Giải', price: 32000, image: '../assets/img/custom/italian/charm_zodiac_cancer.png' };
  const C_ZODIAC_LEO         = { name: 'Charm Cung Sư Tử', price: 32000, image: '../assets/img/custom/italian/charm_zodiac_leo.png' };
  const C_ZODIAC_VIRGO       = { name: 'Charm Cung Xử Nữ', price: 32000, image: '../assets/img/custom/italian/charm_zodiac_virgo.png' };
  const C_ZODIAC_LIBRA       = { name: 'Charm Cung Thiên Bình', price: 32000, image: '../assets/img/custom/italian/charm_zodiac_libra.png' };
  const C_ZODIAC_SCORPIO     = { name: 'Charm Cung Thiên Yết', price: 32000, image: '../assets/img/custom/italian/charm_zodiac_scorpio.png' };
  const C_ZODIAC_SAGITTARIUS = { name: 'Charm Cung Nhân Mã', price: 32000, image: '../assets/img/custom/italian/charm_zodiac_sagittarius.png' };
  const C_ZODIAC_CAPRICORN   = { name: 'Charm Cung Ma Kết', price: 32000, image: '../assets/img/custom/italian/charm_zodiac_capricorn.png' };
  const C_ZODIAC_AQUARIUS    = { name: 'Charm Cung Bảo Bình', price: 32000, image: '../assets/img/custom/italian/charm_zodiac_aquarius.png' };
  const C_ZODIAC_PISCES      = { name: 'Charm Cung Song Ngư', price: 32000, image: '../assets/img/custom/italian/charm_zodiac_pisces.png' };

  // Bộ Charm Số Đen Tráng Men (0-9)
  const C_NUM_0 = { name: 'Charm Số 0', price: 25000, image: '../assets/img/custom/italian/charm_number_0.png' };
  const C_NUM_1 = { name: 'Charm Số 1', price: 25000, image: '../assets/img/custom/italian/charm_number_1.png' };
  const C_NUM_2 = { name: 'Charm Số 2', price: 25000, image: '../assets/img/custom/italian/charm_number_2.png' };
  const C_NUM_3 = { name: 'Charm Số 3', price: 25000, image: '../assets/img/custom/italian/charm_number_3.png' };
  const C_NUM_4 = { name: 'Charm Số 4', price: 25000, image: '../assets/img/custom/italian/charm_number_4.png' };
  const C_NUM_5 = { name: 'Charm Số 5', price: 25000, image: '../assets/img/custom/italian/charm_number_5.png' };
  const C_NUM_6 = { name: 'Charm Số 6', price: 25000, image: '../assets/img/custom/italian/charm_number_6.png' };
  const C_NUM_7 = { name: 'Charm Số 7', price: 25000, image: '../assets/img/custom/italian/charm_number_7.png' };
  const C_NUM_8 = { name: 'Charm Số 8', price: 25000, image: '../assets/img/custom/italian/charm_number_8.png' };
  const C_NUM_9 = { name: 'Charm Số 9', price: 25000, image: '../assets/img/custom/italian/charm_number_9.png' };

  // Bộ Charm Chữ Cái Vàng Gold
  const C_LETTER_A = { name: 'Charm Chữ A', price: 28000, image: '../assets/img/custom/italian/charm_letter_a.png' };
  const C_LETTER_B = { name: 'Charm Chữ B', price: 28000, image: '../assets/img/custom/italian/charm_letter_b.png' };
  const C_LETTER_C = { name: 'Charm Chữ C', price: 28000, image: '../assets/img/custom/italian/charm_letter_c.png' };
  const C_LETTER_D = { name: 'Charm Chữ D', price: 28000, image: '../assets/img/custom/italian/charm_letter_d.png' };
  const C_LETTER_E = { name: 'Charm Chữ E', price: 28000, image: '../assets/img/custom/italian/charm_letter_e.png' };
  const C_LETTER_F = { name: 'Charm Chữ F', price: 28000, image: '../assets/img/custom/italian/charm_letter_f.png' };
  const C_LETTER_G = { name: 'Charm Chữ G', price: 28000, image: '../assets/img/custom/italian/charm_letter_g.png' };
  const C_LETTER_H = { name: 'Charm Chữ H', price: 28000, image: '../assets/img/custom/italian/charm_letter_h.png' };
  const C_LETTER_I = { name: 'Charm Chữ I', price: 28000, image: '../assets/img/custom/italian/charm_letter_i.png' };
  const C_LETTER_J = { name: 'Charm Chữ J', price: 28000, image: '../assets/img/custom/italian/charm_letter_j.png' };
  const C_LETTER_K = { name: 'Charm Chữ K', price: 28000, image: '../assets/img/custom/italian/charm_letter_k.png' };
  const C_LETTER_L = { name: 'Charm Chữ L', price: 28000, image: '../assets/img/custom/italian/charm_letter_l.png' };
  const C_LETTER_M = { name: 'Charm Chữ M', price: 28000, image: '../assets/img/custom/italian/charm_letter_m.png' };
  const C_LETTER_N = { name: 'Charm Chữ N', price: 28000, image: '../assets/img/custom/italian/charm_letter_n.png' };
  const C_LETTER_O = { name: 'Charm Chữ O', price: 28000, image: '../assets/img/custom/italian/charm_letter_o.png' };
  const C_LETTER_P = { name: 'Charm Chữ P', price: 28000, image: '../assets/img/custom/italian/charm_letter_p.png' };
  const C_LETTER_Q = { name: 'Charm Chữ Q', price: 28000, image: '../assets/img/custom/italian/charm_letter_q.png' };
  const C_LETTER_R = { name: 'Charm Chữ R', price: 28000, image: '../assets/img/custom/italian/charm_letter_r.png' };
  const C_LETTER_T = { name: 'Charm Chữ T', price: 28000, image: '../assets/img/products/letter_T.png' };
  const C_LETTER_U = { name: 'Charm Chữ U', price: 28000, image: '../assets/img/custom/italian/charm_letter_u.png' };
  const C_LETTER_V = { name: 'Charm Chữ V', price: 28000, image: '../assets/img/custom/italian/charm_letter_v.png' };
  const C_LETTER_W = { name: 'Charm Chữ W', price: 28000, image: '../assets/img/custom/italian/charm_letter_w.png' };
  const C_LETTER_X = { name: 'Charm Chữ X', price: 28000, image: '../assets/img/custom/italian/charm_letter_x.png' };
  const C_LETTER_Y = { name: 'Charm Chữ Y', price: 28000, image: '../assets/img/custom/italian/charm_letter_y.png' };
  const C_LETTER_Z = { name: 'Charm Chữ Z', price: 28000, image: '../assets/img/custom/italian/charm_letter_z.png' };

  // Kho Hạt tròn (Phong thủy & Tự nhiên)
  const B_WOOD       = { name: 'Hạt Gỗ Trầm', price: 15000, image: '../assets/img/custom/bead_wood.jpg', color: '#8B5E3C' };
  const B_AMETHYST   = { name: 'Hạt Thạch Anh Tím', price: 28000, image: '../assets/img/custom/bead_amethyst.jpg', color: '#8E44AD' };
  const B_PEARL      = { name: 'Hạt Ngọc Trai', price: 32000, image: '../assets/img/custom/bead_pearl.jpg', color: '#F5F5F5' };
  const B_JADE       = { name: 'Hạt Ngọc Bích Xanh', price: 34000, image: '../assets/img/custom/bead_jade.jpg', color: '#2E8B57' };
  const B_ROSE       = { name: 'Hạt Thạch Anh Hồng', price: 26000, image: '../assets/img/custom/bead_rosequartz.jpg', color: '#E8A5B8' };
  const B_OBSIDIAN   = { name: 'Hạt Đá Obsidian Đen', price: 22000, image: '../assets/img/custom/bead_obsidian.jpg', color: '#1C1C1C' };
  const B_AQUA       = { name: 'Hạt Đá Aquamarine', price: 30000, image: '../assets/img/custom/bead_aquamarine.jpg', color: '#4FB0C6' };
  const B_AMBER      = { name: 'Hạt Hổ Phách Vàng', price: 36000, image: '../assets/img/custom/bead_amber.jpg', color: '#D4882A' };

  // Bộ đầy đủ toàn bộ Charm Ý & Hạt tròn (dành cho Shop Anna để demo đầy đủ nhất)
  const ALL_ITALIAN_CHARMS = [
    C_DAISY, C_HEART, C_MOON, C_BUTTERFLY, C_CLOVER, C_PLAIN_SLV, C_PLAIN_GLD,
    C_BEACH_SUNSET, C_BEACH_UMBRELLA, C_BEACH_STARFISH, C_NATURE_HILLS, C_BEACH_ISLAND, C_OCEAN_STINGRAY, C_BEACH_SUMMER,
    C_ZODIAC_ARIES, C_ZODIAC_TAURUS, C_ZODIAC_GEMINI, C_ZODIAC_CANCER, C_ZODIAC_LEO, C_ZODIAC_VIRGO,
    C_ZODIAC_LIBRA, C_ZODIAC_SCORPIO, C_ZODIAC_SAGITTARIUS, C_ZODIAC_CAPRICORN, C_ZODIAC_AQUARIUS, C_ZODIAC_PISCES,
    C_NUM_0, C_NUM_1, C_NUM_2, C_NUM_3, C_NUM_4, C_NUM_5, C_NUM_6, C_NUM_7, C_NUM_8, C_NUM_9,
    C_LETTER_A, C_LETTER_B, C_LETTER_C, C_LETTER_D, C_LETTER_E, C_LETTER_F, C_LETTER_G, C_LETTER_H,
    C_LETTER_I, C_LETTER_J, C_LETTER_K, C_LETTER_L, C_LETTER_M, C_LETTER_N, C_LETTER_O, C_LETTER_P,
    C_LETTER_Q, C_LETTER_R, C_LETTER_T, C_LETTER_U, C_LETTER_V, C_LETTER_W, C_LETTER_X, C_LETTER_Y, C_LETTER_Z
  ];
  const ALL_BEADS = [B_WOOD, B_AMETHYST, B_PEARL, B_JADE, B_ROSE, B_OBSIDIAN, B_AQUA, B_AMBER];

  // Bộ sưu tập riêng của từng thợ / xưởng (dàn trải theo phong cách từng shop)
  const SHOP_CATALOGS = {
    'Xưởng Mộc An': {
      italian: [C_CLOVER, C_DAISY, C_MOON, C_NATURE_HILLS, C_ZODIAC_CAPRICORN, C_ZODIAC_TAURUS, C_ZODIAC_VIRGO, C_NUM_6, C_NUM_8, C_NUM_9, C_LETTER_A, C_LETTER_M, C_LETTER_N, C_PLAIN_SLV],
      beaded:  [B_WOOD, B_AMBER, B_OBSIDIAN, B_JADE, B_PEARL]
    },
    'Anna Nguyễn': {
      italian: ALL_ITALIAN_CHARMS,
      beaded:  ALL_BEADS
    },
    'Shop Anna (Charm Ý S925)': {
      italian: ALL_ITALIAN_CHARMS,
      beaded:  ALL_BEADS
    },
    'Silver Soul Studio': {
      italian: [C_MOON, C_BUTTERFLY, C_HEART, C_ZODIAC_ARIES, C_ZODIAC_GEMINI, C_ZODIAC_SCORPIO, C_ZODIAC_SAGITTARIUS, C_ZODIAC_AQUARIUS, C_ZODIAC_LIBRA, C_NUM_1, C_NUM_3, C_NUM_7, C_LETTER_E, C_LETTER_G, C_LETTER_I, C_LETTER_J, C_LETTER_R, C_LETTER_V, C_PLAIN_SLV],
      beaded:  [B_AMETHYST, B_AQUA, B_OBSIDIAN, B_PEARL]
    },
    'Ngọc Craft': {
      italian: [C_CLOVER, C_MOON, C_NATURE_HILLS, C_ZODIAC_TAURUS, C_ZODIAC_CANCER, C_ZODIAC_VIRGO, C_ZODIAC_CAPRICORN, C_NUM_2, C_NUM_5, C_NUM_6, C_NUM_8, C_LETTER_D, C_LETTER_H, C_LETTER_P, C_LETTER_Q, C_PLAIN_GLD],
      beaded:  [B_JADE, B_AMETHYST, B_ROSE, B_AQUA, B_AMBER, B_OBSIDIAN]
    },
    'Handmade By My': {
      italian: [C_DAISY, C_HEART, C_BUTTERFLY, C_BEACH_UMBRELLA, C_BEACH_STARFISH, C_ZODIAC_PISCES, C_ZODIAC_CANCER, C_ZODIAC_LIBRA, C_NUM_0, C_NUM_2, C_NUM_4, C_LETTER_B, C_LETTER_F, C_LETTER_H, C_LETTER_L, C_LETTER_T, C_PLAIN_GLD],
      beaded:  [B_PEARL, B_ROSE, B_AQUA, B_AMBER]
    },
    'Vũ Đức Minh': {
      italian: [C_HEART, C_CLOVER, C_DAISY, C_NUM_0, C_NUM_1, C_NUM_2, C_NUM_3, C_NUM_4, C_NUM_5, C_LETTER_A, C_LETTER_D, C_LETTER_H, C_LETTER_M, C_LETTER_T, C_LETTER_U, C_LETTER_V, C_LETTER_W, C_PLAIN_GLD],
      beaded:  [B_WOOD, B_PEARL, B_ROSE, B_AMBER]
    },
    'Trần Bảo': {
      italian: [C_MOON, C_BUTTERFLY, C_OCEAN_STINGRAY, C_BEACH_SUNSET, C_BEACH_ISLAND, C_ZODIAC_LEO, C_ZODIAC_SCORPIO, C_ZODIAC_SAGITTARIUS, C_NUM_3, C_NUM_7, C_NUM_9, C_LETTER_K, C_LETTER_O, C_LETTER_T, C_LETTER_X, C_LETTER_Z, C_PLAIN_SLV],
      beaded:  [B_AQUA, B_JADE, B_AMETHYST, B_PEARL]
    },
    'Vintage Vibes': {
      italian: [C_MOON, C_CLOVER, C_NATURE_HILLS, C_ZODIAC_CAPRICORN, C_ZODIAC_TAURUS, C_ZODIAC_ARIES, C_NUM_4, C_NUM_5, C_NUM_8, C_LETTER_C, C_LETTER_G, C_LETTER_H, C_LETTER_R, C_LETTER_V, C_LETTER_Y, C_PLAIN_GLD, C_PLAIN_SLV],
      beaded:  [B_OBSIDIAN, B_AMBER, B_WOOD, B_JADE]
    },
    'Beachy Crafts': {
      italian: [C_BEACH_SUNSET, C_BEACH_UMBRELLA, C_BEACH_STARFISH, C_BEACH_ISLAND, C_OCEAN_STINGRAY, C_BEACH_SUMMER, C_NATURE_HILLS, C_BUTTERFLY, C_DAISY, C_ZODIAC_PISCES, C_ZODIAC_AQUARIUS, C_LETTER_B, C_LETTER_U, C_PLAIN_SLV],
      beaded:  [B_PEARL, B_AQUA, B_ROSE, B_AMBER]
    },
    'Cute Phone': {
      italian: [C_HEART, C_DAISY, C_BUTTERFLY, C_BEACH_UMBRELLA, C_BEACH_STARFISH, C_NUM_0, C_NUM_1, C_NUM_6, C_NUM_8, C_NUM_9, C_LETTER_A, C_LETTER_C, C_LETTER_H, C_LETTER_K, C_LETTER_M, C_LETTER_N, C_LETTER_T, C_LETTER_U, C_LETTER_Y],
      beaded:  [B_ROSE, B_PEARL, B_AQUA, B_AMETHYST]
    }
  };

  function getShopCatalog(name) {
    if (SHOP_CATALOGS[name]) return SHOP_CATALOGS[name];
    const lower = String(name || '').toLowerCase();
    const matchedKey = Object.keys(SHOP_CATALOGS).find(k =>
      lower.includes(k.toLowerCase()) || k.toLowerCase().includes(lower)
    );
    if (matchedKey) return SHOP_CATALOGS[matchedKey];
    return {
      italian: [C_DAISY, C_HEART, C_MOON, C_CLOVER, C_BUTTERFLY, C_PLAIN_SLV, C_LETTER_H, C_LETTER_T],
      beaded:  [B_WOOD, B_AMETHYST, B_PEARL, B_JADE, B_ROSE, B_OBSIDIAN, B_AQUA, B_AMBER]
    };
  }

  const requestedStyle = params.get('style');
  let braceletStyle = (requestedStyle === 'beaded' || (product && /hạt|gỗ|ngọc trai|đá|thạch anh/i.test(product.name)))
    ? 'beaded'
    : 'italian';
  let LIBRARY_ITEMS = getShopCatalog(shopName)[braceletStyle];

  const styleSelect = document.getElementById('czBraceletStyle');
  const textAutofillEl = document.getElementById('czTextAutofill');
  function syncStyleUI() {
    if (styleSelect) styleSelect.value = braceletStyle;
    if (textAutofillEl) {
      textAutofillEl.style.display = (braceletStyle === 'beaded') ? 'none' : '';
    }
  }
  syncStyleUI();

  if (styleSelect) {
    styleSelect.addEventListener('change', (e) => {
      braceletStyle = e.target.value;
      syncStyleUI();
      LIBRARY_ITEMS = getShopCatalog(shopName)[braceletStyle];
      slots = new Array(totalSlots).fill(null);
      renderLibrary();
      refreshAll();
    });
  }

  const stripEl = document.getElementById('czStrip');
  const slotCounterEl = document.getElementById('czSlotCounter');
  const libraryEl = document.getElementById('czLibrary');
  const priceList = document.getElementById('czPriceList');
  const totalEl = document.getElementById('czTotal');

  let totalSlots = cfg.slotCount;
  let slots = new Array(totalSlots).fill(null);

  // Nạp cấu hình charm mẫu ban đầu (từ default_configuration_json của sản phẩm)
  let loadedFromConfig = false;
  if (product && product.default_configuration_json) {
    try {
      const config = typeof product.default_configuration_json === 'string'
        ? JSON.parse(product.default_configuration_json)
        : product.default_configuration_json;
      if (Array.isArray(config.slots)) {
        config.slots.forEach((item, idx) => {
          if (idx < totalSlots) {
            slots[idx] = item;
          }
        });
        loadedFromConfig = true;
      }
    } catch (err) {
      console.warn('Lỗi đọc default_configuration_json:', err);
    }
  }

  // Fallback demo nếu sản phẩm chưa có cấu hình riêng
  if (!loadedFromConfig && productId) {
    for (let i = 0; i < totalSlots; i++) {
      slots[i] = LIBRARY_ITEMS[i % Math.min(4, LIBRARY_ITEMS.length)];
    }
  }

  const sizeSelect = document.getElementById('czSlotSize');
  if (sizeSelect) {
    if (![...sizeSelect.options].some(o => Number(o.value) === totalSlots)) {
      const opt = document.createElement('option');
      opt.value = String(totalSlots);
      opt.textContent = `${totalSlots} vị trí (Mặc định)`;
      sizeSelect.insertBefore(opt, sizeSelect.firstChild);
    }
    sizeSelect.value = String(totalSlots);
    sizeSelect.addEventListener('change', (e) => {
      const newSize = parseInt(e.target.value, 10);
      if (newSize > totalSlots) {
        slots = slots.concat(new Array(newSize - totalSlots).fill(null));
      } else if (newSize < totalSlots) {
        slots = slots.slice(0, newSize);
      }
      totalSlots = newSize;
      refreshAll();
    });
  }

  const clearAllBtn = document.getElementById('czClearAllBtn');
  if (clearAllBtn) {
    clearAllBtn.addEventListener('click', () => {
      if (filledCount() === 0) return;
      if (confirm('Xóa toàn bộ charm/hạt đã chọn để phối lại từ đầu?')) {
        slots = new Array(totalSlots).fill(null);
        refreshAll();
      }
    });
  }

  const autoFillBtn = document.getElementById('czAutoFillBtn');
  const textInput = document.getElementById('czTextInput');
  const textFontSelect = document.getElementById('czTextFont');

  if (autoFillBtn && textInput && textFontSelect) {
    autoFillBtn.addEventListener('click', () => {
      const text = textInput.value.trim().toUpperCase();
      if (!text) {
        alert('Vui lòng nhập chữ cần xếp.');
        return;
      }
      const font = textFontSelect.value;
      const price = font === 'Chữ Đen' ? 10000 : 15000;
      const color = font === 'Chữ Đen' ? '#333333' : '#E5C158';
      let charIndex = 0;
      for (let i = 0; i < totalSlots; i++) {
        if (slots[i] === null) {
          if (charIndex < text.length) {
            const char = text[charIndex];
            let charImage = '';
            if (/^[0-9]$/.test(char)) {
              charImage = `../assets/img/custom/italian/charm_number_${char}.png`;
            } else if (/^[A-R,U-Z]$/.test(char)) {
              charImage = `../assets/img/custom/italian/charm_letter_${char.toLowerCase()}.png`;
            } else {
              charImage = `../assets/img/products/letter_${char}.png`;
            }
            slots[i] = {
              name: `${font} - ${char}`,
              price: price,
              color: color,
              image: charImage
            };
            charIndex++;
          } else {
            break;
          }
        }
      }
      if (charIndex < text.length) {
        alert(`Không đủ ô trống! Chỉ xếp được ${charIndex}/${text.length} chữ. Hãy đổi sang cỡ vòng lớn hơn.`);
      }
      refreshAll();
    });
  }

  const formatVND = n => n.toLocaleString('vi-VN') + ' ₫';

  function pieceColor(name) {
    const map = {
      'Hạt chữ': '#C9A24B',
      'Charm hoa': '#D9789A',
      'Charm tim': '#C0524F',
      'Charm cỏ 4 lá': '#5C9668'
    };
    return map[name] || '#425B9A';
  }

  function filledCount() {
    return slots.filter(s => s !== null).length;
  }

  function renderTotal() {
    const total = slots.reduce((sum, p) => sum + (p ? p.price : 0), 0);
    totalEl.textContent = formatVND(total);
    totalEl.classList.remove('cz-bump');
    void totalEl.offsetWidth;
    totalEl.classList.add('cz-bump');
  }

  function renderPriceList() {
    priceList.innerHTML = '';
    const placed = slots.filter(s => s !== null);
    if (placed.length === 0) {
      priceList.innerHTML = '<li class="cz-price-empty">Chưa có thành phần nào</li>';
      return;
    }
    placed.forEach(p => {
      const li = document.createElement('li');
      li.innerHTML = `<span>${p.name}</span><span>${formatVND(p.price)}</span>`;
      priceList.appendChild(li);
    });
  }

  function renderSlotCounter() {
    const filled = filledCount();
    slotCounterEl.innerHTML = `Charm tùy chỉnh: <strong>${filled}/${totalSlots}</strong> · Còn ${totalSlots - filled} vị trí`;
  }

  function removeFromSlot(index) {
    slots[index] = null;
    refreshAll();
  }
  function handleDropOnSlot(e, index) {
    e.preventDefault();
    e.currentTarget.classList.remove('cz-slot-dragover');

    const fromSlotIndex = e.dataTransfer.getData('text/slot-index');
    if (fromSlotIndex !== '') {
      const fi = parseInt(fromSlotIndex, 10);
      if (fi === index) return;
      const tmp = slots[index];
      slots[index] = slots[fi];
      slots[fi] = tmp;
      refreshAll();
      return;
    }

    const name = e.dataTransfer.getData('text/name');
    if (!name) return;
    const price = parseInt(e.dataTransfer.getData('text/price'), 10) || 0;
    const image = e.dataTransfer.getData('text/image') || null;
    const color = e.dataTransfer.getData('text/color') || null;
    slots[index] = { name, price, image, color };
    refreshAll();
  }

  function renderStrip() {
    stripEl.innerHTML = '';
    stripEl.classList.toggle('cz-mode-beaded', braceletStyle === 'beaded');
    slots.forEach((piece, index) => {
      const slot = document.createElement('div');
      slot.className = 'cz-slot ' + (piece ? 'cz-slot-filled' : 'cz-slot-empty');
      slot.dataset.index = index + 1;

      if (piece) {
        if (piece.image) {
          slot.style.background = `url('${piece.image}') center/cover no-repeat, ${piece.color || pieceColor(piece.name)}`;
        } else if ((piece.name || '').toLowerCase().includes('vàng')) {
          slot.classList.add('cz-plain-gold');
        } else if ((piece.name || '').toLowerCase().includes('trơn') || (piece.name || '').toLowerCase().includes('bạc')) {
          slot.classList.add('cz-plain-silver');
        } else {
          slot.style.background = piece.color || pieceColor(piece.name);
          slot.textContent = piece.name.charAt(0);
        }
        slot.title = piece.name + ' — kéo để đổi vị trí, bấm × để xóa';
        slot.draggable = true;

        slot.addEventListener('dragstart', e => {
          e.dataTransfer.setData('text/slot-index', String(index));
        });

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'cz-slot-remove';
        removeBtn.setAttribute('aria-label', `Xóa ${piece.name}`);
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', e => {
          e.stopPropagation();
          removeFromSlot(index);
        });
        slot.appendChild(removeBtn);
      } else {
        slot.style.background = '';
        slot.title = `Vị trí ${index + 1} — còn trống`;
      }

      slot.addEventListener('dragover', e => {
        e.preventDefault();
        slot.classList.add('cz-slot-dragover');
      });
      slot.addEventListener('dragleave', () => slot.classList.remove('cz-slot-dragover'));
      slot.addEventListener('drop', e => handleDropOnSlot(e, index));

      stripEl.appendChild(slot);
    });
  }

  function refreshAll() {
    renderStrip();
    renderPriceList();
    renderSlotCounter();
    renderTotal();
    updateLibraryFullState();
  }
  function updateLibraryFullState() {
    const isFull = filledCount() >= totalSlots;
    libraryEl.querySelectorAll('.cz-lib-strip-item').forEach(el => {
      el.classList.toggle('is-full', isFull);
    });
  }

  function renderLibrary() {
    libraryEl.innerHTML = '';
    libraryEl.classList.toggle('cz-mode-beaded', braceletStyle === 'beaded');
    LIBRARY_ITEMS.forEach(item => {
      const el = document.createElement('div');
      el.className = 'cz-lib-strip-item';
      el.draggable = true;

      const photo = document.createElement('div');
      photo.className = 'cz-lib-strip-photo';
      if (item.image) {
        photo.style.background = `url('${item.image}') center/cover no-repeat, ${item.color || pieceColor(item.name)}`;
      } else if ((item.name || '').toLowerCase().includes('vàng')) {
        photo.classList.add('cz-plain-gold');
      } else if ((item.name || '').toLowerCase().includes('trơn') || (item.name || '').toLowerCase().includes('bạc')) {
        photo.classList.add('cz-plain-silver');
      } else {
        photo.style.background = item.color || pieceColor(item.name);
      }

      const name = document.createElement('span');
      name.className = 'cz-lib-strip-name';
      name.textContent = item.name;

      const price = document.createElement('small');
      price.className = 'cz-lib-strip-price';
      price.textContent = formatVND(item.price);

      el.appendChild(photo);
      el.appendChild(name);
      el.appendChild(price);

      el.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/name', item.name);
        e.dataTransfer.setData('text/price', String(item.price));
        if (item.image) e.dataTransfer.setData('text/image', item.image);
        if (item.color) e.dataTransfer.setData('text/color', item.color);
      });

      el.addEventListener('click', () => {
        const emptyIndex = slots.findIndex(s => s === null);
        if (emptyIndex === -1) {
          alert('Dải đã đủ vị trí. Vui lòng xóa bớt charm trước khi thêm charm mới.');
          return;
        }
        slots[emptyIndex] = { name: item.name, price: item.price, image: item.image || null, color: item.color || null };
        refreshAll();
      });

      libraryEl.appendChild(el);
    });
  }

  renderLibrary();
  refreshAll();

  const sendShopBtn = document.getElementById('czSendShopBtn');
  const saveDesignBtn = document.getElementById('czSaveDesignBtn');
  const sendOverlay = document.getElementById('czSendModalOverlay');
  const sendModalClose = document.getElementById('czSendModalClose');
  const sendShopNameEl = document.getElementById('czSendShopName');

  if (saveDesignBtn) {
    saveDesignBtn.addEventListener('click', () => {
        if (filledCount() === 0) {
            alert('Vui lòng thêm ít nhất một charm vào thiết kế trước khi lưu.');
            return;
        }
        alert('Thiết kế của bạn đã được lưu vào Bộ sưu tập cá nhân!');
    });
  }

  sendShopBtn.addEventListener('click', () => {
    if (filledCount() === 0) {
      alert('Vui lòng thêm ít nhất một charm vào thiết kế trước khi đặt hàng.');
      return;
    }

    const total = slots.reduce((sum, p) => sum + (p ? p.price : 0), 0);
    const placedItems = slots.filter(Boolean);
    const placedSummary = placedItems.map(p => p.name).join(', ');
    const styleLabel = braceletStyle === 'beaded' ? 'Vòng Tay Hạt' : 'Vòng Charm Ý';
    const firstWithImg = placedItems.find(p => p.image);
    const thumbPath = firstWithImg
      ? firstWithImg.image.replace(/^\.\.\//, '')
      : 'assets/img/products/bracelet_01.jpg';

    const virtualOrderId = "ORD-" + Math.floor(1000 + Math.random() * 9000);
    const orderData = {
        id: virtualOrderId,
        productId: product ? product.id : 1,
        productType: product ? `Custom: ${product.name}` : `Custom: ${styleLabel} (${totalSlots} vị trí)`,
        sellerName: shopName,
        price: total,
        thumbnailUrl: thumbPath,
        details: `[${shopName}] ${styleLabel} (${filledCount()}/${totalSlots} vị trí): ${placedSummary}`,
        days: 5,
        paymentStatus: 'unpaid',
        buyerName: 'Khách hàng',
        buyerEmail: 'khachhang@example.com'
    };

    sessionStorage.setItem("auracraft_pending_custom_order", JSON.stringify(orderData));

    try {
        const stateStr = localStorage.getItem("auracraft_custom_workflow");
        const state = stateStr ? JSON.parse(stateStr) : { orders: [] };
        state.orders = Array.isArray(state.orders) ? state.orders : [];
        state.orders.push(orderData);
        localStorage.setItem("auracraft_custom_workflow", JSON.stringify(state));
    } catch (e) {
        console.error(e);
    }

    window.location.href = `checkout.html?orderId=${encodeURIComponent(orderData.id)}&custom=1`;
  });
  sendModalClose.addEventListener('click', () => { window.location.href = backHref; });

  const previewBtn = document.getElementById('czPreviewCanvasBtn');
  const previewOverlay = document.getElementById('czPreviewModalOverlay');
  const previewCloseBtn = document.getElementById('czPreviewModalClose');
  const previewCanvas = document.getElementById('czPreviewCanvas');
  const previewSummary = document.getElementById('czPreviewSummary');
  const downloadCanvasBtn = document.getElementById('czDownloadCanvasBtn');
  const metalSilverBtn = document.getElementById('czMetalSilverBtn');
  const metalGoldBtn = document.getElementById('czMetalGoldBtn');

  let previewMetal = 'silver';
  const previewImgCache = {};

  function loadPreviewImage(src) {
    if (!src) return Promise.resolve(null);
    return new Promise((resolve) => {
      if (previewImgCache[src]) return resolve(previewImgCache[src]);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => { previewImgCache[src] = img; resolve(img); };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function drawItalianCharmLink(ctx, x, y, w, h, slotItem) {
    const bevelH = 5;
    const isGold = previewMetal === 'gold';
    const topColor = isGold ? '#F6E18A' : '#ECEFF1';
    const botColor = isGold ? '#B98E23' : '#90979F';
    const midColor = isGold ? '#E2BD50' : '#CFD5DB';
    const borderColor = isGold ? '#9B761A' : '#737A82';

    ctx.fillStyle = midColor;
    ctx.fillRect(x, y, w, h);

    const topGrad = ctx.createLinearGradient(x, y, x, y + bevelH);
    topGrad.addColorStop(0, topColor);
    topGrad.addColorStop(1, midColor);
    ctx.fillStyle = topGrad;
    ctx.fillRect(x, y, w, bevelH);

    const botGrad = ctx.createLinearGradient(x, y + h - bevelH, x, y + h);
    botGrad.addColorStop(0, midColor);
    botGrad.addColorStop(1, botColor);
    ctx.fillStyle = botGrad;
    ctx.fillRect(x, y + h - bevelH, w, bevelH);

    const innerX = x + 2;
    const innerY = y + bevelH;
    const innerW = w - 4;
    const innerH = h - bevelH * 2;

    const img = slotItem && slotItem.image ? await loadPreviewImage(slotItem.image) : null;
    if (img) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(innerX, innerY, innerW, innerH);
      ctx.drawImage(img, innerX, innerY, innerW, innerH);
    } else if (slotItem) {
      ctx.fillStyle = slotItem.color || '#D9789A';
      ctx.fillRect(innerX, innerY, innerW, innerH);
    } else {
      const plainGrad = ctx.createLinearGradient(innerX, innerY, innerX + innerW, innerY);
      plainGrad.addColorStop(0, midColor);
      plainGrad.addColorStop(0.5, topColor);
      plainGrad.addColorStop(1, midColor);
      ctx.fillStyle = plainGrad;
      ctx.fillRect(innerX, innerY, innerW, innerH);
    }

    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  }

  async function renderBeadedCircleCanvas(ctx) {
    const cx = previewCanvas.width / 2;
    const cy = previewCanvas.height / 2;
    const radius = 115;

    ctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
    const bgGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 200);
    bgGrad.addColorStop(0, '#FFFFFF');
    bgGrad.addColorStop(1, '#F3ECE2');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, previewCanvas.width, previewCanvas.height);

    // Dây cước vòng
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#B89F8D';
    ctx.lineWidth = 5;
    ctx.shadowColor = 'rgba(90, 62, 43, 0.25)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 5;
    ctx.stroke();
    ctx.restore();

    const beadSize = Math.min(36, Math.floor((2 * Math.PI * radius) / totalSlots) - 2);
    for (let i = 0; i < totalSlots; i++) {
      const angle = (i / totalSlots) * Math.PI * 2 - Math.PI / 2;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      const item = slots[i];

      ctx.save();
      ctx.translate(x, y);
      ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetX = 1;
      ctx.shadowOffsetY = 3;

      ctx.beginPath();
      ctx.arc(0, 0, beadSize / 2, 0, Math.PI * 2);
      ctx.fillStyle = item ? (item.color || '#D7CCC8') : '#EFEBE9';
      ctx.fill();

      if (item && item.image) {
        const img = await loadPreviewImage(item.image);
        if (img) {
          ctx.save();
          ctx.clip();
          ctx.drawImage(img, -beadSize / 2, -beadSize / 2, beadSize, beadSize);
          ctx.restore();
        }
      }

      ctx.strokeStyle = item ? 'rgba(255,255,255,0.65)' : '#BCAAA4';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }
  }

  async function renderPreviewCanvas() {
    if (!previewCanvas) return;
    const ctx = previewCanvas.getContext('2d');
    const metalWrap = document.getElementById('czMetalToggleWrap');

    if (braceletStyle === 'beaded') {
      if (metalWrap) metalWrap.style.display = 'none';
      previewCanvas.height = 310;
      await renderBeadedCircleCanvas(ctx);
      const total = slots.reduce((sum, p) => sum + (p ? p.price : 0), 0);
      if (previewSummary) {
        previewSummary.textContent = `Vòng tay hạt (${totalSlots} hạt) · ${formatVND(total)}`;
      }
      return;
    }

    if (metalWrap) metalWrap.style.display = 'flex';
    previewCanvas.height = 220;

    const cols = Math.ceil(totalSlots / 2);
    const linkW = Math.min(48, Math.floor((previewCanvas.width - 40) / cols));
    const linkH = 44;
    const row1Count = cols;
    const row2Count = totalSlots - cols;

    const startX1 = (previewCanvas.width - row1Count * linkW) / 2;
    const startX2 = (previewCanvas.width - row2Count * linkW) / 2;
    const row1Y = 38;
    const row2Y = 114;

    ctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, previewCanvas.width, previewCanvas.height);

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.16)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = '#fff';
    ctx.fillRect(startX1, row1Y, row1Count * linkW, linkH);
    if (row2Count > 0) ctx.fillRect(startX2, row2Y, row2Count * linkW, linkH);
    ctx.restore();

    for (let i = 0; i < totalSlots; i++) {
      const isRow1 = i < row1Count;
      const col = isRow1 ? i : (i - row1Count);
      const x = (isRow1 ? startX1 : startX2) + col * linkW;
      const y = isRow1 ? row1Y : row2Y;
      await drawItalianCharmLink(ctx, x, y, linkW, linkH, slots[i]);
    }

    ctx.fillStyle = '#888';
    ctx.font = '11px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    for (let i = 0; i < totalSlots; i++) {
      const isRow1 = i < row1Count;
      const col = isRow1 ? i : (i - row1Count);
      const x = (isRow1 ? startX1 : startX2) + col * linkW + linkW / 2;
      const y = (isRow1 ? row1Y : row2Y) + linkH + 14;
      ctx.fillText(String(i + 1), x, y);
    }

    const total = slots.reduce((sum, p) => sum + (p ? p.price : 0), 0);
    if (previewSummary) {
      previewSummary.textContent = `${totalSlots} mắt · ${formatVND(total)}`;
    }
  }

  if (previewBtn && previewOverlay) {
    previewBtn.addEventListener('click', () => {
      renderPreviewCanvas();
      previewOverlay.classList.add('active');
      previewOverlay.style.display = 'flex';
    });

    const closePreview = () => {
      previewOverlay.classList.remove('active');
      previewOverlay.style.display = 'none';
    };

    if (previewCloseBtn) previewCloseBtn.addEventListener('click', closePreview);
    previewOverlay.addEventListener('click', (e) => {
      if (e.target === previewOverlay) closePreview();
    });
  }

  if (metalSilverBtn && metalGoldBtn) {
    metalSilverBtn.addEventListener('click', () => {
      previewMetal = 'silver';
      metalSilverBtn.style.borderColor = '#333';
      metalGoldBtn.style.borderColor = '#ccc';
      renderPreviewCanvas();
    });
    metalGoldBtn.addEventListener('click', () => {
      previewMetal = 'gold';
      metalGoldBtn.style.borderColor = '#333';
      metalSilverBtn.style.borderColor = '#ccc';
      renderPreviewCanvas();
    });
  }

  if (downloadCanvasBtn && previewCanvas) {
    downloadCanvasBtn.addEventListener('click', () => {
      const link = document.createElement('a');
      link.download = 'vong-charm-auracraft.png';
      link.href = previewCanvas.toDataURL('image/png');
      link.click();
    });
  }
});