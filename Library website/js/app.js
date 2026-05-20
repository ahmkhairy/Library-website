const TRANSLATIONS = {
  en: {
    hero_badge: '🌿 Sustainable · Gamified · Fun to Learn',
    btn_join: "🚀 Join Now – It's Free!",
    btn_browse: '🔍 Browse Books',
    stat_books: 'Books Available', stat_members: 'Active Members',
    stat_points_given: 'Points Given', stat_recycled: 'Books Recycled',
    modules_label: 'Our Modules',
    modules_heading: '5 Ways to Be a Library Hero!',
    mod1_title: 'User Registration',
    mod2_title: 'Book Donation & Reuse',
    mod3_title: 'Library Catalog',
    mod4_title: 'Leaderboard & Rewards',
    mod5_title: 'Games & Challenges',
    how_label: 'How It Works',
    how_heading: 'Your Path to Being a Library Hero 🦸',
    step1: 'Step 1: Register', step2: 'Step 2: Participate', step3: 'Step 3: Play & Win',
    mod1_badge: 'Module 1',
    reg_heading: 'User Registration',
    reg_sub: "Create your account and earn <span class='font-black text-yellow-300'>+50 points</span> instantly!",
    tab_child: "👦 I'm a Child", tab_parent: "👨‍👩‍👧 I'm a Parent",
    btn_register: '📝 Register & Earn 50 Points!',
    mod2_badge: 'Module 2 – Sustainability',
    donate_heading: 'Book Donation & Reuse',
    tab_donate: '📥 Donate a Book', tab_take: '📤 Take a Book',
    donate_form_title: '📚 Book Donation Form',
    btn_donate_submit: '🌿 Submit Donation & Earn 30 Points',
    mod3_badge: 'Module 3 – Civic Skill',
    catalog_heading: 'Library Catalog',
    activity_label: 'Interactive Activity',
    sort_heading: '📚 Sort the Books! (Earn +20 pts)',
    btn_check_sort: '✅ Check My Answers & Earn 20 Points',
    mod4_badge: 'Module 4 – Motivation Engine',
    lb_heading: 'Leaderboard & Rewards',
    stat_total: 'Total Points', stat_rank: 'My Rank', stat_badges: 'Badges',
    badges_heading: '🎖️ My Badge Collection',
    earn_heading: '⭐ How to Earn More Points',
    mod5_badge: 'Module 5 – Gamification',
    games_heading: 'Games & Challenges',
    pts_balance: 'My Points Balance',
    unlock_heading: 'How to Unlock Games',
    pts_required: 'Points Required',
  },
  ms: {
    hero_badge: '🌿 Lestari · Gamifikasi · Seronok Belajar',
    btn_join: '🚀 Sertai Sekarang – Percuma!',
    btn_browse: '🔍 Layari Buku',
    stat_books: 'Buku Tersedia', stat_members: 'Ahli Aktif',
    stat_points_given: 'Mata Diberikan', stat_recycled: 'Buku Dikitar',
    modules_label: 'Modul Kami',
    modules_heading: '5 Cara Jadi Wira Perpustakaan!',
    mod1_title: 'Pendaftaran Pengguna',
    mod2_title: 'Derma & Guna Semula Buku',
    mod3_title: 'Katalog Perpustakaan',
    mod4_title: 'Papan Mata & Ganjaran',
    mod5_title: 'Permainan & Cabaran',
    how_label: 'Cara Kerja',
    how_heading: 'Perjalanan Menjadi Wira Perpustakaan 🦸',
    step1: 'Langkah 1: Daftar', step2: 'Langkah 2: Sertai Aktiviti', step3: 'Langkah 3: Main & Menang',
    mod1_badge: 'Modul 1',
    reg_heading: 'Pendaftaran Pengguna',
    reg_sub: "Cipta akaun anda dan kumpul <span class='font-black text-yellow-300'>+50 mata</span> sekarang!",
    tab_child: '👦 Saya Kanak-kanak', tab_parent: '👨‍👩‍👧 Saya Ibu Bapa',
    btn_register: '📝 Daftar & Kumpul 50 Mata!',
    mod2_badge: 'Modul 2 – Kelestarian',
    donate_heading: 'Derma & Guna Semula Buku',
    tab_donate: '📥 Derma Buku', tab_take: '📤 Ambil Buku',
    donate_form_title: '📚 Borang Derma Buku',
    btn_donate_submit: '🌿 Hantar Derma & Kumpul 30 Mata',
    mod3_badge: 'Modul 3 – Kemahiran Sivik',
    catalog_heading: 'Katalog Perpustakaan',
    activity_label: 'Aktiviti Interaktif',
    sort_heading: '📚 Susun Buku! (Kumpul +20 mata)',
    btn_check_sort: '✅ Semak Jawapan & Kumpul 20 Mata',
    mod4_badge: 'Modul 4 – Enjin Motivasi',
    lb_heading: 'Papan Mata & Ganjaran',
    stat_total: 'Jumlah Mata', stat_rank: 'Kedudukan Saya', stat_badges: 'Lencana',
    badges_heading: '🎖️ Koleksi Lencana Saya',
    earn_heading: '⭐ Cara Kumpul Lebih Mata',
    mod5_badge: 'Modul 5 – Gamifikasi',
    games_heading: 'Permainan & Cabaran',
    pts_balance: 'Baki Mata Saya',
    unlock_heading: 'Cara Membuka Permainan',
    pts_required: 'Mata Diperlukan',
  },
};

