// Güngör Baba Çiçekçilik — Uygulama Mantığı
(() => {
  const STORAGE_KEYS = {
    CART: "gb_cart_v1",
    FAVS: "gb_favs_v1",
    PRODUCTS: "gb_products_v1",
    CONFIG: "gb_config_v1"
  };

  // State
  let shopConfig = loadJSON(STORAGE_KEYS.CONFIG, window.DEFAULT_SHOP_CONFIG);
  let products = loadJSON(STORAGE_KEYS.PRODUCTS, window.DEFAULT_PRODUCTS);
  let cart = loadJSON(STORAGE_KEYS.CART, []);
  let favorites = loadJSON(STORAGE_KEYS.FAVS, []);

  let filters = {
    category: "all",
    occasion: "all",
    search: "",
    sort: "featured"
  };

  let builderState = {
    flowerId: window.CUSTOM_BUILDER_OPTIONS.flowers[0].id,
    stems: 21,
    wrapId: window.CUSTOM_BUILDER_OPTIONS.wraps[0].id,
    greeneryId: window.CUSTOM_BUILDER_OPTIONS.greenery[0].id
  };

  let checkoutState = {
    zoneId: window.DELIVERY_ZONES[0].id,
    deliverySlot: "Hemen / 2 Saat İçinde",
    deliveryDate: new Date().toISOString().split("T")[0],
    recipientName: "",
    recipientPhone: "",
    address: "",
    senderName: "",
    paymentMethod: "Kapıda Kart / Nakit"
  };

  // Helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : structuredClone(fallback);
    } catch {
      return structuredClone(fallback);
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function formatTRY(amount) {
    return new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(Math.round(amount)) + " ₺";
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }

  function buildWhatsAppUrl(text) {
    const cleanPhone = String(shopConfig.whatsappNumber || "905415649897").replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  }

  // Apply Shop Config to DOM
  function applyShopConfig() {
    document.getElementById("navBrandName").textContent = shopConfig.brandName;
    document.getElementById("footerBrand").textContent = shopConfig.brandName;
    document.getElementById("infoAddress").textContent = shopConfig.address;
    document.getElementById("infoPhone").textContent = shopConfig.phoneDisplay;
    document.getElementById("infoHours").textContent = shopConfig.workingHours;

    const topPhone = document.getElementById("topPhoneLink");
    topPhone.textContent = `📞 ${shopConfig.phoneDisplay}`;
    topPhone.href = `tel:${shopConfig.phoneDisplay.replace(/\s+/g, "")}`;

    document.getElementById("mapsBtn").href = shopConfig.mapsUrl;
    const greeting = `Merhaba ${shopConfig.brandName}, taze çiçek siparişi hakkında bilgi almak istiyorum.`;
    const waHref = buildWhatsAppUrl(greeting);
    document.getElementById("directWaBtn").href = waHref;
    document.getElementById("floatWaBtn").href = waHref;
  }

  // Render Catalog
  function getFilteredProducts() {
    let list = products.filter((p) => {
      if (filters.category !== "all" && p.category !== filters.category) return false;
      if (filters.occasion !== "all" && !(p.occasions || []).includes(filters.occasion)) return false;
      if (filters.search.trim()) {
        const q = filters.search.toLowerCase();
        const hay = `${p.name} ${p.subtitle} ${p.categoryLabel} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filters.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (filters.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (filters.sort === "rating") list.sort((a, b) => b.rating - a.rating);

    return list;
  }

  function renderProducts() {
    const grid = document.getElementById("productGrid");
    const list = getFilteredProducts();

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <p style="font-size:1.1rem;margin-bottom:10px;">Aradığınız kriterlere uygun buket bulunamadı.</p>
          <button class="btn btn-outline" id="resetFilterBtn">Filtreleri Temizle</button>
        </div>
      `;
      document.getElementById("resetFilterBtn")?.addEventListener("click", () => {
        filters = { category: "all", occasion: "all", search: "", sort: "featured" };
        document.getElementById("searchInput").value = "";
        document.getElementById("sortSelect").value = "featured";
        syncFilterUI();
        renderProducts();
      });
      return;
    }

    grid.innerHTML = list.map((p) => {
      const isFav = favorites.includes(p.id);
      return `
        <article class="product-card">
          <div class="product-media" data-open-product="${p.id}">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            ${!p.inStock
              ? `<span class="product-badge sold-out">Tükendi</span>`
              : (p.badge ? `<span class="product-badge">${p.badge}</span>` : "")}
            <button class="fav-toggle ${isFav ? "active" : ""}" data-fav-id="${p.id}" aria-label="Favorilere Ekle">
              ${isFav ? "♥" : "♡"}
            </button>
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span>${p.categoryLabel}</span>
              <span class="product-rating">★ ${p.rating.toFixed(1)} (${p.reviews})</span>
            </div>
            <h3 class="product-title" data-open-product="${p.id}">${p.name}</h3>
            <p class="product-subtitle">${p.subtitle}</p>
            <div class="product-footer">
              <div class="price-wrap">
                ${p.oldPrice ? `<span class="price-old">${formatTRY(p.oldPrice)}</span>` : ""}
                <span class="price-now">${formatTRY(p.price)}</span>
              </div>
              <div class="card-actions">
                <button class="btn-card-ghost" data-open-product="${p.id}">İncele</button>
                <button class="btn-card" data-quick-add="${p.id}" ${!p.inStock ? "disabled" : ""}>
                  ${p.inStock ? "Sepete +" : "Stok Yok"}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function syncFilterUI() {
    document.querySelectorAll("#categoryPills .pill-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.cat === filters.category);
    });
    document.querySelectorAll("#occasionBar .chip-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.occ === filters.occasion);
    });
  }

  // Product Detail Modal
  function openProductModal(productId) {
    const p = products.find((item) => item.id === productId);
    if (!p) return;

    let selectedSizeIdx = 0;
    let selectedAddonIds = new Set();
    let cardNote = "";

    const container = document.getElementById("productModalContent");

    function calcPrice() {
      const base = p.price * p.sizes[selectedSizeIdx].multiplier;
      const addonsTotal = [...selectedAddonIds].reduce((sum, id) => {
        const addon = window.ADDONS.find((a) => a.id === id);
        return sum + (addon ? addon.price : 0);
      }, 0);
      return Math.round(base + addonsTotal);
    }

    function renderModal() {
      const currentTotal = calcPrice();
      container.innerHTML = `
        <div class="modal-product-media">
          <img src="${p.image}" alt="${p.name}" />
        </div>
        <div class="modal-product-info">
          <span class="section-eyebrow">${p.categoryLabel} • Aynı Gün Teslimat</span>
          <h3 id="modalTitle">${p.name}</h3>
          <p style="font-size:0.9rem;color:var(--muted);margin-bottom:10px;">${p.description}</p>
          <div class="spec-tags">
            ${(p.specs || []).map((s) => `<span class="spec-tag">✓ ${s}</span>`).join("")}
          </div>

          <div class="form-group">
            <label>Boyut / Dolgunluk Seçimi</label>
            <div class="size-options">
              ${p.sizes.map((sz, idx) => `
                <button type="button" class="size-btn ${idx === selectedSizeIdx ? "active" : ""}" data-size-idx="${idx}">
                  <strong>${sz.label}</strong>
                  <span>${formatTRY(p.price * sz.multiplier)}</span>
                </button>
              `).join("")}
            </div>
          </div>

          <div class="form-group">
            <label>Hediye Eklentileri (İsteğe Bağlı)</label>
            <div class="addon-list">
              ${window.ADDONS.map((a) => `
                <label class="addon-item">
                  <input type="checkbox" data-addon-id="${a.id}" ${selectedAddonIds.has(a.id) ? "checked" : ""} />
                  <span>${a.icon} ${a.name} <strong>(+${formatTRY(a.price)})</strong></span>
                </label>
              `).join("")}
            </div>
          </div>

          <div class="form-group">
            <label>Ücretsiz Hediye Kartı Notu</label>
            <div class="preset-row">
              ${window.CARD_PRESETS.map((pr, idx) => `
                <button type="button" class="preset-btn" data-preset-idx="${idx}">${pr.label}</button>
              `).join("")}
            </div>
            <textarea id="modalCardNote" rows="2" placeholder="Sevdiklerinize özel notunuzu yazın...">${cardNote}</textarea>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap;">
            <div>
              <small style="display:block;color:var(--muted);font-size:0.78rem;">Toplam Tutar</small>
              <strong style="font-family:var(--font-serif);font-size:2rem;color:var(--forest);line-height:1;">${formatTRY(currentTotal)}</strong>
            </div>
            <button type="button" class="btn btn-primary" id="modalAddCartBtn" ${!p.inStock ? "disabled" : ""}>
              ${p.inStock ? "Sepete Ekle +" : "Stokta Yok"}
            </button>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-size-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          cardNote = document.getElementById("modalCardNote")?.value || "";
          selectedSizeIdx = Number(btn.dataset.sizeIdx);
          renderModal();
        });
      });

      container.querySelectorAll("[data-addon-id]").forEach((chk) => {
        chk.addEventListener("change", () => {
          cardNote = document.getElementById("modalCardNote")?.value || "";
          if (chk.checked) selectedAddonIds.add(chk.dataset.addonId);
          else selectedAddonIds.delete(chk.dataset.addonId);
          renderModal();
        });
      });

      container.querySelectorAll("[data-preset-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const preset = window.CARD_PRESETS[Number(btn.dataset.presetIdx)];
          cardNote = preset.text;
          const ta = document.getElementById("modalCardNote");
          if (ta) ta.value = cardNote;
        });
      });

      document.getElementById("modalAddCartBtn")?.addEventListener("click", () => {
        const finalNote = document.getElementById("modalCardNote")?.value.trim() || "";
        const sizeObj = p.sizes[selectedSizeIdx];
        const addons = [...selectedAddonIds].map((id) => window.ADDONS.find((a) => a.id === id)).filter(Boolean);
        addToCart({
          uid: `${p.id}|${sizeObj.id}|${[...selectedAddonIds].sort().join(",")}|${finalNote}`,
          productId: p.id,
          name: p.name,
          image: p.image,
          variant: sizeObj.label,
          addons: addons.map((a) => a.name),
          cardNote: finalNote,
          unitPrice: calcPrice(),
          qty: 1
        });
        closeAllModals();
        openDrawer("cartDrawer");
      });
    }

    renderModal();
    openModal("productModal");
  }

  // Custom Bouquet Builder
  function renderBuilder() {
    const opts = window.CUSTOM_BUILDER_OPTIONS;

    document.getElementById("builderFlowers").innerHTML = opts.flowers.map((f) => `
      <button type="button" class="option-tile ${builderState.flowerId === f.id ? "active" : ""}" data-b-flower="${f.id}">
        <strong><span class="color-dot" style="background:${f.color};"></span> ${f.name}</strong>
        <small>${f.desc} • ${formatTRY(f.unitPrice)}/dal</small>
      </button>
    `).join("");

    document.getElementById("builderWraps").innerHTML = opts.wraps.map((w) => `
      <button type="button" class="option-tile ${builderState.wrapId === w.id ? "active" : ""}" data-b-wrap="${w.id}">
        <strong>${w.name}</strong>
        <small>${w.note}</small>
      </button>
    `).join("");

    document.getElementById("builderGreenery").innerHTML = opts.greenery.map((g) => `
      <button type="button" class="option-tile ${builderState.greeneryId === g.id ? "active" : ""}" data-b-green="${g.id}">
        <strong>${g.name}</strong>
        <small>${g.price === 0 ? "Dahil" : `+${formatTRY(g.price)}`}</small>
      </button>
    `).join("");

    updateBuilderSummary();
  }

  function updateBuilderSummary() {
    const opts = window.CUSTOM_BUILDER_OPTIONS;
    const flower = opts.flowers.find((f) => f.id === builderState.flowerId);
    const wrap = opts.wraps.find((w) => w.id === builderState.wrapId);
    const green = opts.greenery.find((g) => g.id === builderState.greeneryId);

    // 25+ dalda %10 hacim avantajı
    const rawStemCost = flower.unitPrice * builderState.stems;
    const stemCost = builderState.stems >= 25 ? rawStemCost * 0.92 : rawStemCost;
    const total = Math.round(stemCost + wrap.price + green.price);

    document.getElementById("builderFlowerUnit").textContent = `${formatTRY(flower.unitPrice)} / dal`;
    document.getElementById("builderStemLabel").textContent = `${builderState.stems} Dal`;
    document.getElementById("sumFlower").textContent = flower.name;
    document.getElementById("sumStems").textContent = `${builderState.stems} Dal${builderState.stems >= 25 ? " (%8 Avantajlı)" : ""}`;
    document.getElementById("sumWrap").textContent = wrap.name;
    document.getElementById("sumGreenery").textContent = green.name;
    document.getElementById("sumPrice").textContent = formatTRY(total);

    return { flower, wrap, green, total };
  }

  // Cart & Favorites
  function addToCart(item) {
    const existing = cart.find((c) => c.uid === item.uid);
    if (existing) existing.qty += item.qty;
    else cart.push(item);

    saveJSON(STORAGE_KEYS.CART, cart);
    updateCounters();
    renderCart();
    showToast(`✓ "${item.name}" sepete eklendi`);
  }

  function toggleFavorite(productId) {
    if (favorites.includes(productId)) {
      favorites = favorites.filter((id) => id !== productId);
      showToast("Favorilerden çıkarıldı");
    } else {
      favorites.push(productId);
      showToast("♥ Favorilere eklendi");
    }
    saveJSON(STORAGE_KEYS.FAVS, favorites);
    updateCounters();
    renderProducts();
    renderFavorites();
  }

  function updateCounters() {
    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById("cartCount").textContent = totalItems;
    document.getElementById("drawerCartCount").textContent = totalItems;

    const favBadge = document.getElementById("favCount");
    favBadge.textContent = favorites.length;
    favBadge.style.display = favorites.length > 0 ? "grid" : "none";
  }

  function calculateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const zone = window.DELIVERY_ZONES.find((z) => z.id === checkoutState.zoneId) || window.DELIVERY_ZONES[0];
    const freeThreshold = shopConfig.freeDeliveryThreshold || 2500;
    const deliveryFee = subtotal === 0 || subtotal >= freeThreshold ? 0 : zone.fee;
    return { subtotal, deliveryFee, total: subtotal + deliveryFee, zone, freeThreshold };
  }

  function renderCart() {
    const body = document.getElementById("cartBody");
    const footer = document.getElementById("cartFooter");

    if (!cart.length) {
      body.innerHTML = `
        <div class="empty-state">
          <div style="font-size:2.4rem;margin-bottom:10px;">💐</div>
          <p style="font-weight:600;color:var(--forest);margin-bottom:6px;">Sepetiniz şu an boş</p>
          <p style="font-size:0.86rem;margin-bottom:18px;">Antalya içi aynı gün teslim taze buketlerimize göz atın.</p>
          <button class="btn btn-primary" data-close-drawer>Koleksiyona Dön</button>
        </div>
      `;
      footer.innerHTML = "";
      return;
    }

    const { subtotal, deliveryFee, total, zone, freeThreshold } = calculateCartTotals();
    const remainingForFree = Math.max(0, freeThreshold - subtotal);

    body.innerHTML = `
      ${remainingForFree > 0 && zone.fee > 0
        ? `<div style="background:rgba(182,143,86,0.14);border:1px solid rgba(182,143,86,0.35);padding:10px 14px;border-radius:10px;font-size:0.8rem;margin-bottom:14px;color:var(--forest);">
             ✨ Sepetinize <strong>${formatTRY(remainingForFree)}</strong> daha eklerseniz tüm Antalya'ya kurye <strong>ÜCRETSİZ</strong>!
           </div>`
        : `<div style="background:rgba(30,142,73,0.12);border:1px solid rgba(30,142,73,0.28);padding:10px 14px;border-radius:10px;font-size:0.8rem;margin-bottom:14px;color:#145A2E;">
             🛵 Seçili bölge (${zone.name}) için teslimat <strong>ÜCRETSİZ</strong>!
           </div>`
      }

      ${cart.map((item, idx) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div>
            <h4>${item.name}</h4>
            <div class="cart-item-meta">
              ${item.variant}
              ${item.addons?.length ? `<br/>+ ${item.addons.join(", ")}` : ""}
              ${item.cardNote ? `<br/>💌 "${item.cardNote}"` : ""}
            </div>
            <div class="cart-item-row">
              <div class="qty-box">
                <button type="button" data-qty-delta="-1" data-cart-idx="${idx}">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-delta="1" data-cart-idx="${idx}">+</button>
              </div>
              <strong style="color:var(--forest);">${formatTRY(item.unitPrice * item.qty)}</strong>
              <button type="button" class="remove-link" data-remove-idx="${idx}">Sil</button>
            </div>
          </div>
        </div>
      `).join("")}

      <div class="checkout-box">
        <h4>Teslimat &amp; Sipariş Bilgileri</h4>
        <div class="form-group">
          <label for="chkZone">Antalya Teslimat Bölgesi</label>
          <select id="chkZone">
            ${window.DELIVERY_ZONES.map((z) => `
              <option value="${z.id}" ${z.id === checkoutState.zoneId ? "selected" : ""}>
                ${z.name} — ${z.fee === 0 ? "Ücretsiz" : formatTRY(z.fee)} (${z.eta})
              </option>
            `).join("")}
          </select>
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="chkDate">Teslimat Tarihi</label>
            <input type="date" id="chkDate" value="${checkoutState.deliveryDate}" />
          </div>
          <div class="form-group">
            <label for="chkSlot">Saat Aralığı</label>
            <select id="chkSlot">
              ${["Hemen / 2 Saat İçinde", "12:00 – 15:00", "15:00 – 18:00", "18:00 – 21:00", "21:00 – 23:30 (Gece)"].map((s) => `
                <option ${s === checkoutState.deliverySlot ? "selected" : ""}>${s}</option>
              `).join("")}
            </select>
          </div>
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="chkRecipient">Alıcı Adı Soyadı *</label>
            <input type="text" id="chkRecipient" value="${checkoutState.recipientName}" placeholder="Çiçeği teslim alacak kişi" />
          </div>
          <div class="form-group">
            <label for="chkPhone">Alıcı Telefonu *</label>
            <input type="tel" id="chkPhone" value="${checkoutState.recipientPhone}" placeholder="05XX XXX XX XX" />
          </div>
        </div>

        <div class="form-group">
          <label for="chkAddress">Açık Teslimat Adresi *</label>
          <textarea id="chkAddress" rows="2" placeholder="Mahalle, sokak, bina/daire no, varsa tarif...">${checkoutState.address}</textarea>
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="chkSender">Gönderen Adı</label>
            <input type="text" id="chkSender" value="${checkoutState.senderName}" placeholder="Kartta görünecek isim" />
          </div>
          <div class="form-group">
            <label for="chkPayment">Ödeme Tercihi</label>
            <select id="chkPayment">
              ${["Kapıda Kart / Nakit", "Havale / EFT (IBAN)", "WhatsApp Online Ödeme Linki"].map((pm) => `
                <option ${pm === checkoutState.paymentMethod ? "selected" : ""}>${pm}</option>
              `).join("")}
            </select>
          </div>
        </div>
      </div>
    `;

    footer.innerHTML = `
      <div class="totals-list">
        <div class="totals-row"><span>Ürünler Ara Toplam</span><span>${formatTRY(subtotal)}</span></div>
        <div class="totals-row"><span>Kurye (${zone.name.split(" ")[0]})</span><span>${deliveryFee === 0 ? "Ücretsiz" : formatTRY(deliveryFee)}</span></div>
        <div class="totals-row grand"><span>Genel Toplam</span><span>${formatTRY(total)}</span></div>
      </div>
      <button type="button" class="btn btn-whatsapp" id="completeOrderBtn" style="width:100%;">
        💬 WhatsApp ile Siparişi Tamamla
      </button>
    `;

    // Bind checkout field changes
    const bindField = (id, key, rerender = false) => {
      document.getElementById(id)?.addEventListener("input", (e) => {
        checkoutState[key] = e.target.value;
        if (rerender) renderCart();
      });
      document.getElementById(id)?.addEventListener("change", (e) => {
        checkoutState[key] = e.target.value;
        if (rerender) renderCart();
      });
    };

    bindField("chkZone", "zoneId", true);
    bindField("chkDate", "deliveryDate");
    bindField("chkSlot", "deliverySlot");
    bindField("chkRecipient", "recipientName");
    bindField("chkPhone", "recipientPhone");
    bindField("chkAddress", "address");
    bindField("chkSender", "senderName");
    bindField("chkPayment", "paymentMethod");

    document.getElementById("completeOrderBtn")?.addEventListener("click", handleCompleteOrder);
  }

  function handleCompleteOrder() {
    if (!checkoutState.recipientName.trim() || !checkoutState.recipientPhone.trim() || !checkoutState.address.trim()) {
      showToast("⚠️ Lütfen alıcı adı, telefon ve teslimat adresini doldurun.");
      document.getElementById("chkRecipient")?.focus();
      return;
    }

    const { subtotal, deliveryFee, total, zone } = calculateCartTotals();
    const orderNo = "GB-" + Math.floor(10000 + Math.random() * 90000);

    const itemLines = cart.map((item, i) => {
      let line = `${i + 1}) ${item.name} (${item.variant}) × ${item.qty} — ${formatTRY(item.unitPrice * item.qty)}`;
      if (item.addons?.length) line += `\n   • Ekstralar: ${item.addons.join(", ")}`;
      if (item.cardNote) line += `\n   • Kart Notu: "${item.cardNote}"`;
      return line;
    }).join("\n");

    const message = [
      `🌸 *YENİ SİPARİŞ — ${shopConfig.brandName.toLocaleUpperCase("tr-TR")}*`,
      `Sipariş No: *${orderNo}*`,
      ``,
      `*SİPARİŞ İÇERİĞİ:*`,
      itemLines,
      ``,
      `*TESLİMAT BİLGİLERİ:*`,
      `• Bölge: ${zone.name}`,
      `• Tarih / Saat: ${checkoutState.deliveryDate} | ${checkoutState.deliverySlot}`,
      `• Alıcı: ${checkoutState.recipientName} (${checkoutState.recipientPhone})`,
      `• Adres: ${checkoutState.address}`,
      `• Gönderen: ${checkoutState.senderName || "Belirtilmedi"}`,
      `• Ödeme: ${checkoutState.paymentMethod}`,
      ``,
      `Ara Toplam: ${formatTRY(subtotal)}`,
      `Teslimat: ${deliveryFee === 0 ? "Ücretsiz" : formatTRY(deliveryFee)}`,
      `*GENEL TOPLAM: ${formatTRY(total)}*`,
      ``,
      `_(Hazırlık tamamlanınca teslimat öncesi fotoğraf onayı rica ederim.)_`
    ].join("\n");

    document.getElementById("receiptText").textContent = message;
    document.getElementById("receiptWaLink").href = buildWhatsAppUrl(message);

    closeAllDrawers();
    openModal("receiptModal");
  }

  function renderFavorites() {
    const body = document.getElementById("favBody");
    const favProducts = products.filter((p) => favorites.includes(p.id));

    if (!favProducts.length) {
      body.innerHTML = `
        <div class="empty-state">
          <div style="font-size:2.2rem;margin-bottom:8px;">♡</div>
          <p>Henüz favori buket eklemediniz.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = favProducts.map((p) => `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <h4>${p.name}</h4>
          <div class="cart-item-meta">${p.subtitle}</div>
          <div class="cart-item-row">
            <strong style="color:var(--forest);">${formatTRY(p.price)}</strong>
            <div style="display:flex;gap:6px;">
              <button class="btn-card" data-fav-add="${p.id}">Sepete +</button>
              <button class="remove-link" data-fav-id="${p.id}">Kaldır</button>
            </div>
          </div>
        </div>
      </div>
    `).join("");
  }

  // Admin Demo Panel
  function openAdminPanel() {
    document.getElementById("cfgPhone").value = shopConfig.whatsappNumber;
    document.getElementById("cfgPhoneDisplay").value = shopConfig.phoneDisplay;
    document.getElementById("cfgAddress").value = shopConfig.address;

    document.getElementById("adminProductRows").innerHTML = products.map((p) => `
      <tr>
        <td><strong>${p.name}</strong></td>
        <td><input type="number" step="50" min="100" value="${p.price}" data-admin-price="${p.id}" /></td>
        <td>
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" ${p.inStock ? "checked" : ""} data-admin-stock="${p.id}" />
            <span>Aktif</span>
          </label>
        </td>
      </tr>
    `).join("");

    openModal("adminModal");
  }

  function saveAdminChanges() {
    shopConfig.whatsappNumber = document.getElementById("cfgPhone").value.trim() || window.DEFAULT_SHOP_CONFIG.whatsappNumber;
    shopConfig.phoneDisplay = document.getElementById("cfgPhoneDisplay").value.trim() || window.DEFAULT_SHOP_CONFIG.phoneDisplay;
    shopConfig.address = document.getElementById("cfgAddress").value.trim() || window.DEFAULT_SHOP_CONFIG.address;

    products = products.map((p) => {
      const priceInput = document.querySelector(`[data-admin-price="${p.id}"]`);
      const stockInput = document.querySelector(`[data-admin-stock="${p.id}"]`);
      return {
        ...p,
        price: priceInput ? Math.max(100, Number(priceInput.value) || p.price) : p.price,
        inStock: stockInput ? stockInput.checked : p.inStock
      };
    });

    saveJSON(STORAGE_KEYS.CONFIG, shopConfig);
    saveJSON(STORAGE_KEYS.PRODUCTS, products);
    applyShopConfig();
    renderProducts();
    renderFavorites();
    closeAllModals();
    showToast("✓ Dükkan ayarları ve fiyatlar güncellendi!");
  }

  // Drawers & Modals Controls
  const overlay = document.getElementById("overlay");

  function openDrawer(id) {
    closeAllDrawers();
    closeAllModals();
    document.getElementById(id).classList.add("open");
    overlay.classList.add("open");
    if (id === "cartDrawer") renderCart();
    if (id === "favDrawer") renderFavorites();
  }

  function closeAllDrawers() {
    document.querySelectorAll(".drawer.open").forEach((d) => d.classList.remove("open"));
    if (!document.querySelector(".modal.open")) overlay.classList.remove("open");
  }

  function openModal(id) {
    closeAllModals();
    document.getElementById(id).classList.add("open");
    overlay.classList.add("open");
  }

  function closeAllModals() {
    document.querySelectorAll(".modal.open").forEach((m) => m.classList.remove("open"));
    if (!document.querySelector(".drawer.open")) overlay.classList.remove("open");
  }

  // Event Listeners
  function bindEvents() {
    window.addEventListener("scroll", () => {
      document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 24);
    });

    document.getElementById("openCartBtn").addEventListener("click", () => openDrawer("cartDrawer"));
    document.getElementById("openFavBtn").addEventListener("click", () => openDrawer("favDrawer"));
    document.getElementById("openAdminBtn").addEventListener("click", openAdminPanel);

    overlay.addEventListener("click", () => {
      closeAllDrawers();
      closeAllModals();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllDrawers();
        closeAllModals();
      }
    });

    document.addEventListener("click", (e) => {
      const target = e.target;

      if (target.closest("[data-close-drawer]")) {
        closeAllDrawers();
        return;
      }
      if (target.closest("[data-close-modal]")) {
        closeAllModals();
        return;
      }

      const favBtn = target.closest("[data-fav-id]");
      if (favBtn) {
        e.stopPropagation();
        toggleFavorite(favBtn.dataset.favId);
        return;
      }

      const quickAdd = target.closest("[data-quick-add]");
      if (quickAdd) {
        const p = products.find((item) => item.id === quickAdd.dataset.quickAdd);
        if (p && p.inStock) {
          addToCart({
            uid: `${p.id}|std||`,
            productId: p.id,
            name: p.name,
            image: p.image,
            variant: p.sizes[0].label,
            addons: [],
            cardNote: "",
            unitPrice: p.price,
            qty: 1
          });
        }
        return;
      }

      const favAdd = target.closest("[data-fav-add]");
      if (favAdd) {
        const p = products.find((item) => item.id === favAdd.dataset.favAdd);
        if (p && p.inStock) {
          addToCart({
            uid: `${p.id}|std||`,
            productId: p.id,
            name: p.name,
            image: p.image,
            variant: p.sizes[0].label,
            addons: [],
            cardNote: "",
            unitPrice: p.price,
            qty: 1
          });
          openDrawer("cartDrawer");
        }
        return;
      }

      const openProd = target.closest("[data-open-product]");
      if (openProd) {
        openProductModal(openProd.dataset.openProduct);
        return;
      }

      const qtyBtn = target.closest("[data-qty-delta]");
      if (qtyBtn) {
        const idx = Number(qtyBtn.dataset.cartIdx);
        const delta = Number(qtyBtn.dataset.qtyDelta);
        if (cart[idx]) {
          cart[idx].qty += delta;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
          saveJSON(STORAGE_KEYS.CART, cart);
          updateCounters();
          renderCart();
        }
        return;
      }

      const remBtn = target.closest("[data-remove-idx]");
      if (remBtn) {
        cart.splice(Number(remBtn.dataset.removeIdx), 1);
        saveJSON(STORAGE_KEYS.CART, cart);
        updateCounters();
        renderCart();
        return;
      }

      const bFlower = target.closest("[data-b-flower]");
      if (bFlower) {
        builderState.flowerId = bFlower.dataset.bFlower;
        renderBuilder();
        return;
      }
      const bWrap = target.closest("[data-b-wrap]");
      if (bWrap) {
        builderState.wrapId = bWrap.dataset.bWrap;
        renderBuilder();
        return;
      }
      const bGreen = target.closest("[data-b-green]");
      if (bGreen) {
        builderState.greeneryId = bGreen.dataset.bGreen;
        renderBuilder();
        return;
      }

      const quickCat = target.closest("[data-quick-cat]");
      if (quickCat) {
        filters.category = quickCat.dataset.quickCat;
        syncFilterUI();
        renderProducts();
      }
    });

    // Category & Occasion Filters
    document.getElementById("categoryPills").addEventListener("click", (e) => {
      const btn = e.target.closest(".pill-btn");
      if (!btn) return;
      filters.category = btn.dataset.cat;
      syncFilterUI();
      renderProducts();
    });

    document.getElementById("occasionBar").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip-btn");
      if (!btn) return;
      filters.occasion = btn.dataset.occ;
      syncFilterUI();
      renderProducts();
    });

    document.getElementById("searchInput").addEventListener("input", (e) => {
      filters.search = e.target.value;
      renderProducts();
    });

    document.getElementById("sortSelect").addEventListener("change", (e) => {
      filters.sort = e.target.value;
      renderProducts();
    });

    // Builder Slider & Add
    document.getElementById("stemSlider").addEventListener("input", (e) => {
      builderState.stems = Number(e.target.value);
      updateBuilderSummary();
    });

    document.getElementById("addCustomToCartBtn").addEventListener("click", () => {
      const { flower, wrap, green, total } = updateBuilderSummary();
      addToCart({
        uid: `custom|${flower.id}|${builderState.stems}|${wrap.id}|${green.id}`,
        productId: "custom-bouquet",
        name: `Özel Tasarım: ${builderState.stems}'li ${flower.name}`,
        image: "assets/images/hero-bouquet.jpg",
        variant: `${wrap.name} • ${green.name}`,
        addons: [],
        cardNote: "",
        unitPrice: total,
        qty: 1
      });
      openDrawer("cartDrawer");
    });

    // Quote Form
    document.getElementById("quoteForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("qName").value.trim();
      const phone = document.getElementById("qPhone").value.trim();
      const type = document.getElementById("qType").value;
      const date = document.getElementById("qDate").value || "Belirtilmedi";
      const note = document.getElementById("qNote").value.trim() || "Genel bilgi ve fiyat teklifi";

      const msg = [
        `💐 *ÖZEL GÜN / KURUMSAL TEKLİF TALEBİ*`,
        `• Ad Soyad: ${name}`,
        `• Telefon: ${phone}`,
        `• Hizmet: ${type}`,
        `• Tarih: ${date}`,
        `• Not: ${note}`
      ].join("\n");

      document.getElementById("receiptText").textContent = msg;
      document.getElementById("receiptWaLink").href = buildWhatsAppUrl(msg);
      openModal("receiptModal");
      e.target.reset();
    });

    // Copy Receipt
    document.getElementById("copyReceiptBtn").addEventListener("click", async () => {
      const text = document.getElementById("receiptText").textContent;
      try {
        await navigator.clipboard.writeText(text);
        showToast("📋 Sipariş özeti panoya kopyalandı!");
      } catch {
        showToast("Metni seçerek kopyalayabilirsiniz.");
      }
    });

    // Admin Save / Reset
    document.getElementById("saveAdminBtn").addEventListener("click", saveAdminChanges);
    document.getElementById("resetAdminBtn").addEventListener("click", () => {
      shopConfig = structuredClone(window.DEFAULT_SHOP_CONFIG);
      products = structuredClone(window.DEFAULT_PRODUCTS);
      localStorage.removeItem(STORAGE_KEYS.CONFIG);
      localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
      applyShopConfig();
      renderProducts();
      renderFavorites();
      openAdminPanel();
      showToast("Varsayılan fiyat ve ayarlara dönüldü.");
    });
  }

  // Init
  applyShopConfig();
  renderProducts();
  renderBuilder();
  updateCounters();
  bindEvents();
})();
