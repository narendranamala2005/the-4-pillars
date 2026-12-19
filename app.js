/* =========================================================
   THE 4 PILLARS — Pure South Indian Foods
   Interactive 3D Menu + POS Billing + CRUD + Sales Analytics
   ========================================================= */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    menu: 't4p_menu_v1',
    orders: 't4p_orders_v1',
    counter: 't4p_invoice_counter_v1',
  };

  // Safe Wikimedia Commons direct thumbnail helper (real CC-licensed photographs)
  const wm = (filename) =>
    `https://commons.wikimedia.org/wiki/Special:FilePath/${filename}?width=800`;

  // Graceful 3D-styled inline SVG fallback if any external image fails offline
  const makeFallbackSvg = (title) => {
    const safeTitle = String(title || 'Pure South Indian').replace(/[<>&"']/g, '');
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
        <defs>
          <radialGradient id="g" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stop-color="#4d3216"/>
            <stop offset="100%" stop-color="#14100b"/>
          </radialGradient>
        </defs>
        <rect width="640" height="480" fill="url(#g)"/>
        <circle cx="320" cy="230" r="135" fill="#1c5b3e" stroke="#f4c96b" stroke-width="6"/>
        <circle cx="320" cy="230" r="95" fill="#d9a441" opacity="0.9"/>
        <circle cx="320" cy="230" r="72" fill="#fff2d2" opacity="0.88"/>
        <text x="320" y="238" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#2a1909" text-anchor="middle">${safeTitle}</text>
        <text x="320" y="420" font-family="sans-serif" font-size="16" letter-spacing="4" fill="#f4c96b" text-anchor="middle">THE 4 PILLARS</text>
      </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  };

  // Verified Pure South Indian Vegetarian Menu (14 real photographs)
  const DEFAULT_MENU = [
    {
      id: 'd1',
      name: 'Classic Masala Dosa',
      category: 'Dosa',
      price: 110,
      badge: 'Bestseller',
      time: '10 mins',
      available: true,
      desc: 'Crispy golden fermented crepe filled with spiced potato palya, served hot with coconut chutney, tomato chutney, and temple sambar.',
      image: wm('MASALA_DOSA.jpg'),
    },
    {
      id: 'd2',
      name: 'Ghee Roast Dosa',
      category: 'Dosa',
      price: 135,
      badge: 'Chef Special',
      time: '10 mins',
      available: true,
      desc: 'Paper-thin roasted cone brushed generously with fragrant cow ghee until caramelized and crisp.',
      image: wm('Ghee_Roast_Dosa.jpg'),
    },
    {
      id: 'd3',
      name: 'Crispy Rava Dosa',
      category: 'Dosa',
      price: 120,
      badge: 'Crispy',
      time: '12 mins',
      available: true,
      desc: 'Lacy semolina-rice crepe tempered with black pepper, cumin, ginger, green chillies, and curry leaves.',
      image: wm('Rava_Dosa.jpg'),
    },
    {
      id: 'd4',
      name: 'Rava Masala Dosa',
      category: 'Dosa',
      price: 140,
      badge: 'Must Try',
      time: '12 mins',
      available: true,
      desc: 'Golden netted rava dosa wrapped around savory potato masala and accompanied by triple chutneys.',
      image: wm('Rava_masala_dosa_%40_Komalas_(6055491799).jpg'),
    },
    {
      id: 'd5',
      name: 'Steamed Idli Sambar',
      category: 'Tiffin',
      price: 70,
      badge: 'Classic',
      time: '5 mins',
      available: true,
      desc: 'Three cloud-soft steamed rice-lentil cakes soaked with piping hot aromatic vegetable sambar.',
      image: wm('Idli_Sambar(South_Indian).jpg'),
    },
    {
      id: 'd6',
      name: 'Crispy Medu Vada',
      category: 'Tiffin',
      price: 75,
      badge: 'Hot & Crisp',
      time: '8 mins',
      available: true,
      desc: 'Pair of golden urad-dal fritters crisp outside and fluffy inside, spiced with crushed pepper and curry leaves.',
      image: wm('Medu_Vada.JPG'),
    },
    {
      id: 'd7',
      name: 'Ghee Ven Pongal',
      category: 'Tiffin',
      price: 95,
      badge: 'Comfort Pick',
      time: '8 mins',
      available: true,
      desc: 'Slow-cooked rice and moong dal enriched with roasted cashews, black pepper, cumin, ginger, and pure ghee.',
      image: wm('Ven_pongal.jpg'),
    },
    {
      id: 'd8',
      name: 'Onion Uttapam',
      category: 'Tiffin',
      price: 115,
      badge: 'Fresh',
      time: '10 mins',
      available: true,
      desc: 'Thick soft rice-lentil pancake topped with caramelized onions, chillies, and fresh coriander.',
      image: wm('Uttapam_with_Coconut_Chutney.jpg'),
    },
    {
      id: 'd9',
      name: 'Kuzhi Paniyaram',
      category: 'Tiffin',
      price: 90,
      badge: 'Heritage',
      time: '12 mins',
      available: true,
      desc: 'Cast-iron pan-seared savory rice dumplings crispy around the edge and tender inside, paired with kara chutney.',
      image: wm('Appa(Sweet_or_Savory_Griddle-Cooked_Rice_Dumplings).jpg'),
    },
    {
      id: 'd10',
      name: 'Banana Leaf Full Meals',
      category: 'Meals & Rice',
      price: 190,
      badge: 'Signature',
      time: '10 mins',
      available: true,
      desc: 'Authentic South Indian thali with steamed rice, sambar, vatha kuzhambu, rasam, kootu, poriyal, appalam, curd, and sweet.',
      image: wm('Traditional_south_indian_meals.jpg'),
    },
    {
      id: 'd11',
      name: 'Bisi Bele Bath',
      category: 'Meals & Rice',
      price: 125,
      badge: 'Spicy',
      time: '10 mins',
      available: true,
      desc: 'Hearty spiced lentil-rice dish simmered with seasonal vegetables, tamarind, roasted spice blend, and ghee.',
      image: wm('Bisi_Bele_Bath.jpg'),
    },
    {
      id: 'd12',
      name: 'Rava Upma',
      category: 'Meals & Rice',
      price: 80,
      badge: 'Light Bite',
      time: '8 mins',
      available: true,
      desc: 'Roasted semolina tossed with mustard seeds, chana dal, curry leaves, green peas, and garden vegetables.',
      image: wm('Rava_Upma_(Suji_or_Semolina_Upma).JPG'),
    },
    {
      id: 'd13',
      name: 'Royal Ghee Mysore Pak',
      category: 'Sweets & Kaapi',
      price: 85,
      badge: 'Sweet',
      time: '5 mins',
      available: true,
      desc: 'Melt-in-mouth traditional sweet crafted from roasted gram flour, pure clarified butter, and golden sugar syrup.',
      image: wm('Mysore_pak.jpg'),
    },
    {
      id: 'd14',
      name: 'Brass Filter Kaapi',
      category: 'Sweets & Kaapi',
      price: 45,
      badge: 'Signature Brew',
      time: '5 mins',
      available: true,
      desc: 'Strong South Indian roast-and-chicory decoction frothed high in traditional davara and tumbler.',
      image: wm('Filter_kaapi.JPG'),
    },
  ];

  // App State
  let menuItems = loadJSON(STORAGE_KEYS.menu, DEFAULT_MENU);
  let orders = loadJSON(STORAGE_KEYS.orders, []);
  let invoiceCounter = Number(localStorage.getItem(STORAGE_KEYS.counter) || 1001);
  let cart = []; // [{ id, name, price, qty }]
  let activeMenuCat = 'All';
  let activePosCat = 'All';
  let paymentMethod = 'UPI';
  let uploadedDataUrl = '';
  let activeModalDishId = null;

  const CATEGORIES = ['All', 'Dosa', 'Tiffin', 'Meals & Rice', 'Sweets & Kaapi'];

  // Utilities
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : structuredClone(fallback);
    } catch {
      return structuredClone(fallback);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEYS.menu, JSON.stringify(menuItems));
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    localStorage.setItem(STORAGE_KEYS.counter, String(invoiceCounter));
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function inr(num) {
    const val = Number(num) || 0;
    return `₹${val.toLocaleString('en-IN', { minimumFractionDigits: val % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
  }

  function toast(msg) {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
      setTimeout(() => el.remove(), 260);
    }, 2400);
  }

  function imgWithFallback(item, extraAttrs = '') {
    const fallback = makeFallbackSvg(item.name);
    const src = item.image || fallback;
    return `<img src="${esc(src)}" alt="${esc(item.name)}" loading="lazy" referrerpolicy="no-referrer" data-fallback="${esc(fallback)}" ${extraAttrs} />`;
  }

  // Attach image error fallbacks cleanly without inline JS
  function bindImgFallbacks(root = document) {
    root.querySelectorAll('img[data-fallback]').forEach((img) => {
      img.onerror = () => {
        const fb = img.dataset.fallback;
        if (fb && img.src !== fb) img.src = fb;
      };
    });
  }

  // ================= TAB NAVIGATION =================
  function switchTab(tabName) {
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('.nav-tab').forEach((btn) =>
    btn.addEventListener('click', () => switchTab(btn.dataset.tab))
  );
  document.querySelectorAll('[data-jump]').forEach((btn) =>
    btn.addEventListener('click', () => switchTab(btn.dataset.jump))
  );
  document.getElementById('brandHomeBtn').addEventListener('click', () => switchTab('menu'));
  document.getElementById('scrollToMenuBtn').addEventListener('click', () => {
    document.getElementById('menuSectionAnchor').scrollIntoView({ behavior: 'smooth' });
  });

  // Keyboard shortcut: "/" focuses menu search
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      switchTab('menu');
      document.getElementById('menuSearchInput').focus();
    }
  });

  // ================= 3D CARD TILT + SCROLL REVEAL =================
  function bind3DTilt(card) {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -8;
      const ry = ((x / rect.width) - 0.5) * 8;
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  }

  function revealCards() {
    const cards = document.querySelectorAll('.dish-card-3d');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            const target = entry.target;
            setTimeout(() => { target.style.transitionDelay = '0ms'; }, 420);
            io.unobserve(target);
          }
        });
      },
      { threshold: 0.08 }
    );
    cards.forEach((card, i) => {
      card.style.transitionDelay = `${Math.min(i * 40, 240)}ms`;
      io.observe(card);
    });
  }

  // ================= MENU RENDER =================
  function renderChips(containerId, activeCat, onSelect) {
    const el = document.getElementById(containerId);
    el.innerHTML = CATEGORIES.map(
      (cat) => `<button type="button" class="chip ${cat === activeCat ? 'active' : ''}" data-cat="${esc(cat)}">${esc(cat)}</button>`
    ).join('');
    el.querySelectorAll('.chip').forEach((btn) =>
      btn.addEventListener('click', () => onSelect(btn.dataset.cat))
    );
  }

  function renderMenu() {
    document.getElementById('heroDishCount').textContent = String(menuItems.filter((i) => i.available).length);
    renderChips('menuCategoryChips', activeMenuCat, (cat) => {
      activeMenuCat = cat;
      renderMenu();
    });

    const query = document.getElementById('menuSearchInput').value.trim().toLowerCase();
    const list = menuItems.filter((item) => {
      const catOk = activeMenuCat === 'All' || item.category === activeMenuCat;
      const qOk =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return catOk && qOk;
    });

    const grid = document.getElementById('menuGrid');
    if (!list.length) {
      grid.innerHTML = `<p class="section-sub">No dishes match "${esc(query)}". Try another keyword.</p>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (item) => `
      <article class="dish-card-3d" data-dish-id="${esc(item.id)}">
        <div class="card-glare"></div>
        <div class="dish-img-stage">
          ${imgWithFallback(item)}
          <span class="veg-dot" title="Pure Vegetarian"></span>
          ${item.badge ? `<span class="dish-badge">${esc(item.badge)}</span>` : ''}
          ${!item.available ? `<div class="soldout-overlay">Sold Out</div>` : ''}
        </div>
        <div class="dish-body">
          <div class="dish-cat">${esc(item.category)} &bull; ${esc(item.time || '10 mins')}</div>
          <h3 class="dish-title">${esc(item.name)}</h3>
          <p class="dish-desc">${esc(item.desc)}</p>
          <div class="dish-footer">
            <span class="dish-price">${inr(item.price)}</span>
            <button type="button" class="btn btn-gold btn-sm add-quick-btn" data-add-id="${esc(item.id)}" ${!item.available ? 'disabled' : ''}>
              ${item.available ? '+ Add to Bill' : 'Unavailable'}
            </button>
          </div>
        </div>
      </article>`
      )
      .join('');

    bindImgFallbacks(grid);
    grid.querySelectorAll('.dish-card-3d').forEach((card) => {
      bind3DTilt(card);
      card.addEventListener('click', (e) => {
        if (e.target.closest('.add-quick-btn')) return;
        openDishModal(card.dataset.dishId);
      });
    });
    grid.querySelectorAll('.add-quick-btn').forEach((btn) =>
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(btn.dataset.addId);
      })
    );
    revealCards();
  }

  document.getElementById('menuSearchInput').addEventListener('input', renderMenu);

  // ================= DISH DETAIL MODAL =================
  function openDishModal(id) {
    const item = menuItems.find((m) => m.id === id);
    if (!item) return;
    activeModalDishId = id;
    const modal = document.getElementById('dishModal');
    const img = document.getElementById('modalDishImg');
    img.dataset.fallback = makeFallbackSvg(item.name);
    img.src = item.image || img.dataset.fallback;
    img.alt = item.name;
    bindImgFallbacks(modal);

    document.getElementById('modalDishCategory').textContent = item.category;
    document.getElementById('modalDishName').textContent = item.name;
    document.getElementById('modalDishPrice').textContent = inr(item.price);
    document.getElementById('modalDishDesc').textContent = item.desc;
    document.getElementById('modalDishMeta').textContent = `Pure Vegetarian • Ready in ~${item.time || '10 mins'}${item.badge ? ` • ${item.badge}` : ''}`;
    const addBtn = document.getElementById('modalAddBtn');
    addBtn.disabled = !item.available;
    addBtn.textContent = item.available ? '+ Add to Bill' : 'Currently Unavailable';
    modal.hidden = false;
  }

  document.getElementById('modalAddBtn').addEventListener('click', () => {
    if (activeModalDishId) {
      addToCart(activeModalDishId);
      document.getElementById('dishModal').hidden = true;
    }
  });

  // Close buttons & backdrop click
  document.querySelectorAll('[data-close]').forEach((btn) =>
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.close).hidden = true;
    })
  );
  document.querySelectorAll('.modal-backdrop').forEach((bd) =>
    bd.addEventListener('click', (e) => {
      if (e.target === bd) bd.hidden = true;
    })
  );

  // ================= QUICK BILLING (POS) =================
  function renderPos() {
    document.getElementById('posInvoicePreview').textContent = `Next Invoice: T4P-${invoiceCounter}`;
    renderChips('posCategoryChips', activePosCat, (cat) => {
      activePosCat = cat;
      renderPos();
    });

    const query = document.getElementById('posSearchInput').value.trim().toLowerCase();
    const list = menuItems.filter((item) => {
      if (!item.available) return false;
      const catOk = activePosCat === 'All' || item.category === activePosCat;
      const qOk = !query || item.name.toLowerCase().includes(query) || item.category.toLowerCase().includes(query);
      return catOk && qOk;
    });

    const grid = document.getElementById('posGrid');
    if (!list.length) {
      grid.innerHTML = `<p class="section-sub">No available items found.</p>`;
    } else {
      grid.innerHTML = list
        .map(
          (item) => `
        <button type="button" class="pos-item" data-pos-id="${esc(item.id)}">
          ${imgWithFallback(item)}
          <div class="pos-item-info">
            <strong>${esc(item.name)}</strong>
            <span>${inr(item.price)}</span>
          </div>
        </button>`
        )
        .join('');
      bindImgFallbacks(grid);
      grid.querySelectorAll('.pos-item').forEach((btn) =>
        btn.addEventListener('click', () => addToCart(btn.dataset.posId))
      );
    }

    renderCart();
  }

  document.getElementById('posSearchInput').addEventListener('input', renderPos);

  function addToCart(id) {
    const item = menuItems.find((m) => m.id === id);
    if (!item || !item.available) return;
    const existing = cart.find((c) => c.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id: item.id, name: item.name, price: Number(item.price), qty: 1 });
    renderCart();
    toast(`Added ${item.name} to bill`);
  }

  function updateCartQty(id, delta) {
    const entry = cart.find((c) => c.id === id);
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) cart = cart.filter((c) => c.id !== id);
    renderCart();
  }

  function calcBillTotals() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discPct = Math.min(50, Math.max(0, Number(document.getElementById('billDiscount').value) || 0));
    const discount = +(subtotal * (discPct / 100)).toFixed(2);
    const taxable = subtotal - discount;
    const gstEnabled = document.getElementById('billGstToggle').checked;
    const gst = gstEnabled ? +(taxable * 0.05).toFixed(2) : 0;
    const total = +(taxable + gst).toFixed(2);
    return { subtotal, discPct, discount, gstEnabled, gst, total };
  }

  function renderCart() {
    const totalQty = cart.reduce((s, c) => s + c.qty, 0);
    document.getElementById('navCartBadge').textContent = String(totalQty);

    const wrap = document.getElementById('billItems');
    if (!cart.length) {
      wrap.innerHTML = `<div class="bill-empty">No items added yet.<br/>Tap a dish to start billing.</div>`;
    } else {
      wrap.innerHTML = cart
        .map(
          (c) => `
        <div class="bill-row">
          <div>
            <div class="bill-row-name">${esc(c.name)}</div>
            <div class="bill-row-sub">${inr(c.price)} each</div>
          </div>
          <div class="qty-ctrl">
            <button type="button" data-qty-id="${esc(c.id)}" data-delta="-1" aria-label="Decrease">−</button>
            <span>${c.qty}</span>
            <button type="button" data-qty-id="${esc(c.id)}" data-delta="1" aria-label="Increase">+</button>
          </div>
          <strong>${inr(c.price * c.qty)}</strong>
        </div>`
        )
        .join('');
      wrap.querySelectorAll('[data-qty-id]').forEach((btn) =>
        btn.addEventListener('click', () => updateCartQty(btn.dataset.qtyId, Number(btn.dataset.delta)))
      );
    }

    const t = calcBillTotals();
    document.getElementById('sumSubtotal').textContent = inr(t.subtotal);
    document.getElementById('sumDiscount').textContent = `-${inr(t.discount)}`;
    document.getElementById('sumGst').textContent = inr(t.gst);
    document.getElementById('sumTotal').textContent = inr(t.total);
  }

  document.getElementById('billGstToggle').addEventListener('change', renderCart);
  document.getElementById('billDiscount').addEventListener('input', renderCart);
  document.getElementById('clearCartBtn').addEventListener('click', () => {
    if (!cart.length) return;
    cart = [];
    renderCart();
    toast('Current bill cleared');
  });

  document.querySelectorAll('.pay-btn').forEach((btn) =>
    btn.addEventListener('click', () => {
      paymentMethod = btn.dataset.pay;
      document.querySelectorAll('.pay-btn').forEach((b) => b.classList.toggle('active', b === btn));
    })
  );

  document.getElementById('completeBillBtn').addEventListener('click', () => {
    if (!cart.length) {
      toast('Add at least one dish to generate a bill');
      return;
    }
    const totals = calcBillTotals();
    const order = {
      invoiceNo: `T4P-${invoiceCounter++}`,
      timestamp: new Date().toISOString(),
      customer: document.getElementById('billCustomer').value.trim() || 'Walk-in Guest',
      table: document.getElementById('billTable').value,
      payment: paymentMethod,
      items: cart.map((c) => ({ ...c })),
      ...totals,
    };

    orders.unshift(order);
    cart = [];
    document.getElementById('billCustomer').value = '';
    document.getElementById('billDiscount').value = '0';
    saveState();
    renderPos();
    renderOrders();
    showReceipt(order);
    toast(`Bill ${order.invoiceNo} generated!`);
  });

  function showReceipt(order) {
    const dt = new Date(order.timestamp).toLocaleString('en-IN');
    document.getElementById('receiptMeta').innerHTML = `
      <div>Invoice : <strong>${esc(order.invoiceNo)}</strong></div>
      <div>Date    : ${esc(dt)}</div>
      <div>Guest   : ${esc(order.customer)}</div>
      <div>Service : ${esc(order.table)} | Paid: ${esc(order.payment)}</div>`;

    document.getElementById('receiptItems').innerHTML = order.items
      .map(
        (i) => `
      <tr>
        <td>${esc(i.name)}</td>
        <td class="r-num">${i.qty}</td>
        <td class="r-num">${inr(i.price * i.qty)}</td>
      </tr>`
      )
      .join('');

    document.getElementById('receiptTotals').innerHTML = `
      <div><span>Subtotal</span><span>${inr(order.subtotal)}</span></div>
      ${order.discount > 0 ? `<div><span>Discount (${order.discPct}%)</span><span>-${inr(order.discount)}</span></div>` : ''}
      ${order.gstEnabled ? `<div><span>CGST (2.5%)</span><span>${inr(order.gst / 2)}</span></div><div><span>SGST (2.5%)</span><span>${inr(order.gst / 2)}</span></div>` : ''}
      <div class="r-grand"><span>TOTAL</span><span>${inr(order.total)}</span></div>`;

    document.getElementById('receiptModal').hidden = false;
  }

  document.getElementById('printReceiptBtn').addEventListener('click', () => window.print());

  // ================= MANAGE MENU CRUD =================
  document.getElementById('dishImageFile').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast('Please choose an image under 2 MB');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      uploadedDataUrl = String(reader.result);
      document.getElementById('uploadPreviewImg').src = uploadedDataUrl;
      document.getElementById('uploadPreviewWrap').hidden = false;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('removePreviewBtn').addEventListener('click', () => {
    uploadedDataUrl = '';
    document.getElementById('dishImageFile').value = '';
    document.getElementById('uploadPreviewWrap').hidden = true;
  });

  function resetDishForm() {
    document.getElementById('dishForm').reset();
    document.getElementById('editDishId').value = '';
    document.getElementById('dishFormTitle').textContent = 'Add New Dish';
    document.getElementById('saveDishBtn').textContent = 'Save Dish';
    document.getElementById('cancelEditBtn').hidden = true;
    document.getElementById('dishAvailable').checked = true;
    uploadedDataUrl = '';
    document.getElementById('uploadPreviewWrap').hidden = true;
  }

  document.getElementById('cancelEditBtn').addEventListener('click', resetDishForm);

  document.getElementById('dishForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('editDishId').value;
    const imgUrlInput = document.getElementById('dishImage').value.trim();
    const payload = {
      id: editId || `d${Date.now()}`,
      name: document.getElementById('dishName').value.trim(),
      category: document.getElementById('dishCategory').value,
      price: Math.max(1, Number(document.getElementById('dishPrice').value)),
      badge: document.getElementById('dishBadge').value.trim(),
      time: document.getElementById('dishTime').value.trim() || '10 mins',
      desc: document.getElementById('dishDesc').value.trim(),
      image: uploadedDataUrl || imgUrlInput || '',
      available: document.getElementById('dishAvailable').checked,
    };

    if (editId) {
      const idx = menuItems.findIndex((m) => m.id === editId);
      if (idx !== -1) menuItems[idx] = payload;
      toast(`Updated "${payload.name}"`);
    } else {
      menuItems.unshift(payload);
      toast(`Added "${payload.name}" to menu`);
    }

    saveState();
    resetDishForm();
    renderAll();
  });

  function renderManage() {
    document.getElementById('manageCount').textContent = String(menuItems.length);
    const tbody = document.getElementById('manageTableBody');
    tbody.innerHTML = menuItems
      .map(
        (item) => `
      <tr>
        <td>
          <div class="td-dish">
            ${imgWithFallback(item)}
            <strong>${esc(item.name)}</strong>
          </div>
        </td>
        <td>${esc(item.category)}</td>
        <td><strong>${inr(item.price)}</strong></td>
        <td>
          <span class="status-pill ${item.available ? 'status-in' : 'status-out'}">
            ${item.available ? 'Available' : 'Sold Out'}
          </span>
        </td>
        <td>
          <div class="inline-actions">
            <button type="button" class="btn btn-glass btn-sm" data-edit="${esc(item.id)}">Edit</button>
            <button type="button" class="btn btn-glass btn-sm" data-toggle="${esc(item.id)}">${item.available ? 'Mark Out' : 'Enable'}</button>
            <button type="button" class="btn-link-danger" data-del="${esc(item.id)}">Delete</button>
          </div>
        </td>
      </tr>`
      )
      .join('');

    bindImgFallbacks(tbody);

    tbody.querySelectorAll('[data-edit]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const item = menuItems.find((m) => m.id === btn.dataset.edit);
        if (!item) return;
        document.getElementById('editDishId').value = item.id;
        document.getElementById('dishName').value = item.name;
        document.getElementById('dishCategory').value = item.category;
        document.getElementById('dishPrice').value = item.price;
        document.getElementById('dishBadge').value = item.badge || '';
        document.getElementById('dishTime').value = item.time || '';
        document.getElementById('dishDesc').value = item.desc;
        if (item.image && item.image.startsWith('data:')) {
          uploadedDataUrl = item.image;
          document.getElementById('dishImage').value = '';
          document.getElementById('uploadPreviewImg').src = item.image;
          document.getElementById('uploadPreviewWrap').hidden = false;
        } else {
          uploadedDataUrl = '';
          document.getElementById('dishImage').value = item.image || '';
          document.getElementById('uploadPreviewWrap').hidden = true;
        }
        document.getElementById('dishAvailable').checked = item.available;
        document.getElementById('dishFormTitle').textContent = `Edit Dish: ${item.name}`;
        document.getElementById('saveDishBtn').textContent = 'Update Dish';
        document.getElementById('cancelEditBtn').hidden = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      })
    );

    tbody.querySelectorAll('[data-toggle]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const item = menuItems.find((m) => m.id === btn.dataset.toggle);
        if (!item) return;
        item.available = !item.available;
        saveState();
        renderAll();
      })
    );

    tbody.querySelectorAll('[data-del]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const item = menuItems.find((m) => m.id === btn.dataset.del);
        if (!item) return;
        if (!confirm(`Delete "${item.name}" from menu?`)) return;
        menuItems = menuItems.filter((m) => m.id !== btn.dataset.del);
        cart = cart.filter((c) => c.id !== btn.dataset.del);
        saveState();
        renderAll();
        toast('Dish deleted');
      })
    );
  }

  document.getElementById('resetMenuBtn').addEventListener('click', () => {
    if (!confirm('Restore all 14 default Pure South Indian dishes?')) return;
    menuItems = structuredClone(DEFAULT_MENU);
    saveState();
    renderAll();
    toast('Default menu restored');
  });

  // ================= ORDERS & SALES ANALYTICS =================
  function renderOrders() {
    const revenue = orders.reduce((s, o) => s + Number(o.total || 0), 0);
    const count = orders.length;
    const avg = count ? revenue / count : 0;

    const dishQtyMap = {};
    orders.forEach((o) =>
      o.items.forEach((i) => {
        dishQtyMap[i.name] = (dishQtyMap[i.name] || 0) + i.qty;
      })
    );
    const topEntry = Object.entries(dishQtyMap).sort((a, b) => b[1] - a[1])[0];

    document.getElementById('kpiRevenue').textContent = inr(revenue);
    document.getElementById('kpiBills').textContent = String(count);
    document.getElementById('kpiAvg').textContent = inr(Math.round(avg));
    document.getElementById('kpiTopDish').textContent = topEntry ? `${topEntry[0]} (${topEntry[1]})` : '—';

    const tbody = document.getElementById('ordersTableBody');
    if (!orders.length) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:26px;">No bills completed yet. Generate your first order in Quick Bill!</td></tr>`;
      return;
    }

    tbody.innerHTML = orders
      .map(
        (o) => `
      <tr>
        <td><strong>${esc(o.invoiceNo)}</strong></td>
        <td>${esc(new Date(o.timestamp).toLocaleString('en-IN'))}</td>
        <td>${esc(o.customer)}<br/><small style="color:var(--muted)">${esc(o.table)}</small></td>
        <td>${o.items.reduce((s, i) => s + i.qty, 0)} items</td>
        <td>${esc(o.payment)}</td>
        <td><strong>${inr(o.total)}</strong></td>
        <td>
          <div class="inline-actions">
            <button type="button" class="btn btn-glass btn-sm" data-reprint="${esc(o.invoiceNo)}">Receipt</button>
            <button type="button" class="btn-link-danger" data-del-order="${esc(o.invoiceNo)}">Delete</button>
          </div>
        </td>
      </tr>`
      )
      .join('');

    tbody.querySelectorAll('[data-reprint]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const order = orders.find((o) => o.invoiceNo === btn.dataset.reprint);
        if (order) showReceipt(order);
      })
    );

    tbody.querySelectorAll('[data-del-order]').forEach((btn) =>
      btn.addEventListener('click', () => {
        orders = orders.filter((o) => o.invoiceNo !== btn.dataset.delOrder);
        saveState();
        renderOrders();
        toast('Invoice removed');
      })
    );
  }

  document.getElementById('clearOrdersBtn').addEventListener('click', () => {
    if (!orders.length || !confirm('Clear all saved order history?')) return;
    orders = [];
    saveState();
    renderOrders();
    toast('Order history cleared');
  });

  document.getElementById('exportCsvBtn').addEventListener('click', () => {
    if (!orders.length) {
      toast('No orders to export yet');
      return;
    }
    const headers = ['Invoice', 'Date', 'Customer', 'Table', 'Payment', 'Items', 'Subtotal', 'Discount', 'GST', 'Total'];
    const rows = orders.map((o) => [
      o.invoiceNo,
      new Date(o.timestamp).toLocaleString('en-IN'),
      o.customer,
      o.table,
      o.payment,
      o.items.map((i) => `${i.name} x${i.qty}`).join(' | '),
      o.subtotal,
      o.discount,
      o.gst,
      o.total,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `the-4-pillars-sales-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Sales CSV downloaded');
  });

  // ================= THREE.JS 3D HERO ("THE 4 PILLARS") =================
  function initHero3D() {
    const wrap = document.getElementById('hero3dWrap');
    const canvas = document.getElementById('hero3dCanvas');
    const logoLayer = document.getElementById('hero3dLogoLayer');
    if (!wrap) return;

    // Smooth cursor-tracked 3D tilt + dynamic glare on the right-side logo showcase
    let targetRx = 0;
    let targetRy = 0;
    let curRx = 0;
    let curRy = 0;

    wrap.addEventListener('mousemove', (e) => {
      const rect = wrap.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      targetRx = (0.5 - ny) * 18;
      targetRy = (nx - 0.5) * 22;
      wrap.style.setProperty('--lx', `${(nx * 100).toFixed(1)}%`);
      wrap.style.setProperty('--ly', `${(ny * 100).toFixed(1)}%`);
    });

    wrap.addEventListener('mouseleave', () => {
      targetRx = 0;
      targetRy = 0;
    });

    // Lightweight ambient golden sparkle dust (works offline on file:// and GitHub Pages)
    let ctx = null;
    let w = 0;
    let h = 0;
    const sparks = [];

    if (canvas && canvas.getContext) {
      ctx = canvas.getContext('2d');
      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = wrap.clientWidth || 420;
        h = wrap.clientHeight || 340;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener('resize', resize);

      for (let i = 0; i < 42; i++) {
        sparks.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.7 + Math.random() * 1.9,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -0.12 - Math.random() * 0.28,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.28 + Math.random() * 0.55,
        });
      }
    }

    let t = 0;
    const animate = () => {
      t += 0.025;
      curRx += (targetRx - curRx) * 0.1;
      curRy += (targetRy - curRy) * 0.1;

      if (logoLayer) {
        logoLayer.style.transform = `perspective(1000px) rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg) translateZ(18px)`;
      }

      if (ctx) {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < sparks.length; i++) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          if (s.y < -8) {
            s.y = h + 6;
            s.x = Math.random() * w;
          }
          if (s.x < -8) s.x = w + 6;
          if (s.x > w + 8) s.x = -6;
          const twinkle = 0.55 + 0.45 * Math.sin(t + s.phase);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(237, 189, 90, ${(s.alpha * twinkle).toFixed(3)})`;
          ctx.fill();
        }
      }

      requestAnimationFrame(animate);
    };
    animate();
  }

  function renderAll() {
    renderMenu();
    renderPos();
    renderManage();
    renderOrders();
  }

  renderAll();
  initHero3D();
})();
