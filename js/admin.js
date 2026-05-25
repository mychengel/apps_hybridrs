// ===== Segment Config =====
const SEGMENT_CONFIG = {
  "Loyal Customer": {
    color: "var(--loyal-main)",
    glow: "var(--loyal-glow)",
    bg: "var(--loyal-bg)",
    icon: "👑",
    desc: "Pelanggan setia yang rutin berbelanja dan memiliki nilai transaksi tinggi. Mereka adalah aset terbesar bisnis Anda.",
    actions: [
      { icon: "🎁", title: "Program Loyalty & Reward", desc: "Tawarkan poin reward atau membership card eksklusif untuk setiap transaksi. Buat mereka merasa diapresiasi.", priority: "high" },
      { icon: "⭐", title: "Akses Produk Eksklusif", desc: "Undang mereka mencoba menu baru atau limited edition sebelum publik. VIP early access meningkatkan rasa bangga.", priority: "high" },
      { icon: "💬", title: "Personal Engagement", desc: "Sapa dengan nama, ingat pesanan favorit mereka. Bangun hubungan emosional bukan sekadar transaksi.", priority: "med" },
      { icon: "📦", title: "Upsell Menu Premium", desc: "Rekomendasikan Menu Gedhe atau paket bundle. Pelanggan loyal lebih terbuka terhadap penawaran premium.", priority: "med" },
      { icon: "🎉", title: "Event & Gathering Khusus", desc: "Adakan event eksklusif untuk pelanggan loyal: coffee tasting, meet & greet, atau member-only promo.", priority: "low" },
    ],
  },
  "New Customer": {
    color: "var(--new-main)",
    glow: "var(--new-glow)",
    bg: "var(--new-bg)",
    icon: "🌱",
    desc: "Pelanggan baru yang baru pertama kali datang. Kesan pertama sangat menentukan apakah mereka akan kembali.",
    actions: [
      { icon: "🤝", title: "Sambut dengan Hangat", desc: "Beri sapaan personal dan penjelasan singkat tentang keunikan kafe. First impression yang baik mendorong kunjungan ulang.", priority: "high" },
      { icon: "🎟️", title: "Welcome Discount", desc: "Berikan diskon atau free item untuk pembelian pertama. Senangkan mereka sejak awal agar mau kembali lagi.", priority: "high" },
      { icon: "🗺️", title: "Pandu Melalui Menu", desc: "Rekomendasikan menu best-seller dan signature drink. Bantu mereka menemukan produk favorit sejak kunjungan pertama.", priority: "med" },
      { icon: "📲", title: "Dorong Follow Sosmed", desc: "Ajak follow media sosial kafe untuk mendapatkan promo terbaru. Bangun hubungan digital sejak dini.", priority: "med" },
      { icon: "🔄", title: "Strategi Kunjungan Kedua", desc: "Berikan voucher untuk kunjungan berikutnya. Target: ubah first-time buyer menjadi regular customer.", priority: "low" },
    ],
  },
  "At Risk Customer": {
    color: "var(--risk-main)",
    glow: "var(--risk-glow)",
    bg: "var(--risk-bg)",
    icon: "⚠️",
    desc: "Pelanggan yang sebelumnya aktif namun frekuensi kunjungannya mulai berkurang. Segera lakukan retensi sebelum terlambat.",
    actions: [
      { icon: "🚨", title: "Aksi Retensi Segera", desc: "Jangan biarkan mereka pergi! Hubungi dengan pesan personal dan tanyakan pengalaman terakhir mereka di kafe.", priority: "high" },
      { icon: "💰", title: "Promo Come Back", desc: "Tawarkan diskon spesial atau buy 1 get 1 untuk mendorong mereka kembali. Urgency ('berlaku 3 hari') meningkatkan konversi.", priority: "high" },
      { icon: "📋", title: "Minta Feedback", desc: "Tanyakan apa yang kurang memuaskan. Feedback jujur adalah data berharga untuk perbaikan layanan.", priority: "med" },
      { icon: "✨", title: "Perkenalkan Menu Baru", desc: "Kabarkan tentang menu atau promo terbaru. Kadang mereka hanya butuh alasan baru untuk kembali.", priority: "med" },
      { icon: "🎯", title: "Targeted Personalization", desc: "Kirim rekomendasi berdasarkan riwayat pesanan. 'Kami ingat kamu suka Friendly Coffee!' - personalisasi meningkatkan response rate.", priority: "low" },
    ],
  },
  "Lost Customer": {
    color: "var(--lost-main)",
    glow: "var(--lost-glow)",
    bg: "var(--lost-bg)",
    icon: "💔",
    desc: "Pelanggan yang sudah lama tidak kembali. Ini adalah kesempatan untuk membuktikan bahwa kafe Anda telah berubah menjadi lebih baik.",
    actions: [
      { icon: "🔥", title: "Kampanye Re-Engagement", desc: "Luncurkan kampanye agresif: diskon besar, free item, atau bundle eksklusif. Buat penawaran yang sulit diabaikan.", priority: "high" },
      { icon: "💌", title: "Pesan Personal & Jujur", desc: "Kirim pesan yang mengakui mereka sudah lama tidak hadir dan tunjukkan bahwa Anda peduli. Kejujuran membangun kembali kepercayaan.", priority: "high" },
      { icon: "🆕", title: "Highlight Perubahan Baru", desc: "Tunjukkan apa yang sudah berubah: menu baru, suasana baru, layanan baru. Berikan alasan konkret untuk kembali.", priority: "med" },
      { icon: "📊", title: "Riset Penyebab Kepergian", desc: "Lakukan survei singkat untuk memahami mengapa mereka berhenti. Data ini sangat berharga untuk mencegah pelanggan lain pergi.", priority: "med" },
      { icon: "🌟", title: "Program Win-Back", desc: "Tawarkan reaktivasi akun dengan benefit spesial. 'Kami ingin kamu kembali' — buat mereka merasa dibutuhkan.", priority: "low" },
    ],
  },
};