const LibraryApp = {

  getPoints: () => parseInt(localStorage.getItem('lib_points') || '0'),
  setPoints: (pts) => localStorage.setItem('lib_points', pts),
  addPoints(amount, reason) {
    const newTotal = this.getPoints() + amount;
    this.setPoints(newTotal);
    this.updateNavPoints();
    this.showPointsToast(amount, reason);
    this.checkBadges();
    this.logActivity({ type: 'points', amount, reason });
    return newTotal;
  },

  getUser() {
    try { return JSON.parse(localStorage.getItem('lib_user')); }
    catch { return null; }
  },
  setUser(user) { localStorage.setItem('lib_user', JSON.stringify(user)); },

  BADGE_DEFS: [
    { id: 'new_member',       name: 'New Member',       icon: '🌟', color: 'blue',   pts: 0,    desc: 'Joined the library family' },
    { id: 'bookworm',         name: 'Bookworm',         icon: '📚', color: 'indigo', pts: 50,   desc: 'Earned 50 points' },
    { id: 'eco_friend',       name: 'Eco Friend',       icon: '🌿', color: 'green',  pts: 100,  desc: 'Donated your first book' },
    { id: 'star_reader',      name: 'Star Reader',      icon: '⭐', color: 'amber',  pts: 200,  desc: 'Earned 200 points' },
    { id: 'catalog_master',   name: 'Catalog Master',   icon: '🗂️', color: 'purple', pts: 350,  desc: 'Organised 10+ books' },
    { id: 'green_hero',       name: 'Green Hero',       icon: '♻️', color: 'teal',   pts: 500,  desc: 'Earned 500 points' },
    { id: 'game_champion',    name: 'Game Champion',    icon: '🎮', color: 'pink',   pts: 700,  desc: 'Unlocked a game' },
    { id: 'library_guardian', name: 'Library Guardian', icon: '🏛️', color: 'orange', pts: 1000, desc: 'Reached 1000 points' },
  ],

  getBadges() {
    try { return JSON.parse(localStorage.getItem('lib_badges') || '[]'); }
    catch { return []; }
  },
  addBadge(badge) {
    const badges = this.getBadges();
    if (!badges.find(b => b.id === badge.id)) {
      badges.push({ ...badge, earnedAt: new Date().toISOString() });
      localStorage.setItem('lib_badges', JSON.stringify(badges));
      this.showBadgeToast(badge);
    }
  },
  checkBadges() {
    const pts = this.getPoints();
    this.BADGE_DEFS.forEach(b => { if (pts >= b.pts) this.addBadge(b); });
  },

  calcEngagement(points, badgeCount, rank, totalUsers, challenges) {
    const [l1, l2, l3, l4] = [0.4, 0.2, 0.2, 0.2];
    return Math.round(
      l1 * points + l2 * (badgeCount * 50) +
      l3 * (totalUsers - rank + 1) * 10 + l4 * challenges * 30
    );
  },

  logActivity(entry) {
    const log = this.getActivityLog();
    log.unshift({ ...entry, date: new Date().toISOString() });
    localStorage.setItem('lib_activity', JSON.stringify(log.slice(0, 100)));
  },
  getActivityLog() {
    try { return JSON.parse(localStorage.getItem('lib_activity') || '[]'); }
    catch { return []; }
  },

  getDonatedBooks() {
    try { return JSON.parse(localStorage.getItem('lib_donated') || '[]'); }
    catch { return []; }
  },
  addDonatedBook(book) {
    const books = this.getDonatedBooks();
    books.unshift({ ...book, id: Date.now(), donatedAt: new Date().toISOString() });
    localStorage.setItem('lib_donated', JSON.stringify(books));
  },

  SAMPLE_LEADERS: [
    { name: 'Ahmad Faris',     avatar: '👦', grade: '5 Amanah',     pts: 1250, badges: 7, challenges: 12 },
    { name: 'Nur Aisyah',      avatar: '👧', grade: '4 Bestari',    pts: 1100, badges: 6, challenges: 10 },
    { name: 'Muhammad Haziq',  avatar: '👦', grade: '6 Cemerlang',  pts: 950,  badges: 5, challenges: 9  },
    { name: 'Sofia Amira',     avatar: '👧', grade: '3 Dedikasi',   pts: 820,  badges: 4, challenges: 7  },
    { name: 'Ibrahim Yusuf',   avatar: '👦', grade: '5 Bestari',    pts: 750,  badges: 4, challenges: 7  },
    { name: 'Nurul Hana',      avatar: '👧', grade: '4 Amanah',     pts: 680,  badges: 3, challenges: 5  },
    { name: 'Amir Zaidi',      avatar: '👦', grade: '6 Amanah',     pts: 620,  badges: 3, challenges: 5  },
    { name: 'Fatimah Zahra',   avatar: '👧', grade: '3 Amanah',     pts: 580,  badges: 2, challenges: 4  },
    { name: 'Luqmanul Hakim',  avatar: '👦', grade: '2 Bestari',    pts: 430,  badges: 2, challenges: 3  },
    { name: 'Irdina Syahira',  avatar: '👧', grade: '1 Cemerlang',  pts: 320,  badges: 1, challenges: 2  },
  ],

  getLeaderboard() {
    const user = this.getUser();
    const userPts = this.getPoints();
    const list = [...this.SAMPLE_LEADERS];
    if (user) {
      const existing = list.find(u => u.name === user.name);
      if (!existing) {
        list.push({
          name: user.name, avatar: user.avatar || '😊',
          grade: user.grade || '-', pts: userPts,
          badges: this.getBadges().length,
          challenges: this.getActivityLog().filter(a => a.type === 'challenge').length,
          isMe: true,
        });
      }
    }
    return list.sort((a, b) => b.pts - a.pts);
  },

  showPointsToast(amount, reason) {
    const t = document.createElement('div');
    t.className = 'toast-anim fixed top-20 right-4 z-[999] bg-gradient-to-r from-amber-400 to-orange-500 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 border border-amber-300';
    t.innerHTML = `<span class="text-2xl">⭐</span><div><div class="font-bold text-lg">+${amount} Points!</div><div class="text-sm opacity-90">${reason}</div></div>`;
    document.body.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(100%)'; setTimeout(() => t.remove(), 400); }, 2800);
  },
  showBadgeToast(badge) {
    const t = document.createElement('div');
    t.className = 'toast-anim fixed top-36 right-4 z-[999] bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-5 py-3 rounded-2xl shadow-xl text-center border border-purple-400';
    t.innerHTML = `<div class="text-3xl mb-1">${badge.icon}</div><div class="font-bold">Badge Unlocked!</div><div class="text-sm opacity-90">${badge.name}</div>`;
    document.body.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(100%)'; setTimeout(() => t.remove(), 400); }, 3200);
  },

  getLang: () => localStorage.getItem('lib_lang') || 'en',

  NAV_TEXT: {
    'index.html':         { en: '🏠 Home',         ms: '🏠 Utama' },
    'register.html':      { en: '📝 Register',      ms: '📝 Daftar' },
    'book-donation.html': { en: '♻️ Donate Books',  ms: '♻️ Derma Buku' },
    'catalog.html':       { en: '🔍 Catalog',        ms: '🔍 Katalog' },
    'leaderboard.html':   { en: '🏆 Leaderboard',   ms: '🏆 Papan Mata' },
    'games.html':         { en: '🎮 Games',          ms: '🎮 Permainan' },
  },

  setLang(lang) {
    localStorage.setItem('lib_lang', lang);
    document.querySelectorAll('[data-en]').forEach(el => {
      const val = el.dataset[lang];
      if (val !== undefined) el.innerHTML = val;
    });
    document.querySelectorAll('[data-en-ph]').forEach(el => {
      el.placeholder = lang === 'en' ? (el.dataset.enPh || '') : (el.dataset.msPh || '');
    });
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(a => {
      const t = this.NAV_TEXT[a.getAttribute('href')];
      if (t) a.textContent = t[lang];
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.textContent = lang === 'en' ? '🇲🇾 BM' : '🇬🇧 EN';
    });
  },
  toggleLang() { this.setLang(this.getLang() === 'en' ? 'ms' : 'en'); },
  applyLang()  { this.setLang(this.getLang()); },

  updateNavPoints() {
    document.querySelectorAll('.nav-points').forEach(el => el.textContent = this.getPoints());
  },

  initNav() {
    this.updateNavPoints();
    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(a => {
      if (a.getAttribute('href') === page) a.classList.add('nav-active');
    });
    const btn = document.getElementById('mob-btn');
    const menu = document.getElementById('mob-menu');
    if (btn && menu) btn.addEventListener('click', () => menu.classList.toggle('hidden'));
    const user = this.getUser();
    const greetEl = document.getElementById('nav-greet');
    if (greetEl && user) greetEl.textContent = `Hi, ${user.name.split(' ')[0]}! 👋`;
    this.applyLang();
  },
};

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric' });
}
function formatPoints(n) { return n.toLocaleString(); }
function levelFromPoints(pts) {
  if (pts >= 1000) return { name: 'Library Guardian', color: 'text-orange-600', bg: 'bg-orange-100', icon: '🏛️' };
  if (pts >= 500)  return { name: 'Green Hero',        color: 'text-teal-600',   bg: 'bg-teal-100',   icon: '♻️' };
  if (pts >= 200)  return { name: 'Star Reader',       color: 'text-amber-600',  bg: 'bg-amber-100',  icon: '⭐' };
  if (pts >= 50)   return { name: 'Bookworm',          color: 'text-indigo-600', bg: 'bg-indigo-100', icon: '📚' };
  return              { name: 'New Member',         color: 'text-blue-600',   bg: 'bg-blue-100',   icon: '🌟' };
}

document.addEventListener('DOMContentLoaded', () => {
  LibraryApp.initNav();
  LibraryApp.checkBadges();
});