const PRIORITY_LABEL = { high: "Prioritas", med: "Penting", low: "Opsional" };

// ===== Activity Log =====
let activityLog = JSON.parse(localStorage.getItem("kafe_admin_log") || "[]");
let statsCount = JSON.parse(localStorage.getItem("kafe_admin_stats") || '{"Loyal Customer":0,"New Customer":0,"At Risk Customer":0,"Lost Customer":0}');

// ===== Init =====
document.addEventListener("DOMContentLoaded", () => {
  const last = localStorage.getItem("kafe_admin_session");
  if (last) {
    try { renderDashboard(JSON.parse(last)); } catch (_) { renderWaiting(); }
  } else {
    renderWaiting();
  }
  renderActivityFeed();
  renderStats();

  // Listen for BroadcastChannel (same browser, different tab)
  // try {
  //   const bc = new BroadcastChannel("kafe_admin");
  //   bc.onmessage = (e) => handleIncoming(e.data);
  // } catch (_) {}

  // Fallback: localStorage storage event (cross-tab)
  // window.addEventListener("storage", (e) => {
  //   if (e.key === "kafe_admin_session" && e.newValue) {
  //     try { handleIncoming(JSON.parse(e.newValue)); } catch (_) {}
  //   }
  // });

  let isBroadcastSupported = false;
  try {
    const bc = new BroadcastChannel("kafe_admin");
    bc.onmessage = (e) => handleIncoming(e.data);
    isBroadcastSupported = true;   // ← BC aktif, nonaktifkan storage fallback
  } catch (_) {}
  
  window.addEventListener("storage", (e) => {
    if (isBroadcastSupported) return; // ← skip jika BC sudah handle
    if (e.key === "kafe_admin_session" && e.newValue) {
      try { handleIncoming(JSON.parse(e.newValue)); } catch (_) {}
    }
  });

  
});

function handleIncoming(data) {
  // Log activity
  activityLog.unshift({
    segment: data.segment,
    total: data.total,
    itemsCount: data.cart ? data.cart.length : 0,
    timestamp: data.timestamp || new Date().toISOString(),
  });
  if (activityLog.length > 20) activityLog.pop();
  localStorage.setItem("kafe_admin_log", JSON.stringify(activityLog));

  // Update stats
  if (data.segment && statsCount.hasOwnProperty(data.segment)) {
    statsCount[data.segment]++;
    localStorage.setItem("kafe_admin_stats", JSON.stringify(statsCount));
  }

  renderDashboard(data);
  renderActivityFeed();
  renderStats();
}

// ===== Render Waiting =====
function renderWaiting() {
  document.getElementById("mainContent").innerHTML = `
    <div class="waiting-panel">
      <div class="waiting-icon">🎯</div>
      <div class="waiting-title">Menunggu Pelanggan...</div>
      <div class="waiting-sub">
        Dashboard akan otomatis memperbarui saat ada pelanggan yang masuk ke halaman <strong>Konfirmasi Pembelian</strong>.
      </div>
      <div class="waiting-bar"><div class="waiting-bar-fill"></div></div>
    </div>`;
}

// ===== Render Dashboard =====
function renderDashboard(data) {
  const segment = data.segment || "New Customer";
  const cfg = SEGMENT_CONFIG[segment] || SEGMENT_CONFIG["New Customer"];
  const timeAgo = formatTimeAgo(data.timestamp);

  document.getElementById("mainContent").innerHTML = `
    <div class="stats-row" id="statsRow"></div>
    <div class="left-col">
      ${renderSegmentCard(segment, cfg, data, timeAgo)}
      ${renderWeightsCard(data.weights, cfg)}
      ${renderBizReco(segment, cfg)}
    </div>
    <div class="right-col">
      ${renderCartSummary(data)}
      ${renderActivityCard()}
    </div>
  `;

  renderStats();
  renderActivityFeed();
}

function renderSegmentCard(segment, cfg, data, timeAgo) {
  return `
    <div class="segment-reveal-card" style="color:${cfg.color};background:linear-gradient(135deg,${cfg.bg},var(--bg-card))">
      <div class="segment-glow" style="background:${cfg.color}"></div>
      <div class="segment-eyebrow">
        Segmen Pelanggan Aktif
        <span class="segment-new-badge">● LIVE</span>
      </div>
      <div class="segment-name" style="color:${cfg.color}">${cfg.icon} ${segment}</div>
      <div class="segment-desc">${cfg.desc}</div>
      <div class="segment-meta-row">
        ${data.cluster_id !== undefined ? `
        <div class="meta-chip">
          <span class="meta-chip-icon">🔢</span>
          <div>
            <div class="meta-chip-label">Cluster ID</div>
            <div class="meta-chip-value">#${data.cluster_id}</div>
          </div>
        </div>` : ""}
        <div class="meta-chip">
          <span class="meta-chip-icon">🛒</span>
          <div>
            <div class="meta-chip-label">Item di Keranjang</div>
            <div class="meta-chip-value">${data.cart ? data.cart.length : "-"} produk</div>
          </div>
        </div>
        <div class="meta-chip">
          <span class="meta-chip-icon">💰</span>
          <div>
            <div class="meta-chip-label">Total Belanja</div>
            <div class="meta-chip-value">${data.total ? formatPrice(data.total) : "-"}</div>
          </div>
        </div>
        <div class="meta-chip">
          <span class="meta-chip-icon">🕐</span>
          <div>
            <div class="meta-chip-label">Waktu</div>
            <div class="meta-chip-value">${timeAgo}</div>
          </div>
        </div>
      </div>
    </div>`;
}

function renderWeightsCard(weights, cfg) {
  if (!weights) return "";
  const entries = Object.entries(weights);
  const weightLabels = { a: "NCF (Collaborative)", b: "CBF (Content-Based)", c: "Bayesian" };

  return `
    <div class="weights-card">
      <div class="card-title">⚖️ Model Weights</div>
      ${entries.map(([k, v]) => `
        <div class="weight-row">
          <div class="weight-label">${weightLabels[k] || ("Layer " + k.toUpperCase())}</div>
          <div class="weight-bar-track">
            <div class="weight-bar-fill" style="width:${(v * 100).toFixed(0)}%;background:${cfg.color}"></div>
          </div>
          <div class="weight-value" style="color:${cfg.color}">${(v * 100).toFixed(0)}%</div>
        </div>`).join("")}
    </div>`;
}

function renderBizReco(segment, cfg) {
  const actions = cfg.actions;
  return `
    <div class="reco-biz-section">
      <div class="reco-biz-header">
        <div class="card-title">💡 Rekomendasi untuk Owner</div>
        <div class="reco-biz-intro">
          Langkah strategis yang direkomendasikan berdasarkan segmen <strong style="color:${cfg.color}">${segment}</strong> ini.
        </div>
      </div>
      <div class="action-list">
        ${actions.map(a => `
          <div class="action-item">
            <span class="action-icon">${a.icon}</span>
            <div>
              <div class="action-title">${a.title}</div>
              <div class="action-desc">${a.desc}</div>
            </div>
            <span class="action-priority priority-${a.priority}">${PRIORITY_LABEL[a.priority]}</span>
          </div>`).join("")}
      </div>
    </div>`;
}

function renderCartSummary(data) {
  const cartItems = data.cart || [];
  const subtotal = data.subtotal || 0;
  const total = data.total || 0;

  return `
    <div class="cart-summary-card">
      <div class="cart-summary-header">
        <div class="card-title">🧾 Pesanan Saat Ini</div>
      </div>
      <div class="cart-items-list">
        ${cartItems.length === 0
          ? `<div class="activity-empty">Tidak ada item</div>`
          : cartItems.map(item => `
            <div class="cart-row">
              <img class="cart-row-img" src="${item.image}" alt="${item.name}"
                   onerror="this.src='images/others.png'"/>
              <div>
                <div class="cart-row-name">${item.name}</div>
                ${item.variant && item.variant !== "-"
                  ? `<div class="cart-row-variant">${item.variant}</div>` : ""}
              </div>
              <div class="cart-row-qty">×${item.quantity}</div>
              <div class="cart-row-price" style="color:var(--text-muted)">
                ${formatPrice(item.price * item.quantity)}
              </div>
            </div>`).join("")}
      </div>
      <div class="cart-total-block">
        <span class="cart-total-lbl">Total Pembayaran</span>
        <span class="cart-total-val">${formatPrice(total)}</span>
      </div>
    </div>`;
   
}

function renderActivityCard() {
  return `<div class="activity-card" id="activityCard">
    <div class="activity-header">
      <div class="card-title">📋 Riwayat Sesi</div>
    </div>
    <div class="activity-feed" id="activityFeed">
      <div class="activity-empty">Belum ada aktivitas.</div>
    </div>
  </div>`;
}

function renderActivityFeed() {
  const feed = document.getElementById("activityFeed");
  if (!feed) return;

  if (activityLog.length === 0) {
    feed.innerHTML = `<div class="activity-empty">Belum ada aktivitas.</div>`;
    return;
  }

  const segColors = {
    "Loyal Customer": "var(--loyal-main)",
    "New Customer": "var(--new-main)",
    "At Risk Customer": "var(--risk-main)",
    "Lost Customer": "var(--lost-main)",
  };

  feed.innerHTML = activityLog.map(log => `
    <div class="activity-item">
      <div class="activity-dot" style="background:${segColors[log.segment] || "#888"}"></div>
      <div class="activity-text">
        <strong>${log.segment}</strong> —
        ${log.itemsCount} item · ${formatPrice(log.total)}
      </div>
      <div class="activity-time">${formatTimeAgo(log.timestamp)}</div>
    </div>`).join("");
}

// ===== Stats =====
function renderStats() {
  const row = document.getElementById("statsRow");
  if (!row) return;

  const entries = [
    { segment: "Loyal Customer", icon: "👑", color: "var(--loyal-main)" },
    { segment: "New Customer",   icon: "🌱", color: "var(--new-main)" },
    { segment: "At Risk Customer", icon: "⚠️", color: "var(--risk-main)" },
    { segment: "Lost Customer",  icon: "💔", color: "var(--lost-main)" },
  ];

  row.innerHTML = entries.map(e => `
    <div class="stat-card" style="border-color:${e.color}22">
      <div class="stat-icon">${e.icon}</div>
      <div class="stat-value" style="color:${e.color}">${statsCount[e.segment] || 0}</div>
      <div class="stat-label">${e.segment}</div>
    </div>`).join("");
}

// ===== Helpers =====
function formatPrice(price) {
  if (!price && price !== 0) return "-";
  if (price === 0) return "Gratis";
  return "Rp " + Number(price).toLocaleString("id-ID");
}

function formatTimeAgo(iso) {
  if (!iso) return "baru saja";
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 5) return "baru saja";
  if (diff < 60) return diff + " detik lalu";
  if (diff < 3600) return Math.floor(diff / 60) + " menit lalu";
  if (diff < 86400) return Math.floor(diff / 3600) + " jam lalu";
  return Math.floor(diff / 86400) + " hari lalu";
}

// Reset stats button (dev only)
function resetStats() {
  statsCount = { "Loyal Customer": 0, "New Customer": 0, "At Risk Customer": 0, "Lost Customer": 0 };
  activityLog = [];
  localStorage.removeItem("kafe_admin_stats");
  localStorage.removeItem("kafe_admin_log");
  localStorage.removeItem("kafe_admin_session");
  renderStats();
  renderActivityFeed();
  renderWaiting();
}
