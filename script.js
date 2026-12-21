// ---------- INLINE SVG AUTOMOTIVE ARTWORK (NO BROKEN IMAGES / NO SUPERCAR DEFAULTS) ----------
    function buildCarSvgDataUri({ badge, title, subtitle, bodyColor, accentColor, isTruck = false }) {
      const truckCabin = isTruck
        ? `<path d="M235 285 L275 185 Q285 168 308 168 L525 168 Q548 168 564 190 L615 285 Z" fill="${bodyColor}" stroke="#0f172a" stroke-width="5"/>
           <path d="M302 188 L430 188 L430 272 L262 272 Z" fill="#0f172a" opacity="0.72"/>
           <path d="M446 188 L546 188 L582 272 L446 272 Z" fill="#0f172a" opacity="0.72"/>
           <rect x="595" y="245" width="215" height="44" rx="8" fill="${bodyColor}" stroke="#0f172a" stroke-width="5"/>`
        : `<path d="M250 285 L312 192 Q328 172 356 172 L555 172 Q584 172 608 198 L685 285 Z" fill="${bodyColor}" stroke="#0f172a" stroke-width="5"/>
           <path d="M348 190 L468 190 L468 274 L288 274 Z" fill="#0f172a" opacity="0.74"/>
           <path d="M484 190 L578 190 L642 274 L484 274 Z" fill="#0f172a" opacity="0.74"/>`;

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#060b16"/>
            <stop offset="55%" stop-color="#0f172a"/>
            <stop offset="100%" stop-color="#172554"/>
          </linearGradient>
          <radialGradient id="glow" cx="52%" cy="62%" r="42%">
            <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="600" fill="url(#bg)"/>
        <rect width="1200" height="600" fill="url(#glow)"/>
        <rect x="0" y="395" width="1200" height="205" fill="#050811"/>
        <line x1="0" y1="396" x2="1200" y2="396" stroke="${accentColor}" stroke-opacity="0.45" stroke-width="3"/>
        <ellipse cx="600" cy="435" rx="430" ry="34" fill="#000000" opacity="0.65"/>
        ${truckCabin}
        <path d="M175 385 Q182 292 245 282 L945 282 Q1018 286 1032 340 L1038 388 L935 388 Q925 322 855 322 Q785 322 775 388 L425 388 Q415 322 345 322 Q275 322 265 388 Z" fill="${bodyColor}" stroke="#0f172a" stroke-width="6"/>
        <rect x="215" y="346" width="810" height="12" rx="6" fill="${accentColor}" opacity="0.85"/>
        <path d="M975 304 L1032 314 L1026 340 L972 336 Z" fill="#e0f2fe"/>
        <path d="M180 302 L226 310 L220 338 L176 334 Z" fill="#ef4444"/>
        <circle cx="345" cy="392" r="68" fill="#090d16" stroke="#334155" stroke-width="8"/>
        <circle cx="345" cy="392" r="42" fill="#cbd5e1"/>
        <circle cx="345" cy="392" r="18" fill="${accentColor}"/>
        <circle cx="855" cy="392" r="68" fill="#090d16" stroke="#334155" stroke-width="8"/>
        <circle cx="855" cy="392" r="42" fill="#cbd5e1"/>
        <circle cx="855" cy="392" r="18" fill="${accentColor}"/>
        <rect x="64" y="54" width="250" height="36" rx="18" fill="${accentColor}" fill-opacity="0.22" stroke="${accentColor}"/>
        <text x="189" y="78" text-anchor="middle" fill="#f8fafc" font-family="Inter,Arial,sans-serif" font-size="16" font-weight="700">${badge}</text>
        <text x="64" y="138" fill="#ffffff" font-family="Inter,Arial,sans-serif" font-size="40" font-weight="800">${title}</text>
        <text x="64" y="176" fill="#cbd5e1" font-family="Inter,Arial,sans-serif" font-size="20">${subtitle}</text>
      </svg>`;
      return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
    }

    function getCarIllustration(variant) {
      const presets = {
        'jetta-blue': { badge: 'EXPO EDOMEX', title: 'VW Jetta Mk4 (A4) Azul Tuning', subtitle: 'Rines, suspención baja y ambiente nocturno', bodyColor: '#1d4ed8', accentColor: '#38bdf8', isTruck: false },
        'tsuru-b13': { badge: '1/4 DE MILLA', title: 'Nissan Tsuru B13 / GSII Street', subtitle: 'Preparación de pista y arranque rápido', bodyColor: '#dc2626', accentColor: '#f97316', isTruck: false },
        'troca-silverado': { badge: 'SPL & TROCAS', title: 'Silverado / Cheyenne & Lobo', subtitle: 'Trocas modificadas y audio de alta potencia', bodyColor: '#0f766e', accentColor: '#10b981', isTruck: true },
        'jetta-silver': { badge: 'CAR SHOW', title: 'Jetta A4 Stance & Detalles', subtitle: 'Exhibición de clubes del Estado de México', bodyColor: '#475569', accentColor: '#fb923c', isTruck: false }
      };
      return buildCarSvgDataUri(presets[variant] || presets['jetta-blue']);
    }

    // ---------- INITIAL DATA ----------
    const EVENTS = [
      {
        id: 'EVT-01',
        title: 'Car Show Tuning',
        date: '25 de Diciembre, 2026 • 12:00 hrs',
        location: 'Campamento de ixtlahuaca, Estado de México',
        category: 'Car Show / Tuning',
        maxCapacity: 50,
        image: 'assets/images/Show.jpg',
        description: 'Exhibición de Jettas Mk4/A4, Tsurus modificados, rines, stance y trocas alteradas.'
      },
      {
        id: 'EVT-02',
        title: 'Cuarto de Milla',
        date: '13 de Enero, 2027 • 10:00 hrs',
        location: 'Pista 1/4 de Milla, Jocotitlan, Estado de México',
        category: 'Cuarto de Milla',
        maxCapacity: 40,
        image: 'assets/images/Arrancones.jpg',
        description: 'Arrancones oficiales con semáforo electrónico profesional para Tsurus, Jettas turbo, trocas y categoría libre.'
      },
      {
        id: 'EVT-03',
        title: 'SPL Audio',
        date: '5 de Enero, 2027 • 12:00 hrs',
        location: 'Empastado de la loma jiquiyork, Estado de México',
        category: 'SPL Audio',
        maxCapacity: 35,
        image: 'assets/images/Audio.jpg',
        description: 'Medición oficial para trocas Silverado/Cheyenne, Ford Lobo, Tsurus y Jettas con sistemas de audio y cajones abiertos incluye categoria libre.'
      }
    ];

    const GALLERY_ITEMS = [
      { id: 1, title: 'Car Meet', category: 'Car Show', type: 'image', src: 'assets/images/galeria todos/Car meet.jpg' },
      { id: 2, title: 'JDM', category: 'Car Show', type: 'image', src: 'assets/images/galeria todos/JDM.jpg' },
      { id: 3, title: 'Trucks', category: 'Car Show', type: 'image', src: 'assets/images/galeria todos/Trucks.jpg' },
      { id: 4, title: 'Automovil', category: 'Car Show', type: 'image', src: 'assets/images/galeria todos/car.jpg' },
      { id: 5, title: 'Galeria', category: 'Car Show', type: 'image', src: 'assets/images/galeria todos/descarga.jpg' },
      { id: 6, title: 'SPL', category: 'Car Show', type: 'image', src: 'assets/images/galeria todos/spl.jpg' },
      { id: 7, title: 'Car Show', category: 'Car Show', type: 'image', src: 'assets/images/Show.jpg' },
      { id: 8, title: 'Cuarto de Milla 1', category: 'Cuarto de Milla', type: 'image', src: 'assets/images/cuartodemilla/2.jpg' },
      { id: 9, title: 'Cuarto de Milla 2', category: 'Cuarto de Milla', type: 'image', src: 'assets/images/cuartodemilla/comp.jpg' },
      { id: 10, title: 'SPL 1', category: 'SPL Audio', type: 'image', src: 'assets/images/spl/1.jpg' },
      { id: 11, title: 'SPL 2', category: 'SPL Audio', type: 'image', src: 'assets/images/spl/2.jpg' },
      { id: 12, title: 'SPL 3', category: 'SPL Audio', type: 'image', src: 'assets/images/spl/descarga.jpg' },
      { id: 13, title: 'Video 1', category: 'Videos', type: 'video', src: 'assets/images/videos/1.mp4', poster: getCarIllustration('jetta-blue'), description: 'Video de la galeria.' },
      { id: 14, title: 'Video 2', category: 'Videos', type: 'video', src: 'assets/images/videos/2.mp4', poster: getCarIllustration('tsuru-b13'), description: 'Video de la galeria.' },
      { id: 15, title: 'Video 3', category: 'Videos', type: 'video', src: 'assets/images/videos/3.mp4', poster: getCarIllustration('troca-silverado'), description: 'Video de la galeria.' },
      { id: 16, title: 'Video Jocotitlan', category: 'Videos', type: 'video', src: 'assets/images/videos/joco.mp4', poster: getCarIllustration('jetta-silver'), description: 'Video de la galeria.' }
    ];

    const PHOTOGRAPHERS = [
      {
        name: 'Diego Ramírez',
        specialty: 'Fotos Nocturnas',
        handle: '@diegoracing.photo',
        avatar: 'assets/images/fotosddefotografos/1.jpg',
        bio: 'Especialista en fotografía nocturna, rolling shots y largas exposiciones en pista.'
      },
      {
        name: 'Valeria Torres',
        specialty: 'Trocas, Car Shows & Reels',
        handle: '@valeria.frames',
        avatar: 'assets/images/fotosddefotografos/2.jpg',
        bio: 'Cobertura de trocas Silverado/Cheyenne, detalles de audio SPL y video vertical para redes.'
      },
      {
        name: 'Mateo Cruz',
        specialty: ' Cuarto de Milla',
        handle: '@mateo.speedlens',
        avatar: 'assets/images/fotosddefotografos/3.jpg',
        bio: 'Capturas de alta velocidad en arrancones  y cobertura oficial de clubes del Edomex.'
      }
    ];

    const DEFAULT_CLUBS = [
      { name: 'Jetta Mk4 Edomex Club', city: 'Toluca', members: 38, cars: 'VW Jetta Mk4, Jetta A4 GLI, Golf GTI', color: 'from-blue-500 to-indigo-600' },
      { name: 'Bajos & Decibeles Club', city: 'Ixtlahuaca', members: 26, cars: 'Cheyenne SPL, Ford Lobo Audio, Tsuru GS', color: 'from-orange-500 to-red-600' },
      { name: 'Trocas Alteradas Racing', city: 'Atlacomulco', members: 31, cars: 'Chevrolet Silverado, Cheyenne, Ford Lobo', color: 'from-emerald-500 to-teal-600' },
      { name: 'Tsuru Street Edomex', city: 'Jiquipilco', members: 22, cars: 'Nissan Tsuru GSII, Tsuru B13, Jetta A4', color: 'from-purple-500 to-pink-600' }
    ];

    // ---------- STATE & PERSISTENCE ----------
    const STORAGE_REG_KEY = 'apex_registrations_v1';
    const STORAGE_CLUBS_KEY = 'apex_clubs_v1';

    let registrations = JSON.parse(localStorage.getItem(STORAGE_REG_KEY) || 'null');
    if (!Array.isArray(registrations)) {
      registrations = [];
      localStorage.setItem(STORAGE_REG_KEY, JSON.stringify(registrations));
    } else {
      const realRegistrations = registrations.filter(r => !/@ejemplo\.com$/i.test(r.email || ''));
      if (realRegistrations.length !== registrations.length) {
        registrations = realRegistrations;
        localStorage.setItem(STORAGE_REG_KEY, JSON.stringify(registrations));
      }
    }

    let clubs = JSON.parse(localStorage.getItem(STORAGE_CLUBS_KEY) || 'null');
    if (!clubs || !Array.isArray(clubs)) {
      clubs = DEFAULT_CLUBS;
      localStorage.setItem(STORAGE_CLUBS_KEY, JSON.stringify(clubs));
    }

    let html5QrScanner = null;
    let isScanning = false;
    let registrationsChannel = null;
    let sharedRegistrationsTimer = null;
    let generatedPassRegistration = null;
    let lastCameraScan = { code: '', at: 0 };
    const announcedSuccessfulScans = new Set();
    const announcedDuplicateScans = new Set();
    const supabaseClient = window.supabase && window.SUPABASE_CONFIG
      ? window.supabase.createClient(window.SUPABASE_CONFIG.url, window.SUPABASE_CONFIG.publishableKey)
      : null;
    let adminAuthenticated = false;

    async function refreshAdminSession() {
      if (!supabaseClient) return;
      const { data } = await supabaseClient.auth.getSession();
      const sessionEmail = data.session?.user?.email?.toLowerCase();
      const allowedEmail = window.SUPABASE_CONFIG.adminEmail.toLowerCase();
      adminAuthenticated = Boolean(data.session && sessionEmail === allowedEmail);
    }

    function mapSupabaseRegistration(row) {
      return {
        id: row.id,
        name: row.name,
        email: row.email,
        phone: row.phone,
        eventId: row.event_id,
        eventName: row.event_name,
        eventDate: row.event_date,
        category: row.category,
        club: row.club || '',
        checkedIn: Boolean(row.checked_in),
        checkInTime: row.check_in_time
      };
    }

    async function refreshSharedRegistrations() {
      if (!supabaseClient || !adminAuthenticated) return;
      const { data, error } = await supabaseClient
        .from('registrations')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) return;

      registrations = (data || []).map(mapSupabaseRegistration);
      saveRegistrations();
      updateMetrics();
      renderAttendanceTable();
    }

    function subscribeSharedRegistrations() {
      if (!supabaseClient || !adminAuthenticated) return;
      if (registrationsChannel) return;
      registrationsChannel = supabaseClient
        .channel('admin-registrations')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'registrations' }, refreshSharedRegistrations)
        .subscribe();
    }

    // ---------- TOAST NOTIFICATIONS ----------
    function showToast(message, type = 'success') {
      const container = document.getElementById('toastContainer');
      const colors = {
        success: 'bg-emerald-600 text-white border-emerald-500',
        error: 'bg-red-600 text-white border-red-500',
        warning: 'bg-amber-600 text-white border-amber-500',
        info: 'bg-blue-600 text-white border-blue-500'
      };
      const icons = {
        success: 'fa-circle-check',
        error: 'fa-circle-xmark',
        warning: 'fa-triangle-exclamation',
        info: 'fa-circle-info'
      };
      const toast = document.createElement('div');
      toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl text-sm font-medium transition transform ${colors[type] || colors.info}`;
      toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info} text-base"></i><span>${message}</span>`;
      container.appendChild(toast);
      while (container.children.length > 3) container.firstElementChild.remove();
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        setTimeout(() => toast.remove(), 300);
      }, 3600);
    }

    // ---------- SPA NAVIGATION ----------
    function navigateTo(viewId, preselectedEventId = null) {
      if (viewId === 'checkin' && !adminAuthenticated) {
        showAdminAccessRequired();
        viewId = 'admin';
      }

      // Stop scanner if leaving check-in view
      if (viewId !== 'checkin' && isScanning) {
        stopQrScanner();
      }

      document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
      const target = document.getElementById(`view-${viewId}`);
      if (target) target.classList.add('active');

      // Update active nav styles (desktop)
      document.querySelectorAll('.nav-btn').forEach(btn => {
        const active = btn.dataset.view === viewId;
        btn.className = active
          ? 'nav-btn px-3 py-2 rounded-lg text-sm font-semibold bg-orange-500 text-white transition'
          : 'nav-btn px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition';
      });
      // Update active nav styles (mobile)
      document.querySelectorAll('.nav-btn-mobile').forEach(btn => {
        const active = btn.dataset.view === viewId;
        btn.className = active
          ? 'nav-btn-mobile w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold bg-orange-500 text-white transition flex items-center gap-2'
          : 'nav-btn-mobile w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition flex items-center gap-2';
      });

      // Close mobile menu
      document.getElementById('mobileMenu').classList.add('hidden');

      if (viewId === 'registro' && preselectedEventId) {
        document.getElementById('regEvent').value = preselectedEventId;
        updateEventCapacityHint();
      }
      if (viewId === 'checkin') {
        updateMetrics();
        renderAttendanceTable();
      }
      if (viewId === 'inicio') {
        renderEvents();
        updateMetrics();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function showAdminAccessRequired() {
      setTimeout(() => {
        const message = document.getElementById('adminAccessMessage');
        if (message) {
          message.className = 'text-sm text-amber-400';
          message.textContent = 'El área de Check-in requiere iniciar sesión como administrador.';
        }
      }, 0);
    }

    async function openAdminCheckin() {
      adminAuthenticated = true;
      document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
      const checkinView = document.getElementById('view-checkin');
      if (checkinView) checkinView.classList.add('active');
      await refreshSharedRegistrations();
      subscribeSharedRegistrations();
      if (sharedRegistrationsTimer) clearInterval(sharedRegistrationsTimer);
      sharedRegistrationsTimer = setInterval(refreshSharedRegistrations, 5000);
      updateMetrics();
      renderAttendanceTable();
      if (history.replaceState) history.replaceState(null, '', '#checkin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function exitAdminMode() {
      if (supabaseClient) await supabaseClient.auth.signOut();
      adminAuthenticated = false;
      if (isScanning) stopQrScanner();
      if (sharedRegistrationsTimer) {
        clearInterval(sharedRegistrationsTimer);
        sharedRegistrationsTimer = null;
      }
      if (registrationsChannel) {
        await supabaseClient.removeChannel(registrationsChannel);
        registrationsChannel = null;
      }
      if (history.replaceState) history.replaceState(null, '', location.pathname + '#admin');
      navigateTo('admin');
      const message = document.getElementById('adminAccessMessage');
      if (message) {
        message.className = 'text-sm text-slate-400';
        message.textContent = 'Sesión cerrada. Inicia sesión nuevamente para acceder al Check-in.';
      }
    }

    async function loginAdmin(event) {
      if (event) event.preventDefault();
      const email = document.getElementById('adminEmailInput').value.trim().toLowerCase();
      const password = document.getElementById('adminPasswordInput').value;
      const message = document.getElementById('adminAccessMessage');
      if (!supabaseClient) {
        message.className = 'text-sm text-red-400';
        message.textContent = 'No se pudo cargar el servicio de autenticación.';
        return;
      }
      if (!email || !password) {
        message.className = 'text-sm text-amber-400';
        message.textContent = 'Ingresa el correo y la contraseña.';
        return;
      }
      if (email !== window.SUPABASE_CONFIG.adminEmail.toLowerCase()) {
        message.className = 'text-sm text-red-400';
        message.textContent = 'Ese correo no está autorizado para administrar.';
        return;
      }

      const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
      const signedInEmail = (data.session?.user?.email || data.user?.email || '').toLowerCase();
      if (error || !data.session || signedInEmail !== window.SUPABASE_CONFIG.adminEmail.toLowerCase()) {
        message.className = 'text-sm text-red-400';
        message.textContent = 'Correo o contraseña incorrectos.';
        return;
      }
      message.className = 'text-sm text-emerald-400';
      message.textContent = 'Acceso autorizado.';
      document.getElementById('adminPasswordInput').value = '';
      openAdminCheckin();
    }

    function toggleMobileMenu() {
      document.getElementById('mobileMenu').classList.toggle('hidden');
    }

    // ---------- HELPERS ----------
    function getEventCount(eventId) {
      return registrations.filter(r => r.eventId === eventId).length;
    }

    function saveRegistrations() {
      localStorage.setItem(STORAGE_REG_KEY, JSON.stringify(registrations));
    }

    function updateMetrics() {
      const totalReg = registrations.length;
      const totalChecked = registrations.filter(r => r.checkedIn).length;
      const pct = totalReg > 0 ? Math.round((totalChecked / totalReg) * 100) : 0;

      const metricReg = document.getElementById('metricRegistered');
      const metricChecked = document.getElementById('metricCheckedIn');
      const metricPct = document.getElementById('metricPercent');
      if (metricReg) metricReg.textContent = totalReg;
      if (metricChecked) metricChecked.textContent = totalChecked;
      if (metricPct) metricPct.textContent = `${pct}%`;
    }

    // ---------- VIEW 1: RENDER EVENTS ----------
    function renderEvents() {
      const grid = document.getElementById('eventsGrid');
      grid.innerHTML = EVENTS.map((evt, idx) => {
        const used = getEventCount(evt.id);
        const remaining = Math.max(0, evt.maxCapacity - used);
        const percent = Math.min(100, Math.round((used / evt.maxCapacity) * 100));
        const isFull = remaining === 0;
        const barColor = percent >= 90 ? 'bg-red-500' : percent >= 60 ? 'bg-amber-500' : 'bg-emerald-500';
        const fallbackVariant = idx === 0 ? 'jetta-blue' : idx === 1 ? 'tsuru-b13' : 'troca-silverado';

        return `
          <article class="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg hover:border-slate-700 transition flex flex-col">
            <div class="relative h-48 overflow-hidden">
              <img src="${evt.image}"
                onerror="this.onerror=null;this.src=getCarIllustration('${fallbackVariant}');"
                alt="${evt.title}" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
              <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur text-orange-400 text-xs font-semibold border border-orange-500/30">
                ${evt.category}
              </span>
              <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold ${isFull ? 'bg-red-600 text-white' : 'bg-emerald-600 text-white'}">
                ${isFull ? 'Cupo Lleno' : `${remaining} lugares`}
              </span>
            </div>
            <div class="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 class="text-lg font-bold text-white">${evt.title}</h3>
                <p class="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                  <i class="fa-regular fa-calendar text-orange-400"></i> ${evt.date}
                </p>
                <p class="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                  <i class="fa-solid fa-location-dot text-blue-400"></i> ${evt.location}
                </p>
                <!-- Progress Bar -->
                <div class="mt-4">
                  <div class="flex justify-between text-xs mb-1">
                    <span class="text-slate-400">Cupo ocupado</span>
                    <span class="font-semibold text-white">${used} / ${evt.maxCapacity} (${percent}%)</span>
                  </div>
                  <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div class="${barColor} h-full rounded-full transition-all" style="width:${percent}%"></div>
                  </div>
                </div>
              </div>
              <div class="flex gap-2.5 pt-2">
                <button ${isFull ? 'disabled' : `onclick="navigateTo('registro', '${evt.id}')"`}
                  class="flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 ${isFull ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600 text-white'}">
                  <i class="fa-solid fa-ticket"></i> ${isFull ? 'Agotado' : 'Registrarme'}
                </button>
                <button onclick="openEventDetailModal('${evt.id}')"
                  class="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold border border-slate-700 transition">
                  Detalles
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    function openEventDetailModal(eventId) {
      const evt = EVENTS.find(e => e.id === eventId);
      if (!evt) return;
      const used = getEventCount(evt.id);
      const remaining = Math.max(0, evt.maxCapacity - used);
      const fallbackVariant = eventId === 'EVT-01' ? 'jetta-blue' : eventId === 'EVT-02' ? 'tsuru-b13' : 'troca-silverado';
      document.getElementById('eventDetailContent').innerHTML = `
        <img src="${evt.image}" onerror="this.onerror=null;this.src=getCarIllustration('${fallbackVariant}');" class="w-full h-48 object-cover" />
        <div class="p-6 space-y-3">
          <div class="flex items-start justify-between gap-2">
            <h3 class="text-xl font-bold text-white">${evt.title}</h3>
            <button onclick="closeEventDetailModal()" class="text-slate-400 hover:text-white"><i class="fa-solid fa-xmark text-lg"></i></button>
          </div>
          <p class="text-sm text-slate-300">${evt.description}</p>
          <div class="bg-slate-800/70 rounded-xl p-3 text-xs text-slate-300 space-y-1.5">
            <div><i class="fa-regular fa-calendar text-orange-400 w-5"></i> ${evt.date}</div>
            <div><i class="fa-solid fa-location-dot text-blue-400 w-5"></i> ${evt.location}</div>
            <div><i class="fa-solid fa-users text-emerald-400 w-5"></i> Disponibles: <strong>${remaining}</strong> de ${evt.maxCapacity} lugares</div>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button onclick="closeEventDetailModal()" class="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm">Cerrar</button>
            ${remaining > 0 ? `<button onclick="closeEventDetailModal(); navigateTo('registro', '${evt.id}')" class="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold">Registrarme</button>` : ''}
          </div>
        </div>
      `;
      document.getElementById('eventDetailModal').classList.remove('hidden');
    }

    function closeEventDetailModal(e) {
      if (!e || e.target.id === 'eventDetailModal') {
        document.getElementById('eventDetailModal').classList.add('hidden');
      }
    }

    // ---------- VIEW 2: REGISTRATION & QR GENERATION ----------
    function populateEventSelect() {
      const sel = document.getElementById('regEvent');
      sel.innerHTML = EVENTS.map(evt => {
        const remaining = Math.max(0, evt.maxCapacity - getEventCount(evt.id));
        return `<option value="${evt.id}">${evt.title} (${remaining} lugares disp.)</option>`;
      }).join('');
      sel.addEventListener('change', updateEventCapacityHint);
      updateEventCapacityHint();
    }

    function updateEventCapacityHint() {
      const evtId = document.getElementById('regEvent').value;
      const evt = EVENTS.find(e => e.id === evtId);
      const hint = document.getElementById('eventCapacityHint');
      const btn = document.getElementById('btnSubmitReg');
      if (!evt) return;
      const remaining = Math.max(0, evt.maxCapacity - getEventCount(evt.id));
      if (remaining === 0) {
        hint.innerHTML = `<span class="text-red-400 font-semibold">Sin cupo disponible para este evento.</span>`;
        btn.disabled = true;
        btn.classList.add('opacity-50', 'cursor-not-allowed');
      } else {
        hint.innerHTML = `<span class="text-emerald-400">${remaining} lugares disponibles</span> de ${evt.maxCapacity}.`;
        btn.disabled = false;
        btn.classList.remove('opacity-50', 'cursor-not-allowed');
      }
    }

    document.getElementById('registrationForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim().toLowerCase();
      const phone = document.getElementById('regPhone').value.trim();
      const eventId = document.getElementById('regEvent').value;
      const category = document.getElementById('regCategory').value;
      const club = document.getElementById('regClub').value.trim() || 'Independiente';

      // Validation flags
      let valid = true;
      const errName = document.getElementById('errName');
      const errEmail = document.getElementById('errEmail');
      const errPhone = document.getElementById('errPhone');

      if (name.length < 3) { errName.classList.remove('hidden'); valid = false; } else { errName.classList.add('hidden'); }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) { errEmail.classList.remove('hidden'); valid = false; } else { errEmail.classList.add('hidden'); }
      if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) { errPhone.classList.remove('hidden'); valid = false; } else { errPhone.classList.add('hidden'); }

      if (!valid) {
        showToast('Revisa los campos marcados en rojo.', 'error');
        return;
      }

      const evt = EVENTS.find(ev => ev.id === eventId);
      if (!evt) return;

      // Capacity check
      if (getEventCount(eventId) >= evt.maxCapacity) {
        showToast('El cupo máximo para este evento se ha agotado.', 'error');
        updateEventCapacityHint();
        return;
      }

      // Duplicate email per event check
      const duplicate = registrations.some(r => r.eventId === eventId && r.email === email);
      if (duplicate) {
        showToast('Este correo ya está registrado en el evento seleccionado.', 'warning');
        return;
      }

      // Generate unique pass ID
      const passId = 'APEX-' + Math.floor(100000 + Math.random() * 900000);
      const newReg = {
        id: passId,
        name,
        email,
        phone,
        eventId: evt.id,
        eventName: evt.title,
        eventDate: evt.date,
        category,
        club,
        checkedIn: false,
        checkInTime: null
      };

      registrations.unshift(newReg);
      saveRegistrations();
      if (supabaseClient) {
        supabaseClient.from('registrations').insert({
          id: newReg.id,
          name: newReg.name,
          email: newReg.email,
          phone: newReg.phone,
          event_id: newReg.eventId,
          event_name: newReg.eventName,
          event_date: newReg.eventDate,
          category: newReg.category,
          club: newReg.club,
          checked_in: false,
          check_in_time: null
        }).then(({ error }) => {
          if (error) console.warn('No se pudo compartir el registro:', error.message);
        });
      }
      updateMetrics();
      populateEventSelect();
      renderEvents();
      renderAttendanceTable();

      // Render QR Pass
      document.getElementById('passEventName').textContent = newReg.eventName;
      document.getElementById('passId').textContent = newReg.id;
      document.getElementById('passAttendee').textContent = newReg.name;
      document.getElementById('passCategory').textContent = newReg.category;
      document.getElementById('passDate').textContent = newReg.eventDate;
      document.getElementById('passClub').textContent = newReg.club;

      const qrContainer = document.getElementById('qrcodeCanvas');
      qrContainer.innerHTML = '';
      try {
        new QRCode(qrContainer, {
          text: newReg.id,
          width: 170,
          height: 170,
          colorDark: '#0f172a',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.H
        });
      } catch (err) {
        qrContainer.innerHTML = `<div class="p-4 text-xs text-slate-600 font-mono">${newReg.id}</div>`;
      }

      document.getElementById('generatedPassWrapper').classList.remove('hidden');
      document.getElementById('generatedPassWrapper').scrollIntoView({ behavior: 'smooth', block: 'center' });
      generatedPassRegistration = newReg;
      this.reset();
      showToast(`Pase ${passId} generado correctamente.`, 'success');
    });

    async function cancelMyRegistration() {
      if (!generatedPassRegistration) {
        showToast('No hay un registro activo para cancelar.', 'warning');
        return;
      }

      const email = prompt('Confirma tu correo electrónico para cancelar el registro:');
      if (email === null) return;
      if (email.trim().toLowerCase() !== generatedPassRegistration.email.toLowerCase()) {
        showToast('El correo no coincide con el registro.', 'error');
        return;
      }
      if (!confirm('¿Seguro que deseas cancelar este registro? Esta acción no se puede deshacer.')) return;

      if (!supabaseClient) {
        showToast('No se pudo conectar con el servicio de registros.', 'error');
        return;
      }
      const { data, error } = await supabaseClient.rpc('cancel_registration', {
        p_id: generatedPassRegistration.id,
        p_email: email.trim()
      });
      if (error || !data) {
        showToast('No se pudo cancelar el registro.', 'error');
        return;
      }

      registrations = registrations.filter(r => r.id !== generatedPassRegistration.id);
      saveRegistrations();
      updateMetrics();
      renderAttendanceTable();
      renderEvents();
      document.getElementById('generatedPassWrapper').classList.add('hidden');
      generatedPassRegistration = null;
      showToast('Registro cancelado correctamente.', 'success');
    }

    // ---------- VIEW 3: QR SCANNER & CHECK-IN ----------
    function startQrScanner() {
      const readerEl = document.getElementById('qrReader');
      if (isScanning) return;
      if (typeof Html5Qrcode === 'undefined') {
        showToast('Librería de cámara no disponible. Usa el respaldo manual.', 'warning');
        return;
      }
      readerEl.innerHTML = '';
      html5QrScanner = new Html5Qrcode('qrReader');
      html5QrScanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (decodedText) => {
          const code = decodedText.trim();
          const now = Date.now();
          if (code === lastCameraScan.code && now - lastCameraScan.at < 2500) return;
          lastCameraScan = { code, at: now };
          processCheckIn(code);
        },
        () => {}
      ).then(() => {
        isScanning = true;
        document.getElementById('btnStartScan').classList.add('hidden');
        document.getElementById('btnStopScan').classList.remove('hidden');
      }).catch(err => {
        readerEl.innerHTML = `<span class="p-4 text-center text-xs text-amber-400">No se pudo acceder a la cámara (requiere HTTPS y permiso). Usa el respaldo manual.</span>`;
        showToast('No se pudo abrir la cámara. Usa la búsqueda manual.', 'warning');
      });
    }

    function stopQrScanner() {
      if (html5QrScanner && isScanning) {
        html5QrScanner.stop().then(() => {
          html5QrScanner.clear();
          isScanning = false;
          document.getElementById('btnStartScan').classList.remove('hidden');
          document.getElementById('btnStopScan').classList.add('hidden');
          document.getElementById('qrReader').innerHTML = '<span>Cámara inactiva. Pulsa "Iniciar Cámara".</span>';
        }).catch(() => {});
      }
    }

    function validateByCodeInput() {
      const val = document.getElementById('manualCodeInput').value.trim();
      if (!val) {
        showToast('Ingresa un código de pase, correo o nombre.', 'warning');
        return;
      }
      processCheckIn(val);
    }

    async function processCheckIn(query) {
      const q = query.toLowerCase();
      const record = registrations.find(r =>
        r.id.toLowerCase() === q || r.email.toLowerCase() === q || r.name.toLowerCase() === q
      );
      const box = document.getElementById('scanResultBox');
      box.classList.remove('hidden');

      if (!record) {
        box.className = 'rounded-xl p-4 text-sm font-medium bg-red-500/20 border border-red-500/40 text-red-300';
        box.innerHTML = `<i class="fa-solid fa-circle-xmark mr-1.5"></i> Pase no encontrado: <strong>${query}</strong>`;
        showToast('Pase inválido o no registrado.', 'error');
        return;
      }

      if (record.checkedIn) {
        box.className = 'rounded-xl p-4 text-sm font-medium bg-amber-500/20 border border-amber-500/40 text-amber-300';
        box.innerHTML = `<i class="fa-solid fa-triangle-exclamation mr-1.5"></i> Pase ya utilizado: <strong>${record.name}</strong> (${record.id}) ingresó el ${record.checkInTime}.`;
        if (!announcedDuplicateScans.has(record.id)) {
          announcedDuplicateScans.add(record.id);
          showToast('Este pase ya fue utilizado previamente.', 'warning');
        }
        return;
      }

      const now = new Date().toLocaleString('es-MX');
      record.checkedIn = true;
      record.checkInTime = now;
      saveRegistrations();
      if (supabaseClient) {
        const { error } = await supabaseClient
          .from('registrations')
          .update({ checked_in: true, check_in_time: now })
          .eq('id', record.id);
        if (error) console.warn('No se pudo compartir el check-in:', error.message);
      }
      updateMetrics();
      renderAttendanceTable();

      box.className = 'rounded-xl p-4 text-sm font-medium bg-emerald-500/20 border border-emerald-500/40 text-emerald-300';
      box.innerHTML = `<i class="fa-solid fa-circle-check mr-1.5"></i> Check-in aprobado: <strong>${record.name}</strong> (${record.id}) • ${now}`;
      if (!announcedSuccessfulScans.has(record.id)) {
        announcedSuccessfulScans.add(record.id);
        showToast(`Acceso permitido: ${record.name}`, 'success');
      }
    }

    function renderAttendanceTable() {
      const q = (document.getElementById('manualCodeInput')?.value || '').trim().toLowerCase();
      const filtered = registrations.filter(r =>
        !q || r.id.toLowerCase().includes(q) || r.name.toLowerCase().includes(q) || r.email.toLowerCase().includes(q)
      );
      document.getElementById('tableCountLabel').textContent = `${filtered.length} registro(s)`;
      const tbody = document.getElementById('attendanceTableBody');

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="px-4 py-8 text-center text-slate-500">No se encontraron registros.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(r => `
        <tr class="hover:bg-slate-800/50 transition">
          <td class="px-4 py-3 font-mono text-xs font-semibold text-orange-400">${r.id}</td>
          <td class="px-4 py-3">
            <div class="font-medium text-white">${r.name}</div>
            <div class="text-xs text-slate-400">${r.email}</div>
          </td>
          <td class="px-4 py-3 text-xs text-slate-300">${r.eventName}</td>
          <td class="px-4 py-3">
            ${r.checkedIn
              ? `<span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold">Asistió</span>`
              : `<span class="px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 text-xs font-semibold">Pendiente</span>`}
          </td>
          <td class="px-4 py-3 text-xs text-slate-400">${r.checkInTime || '—'}</td>
          <td class="px-4 py-3 text-right">
            ${r.checkedIn
              ? `<span class="text-xs text-emerald-400"><i class="fa-solid fa-check-double"></i> Validado</span>`
              : `<button onclick="processCheckIn('${r.id}')" class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition">Marcar Entrada</button>`}
          </td>
        </tr>
      `).join('');
    }

    function exportAttendanceCSV() {
      if (registrations.length === 0) {
        showToast('No hay registros para exportar.', 'warning');
        return;
      }
      const headers = ['PaseID', 'Nombre', 'Correo', 'Telefono', 'Evento', 'Categoria', 'Club', 'Asistio', 'HoraCheckIn'];
      const rows = registrations.map(r => [
        r.id, `"${r.name}"`, r.email, r.phone, `"${r.eventName}"`, r.category, `"${r.club}"`,
        r.checkedIn ? 'SI' : 'NO', r.checkInTime || ''
      ]);
      const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
      const link = document.createElement('a');
      link.setAttribute('href', encodeURI(csvContent));
      link.setAttribute('download', 'reporte_asistencia_apexevents.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Reporte CSV descargado.', 'success');
    }

    // ---------- VIEW 4: GALLERY ----------
    function renderGallery(filter = 'Todos') {
      const grid = document.getElementById('galleryGrid');
      const items = filter === 'Todos' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(i => i.category === filter);
      grid.innerHTML = items.map(item => `
        <div onclick="openLightbox(${item.id})" class="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 cursor-pointer shadow-lg">
          ${item.type === 'video'
            ? `<video src="${item.src}" muted loop autoplay playsinline preload="metadata"
                class="w-full h-56 object-cover pointer-events-none group-hover:scale-105 transition duration-500"></video>`
            : `<img src="${item.src}"
                onerror="this.onerror=null;this.src=getCarIllustration('jetta-silver');"
                alt="${item.title}" class="w-full h-56 object-cover group-hover:scale-105 transition duration-500" />`}
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-4">
            <span class="text-[10px] uppercase tracking-wider font-bold text-orange-400">${item.category}</span>
            <h4 class="text-white font-semibold text-sm">${item.title}</h4>
          </div>
        </div>
      `).join('');
    }

    function filterGallery(category) {
      document.querySelectorAll('.filter-btn').forEach(btn => {
        const active = btn.dataset.filter === category;
        btn.className = active
          ? 'filter-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-orange-500 text-white transition'
          : 'filter-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition';
      });
      renderGallery(category);
    }

    function openLightbox(id) {
      const item = GALLERY_ITEMS.find(i => i.id === id);
      if (!item) return;
      const content = document.getElementById('lightboxContent');
      if (item.type === 'video') {
        content.innerHTML = `
          <video src="${item.src}" controls preload="metadata"
            class="max-h-[75vh] w-full max-w-5xl object-contain bg-black"
            style="background:#000"></video>`;
      } else {
        content.innerHTML = `<img src="${item.src}" class="max-h-[75vh] w-auto object-contain" />`;
      }
      document.getElementById('lightboxTitle').textContent = item.title;
      document.getElementById('lightboxCategory').textContent = item.category;
      document.getElementById('lightboxModal').classList.remove('hidden');
    }

    function closeLightbox(e) {
      if (!e || e.target.id === 'lightboxModal') {
        const modal = document.getElementById('lightboxModal');
        const content = document.getElementById('lightboxContent');
        content.querySelectorAll('video').forEach(video => {
          video.pause();
          video.currentTime = 0;
        });
        content.innerHTML = '';
        modal.classList.add('hidden');
      }
    }

    // ---------- VIEW 5: PHOTOGRAPHERS ----------
    function renderPhotographers() {
      const grid = document.getElementById('photographersGrid');
      grid.innerHTML = PHOTOGRAPHERS.map((p, idx) => {
        const variant = idx === 0 ? 'jetta-blue' : idx === 1 ? 'troca-silverado' : 'tsuru-b13';
        return `
        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center hover:border-slate-700 transition flex flex-col items-center">
          <img src="${p.avatar}" onerror="this.onerror=null;this.src=getCarIllustration('${variant}');" alt="${p.name}" class="w-24 h-24 rounded-full object-cover border-4 border-slate-800 mb-4 shadow-lg" />
          <h3 class="text-lg font-bold text-white">${p.name}</h3>
          <span class="text-xs text-orange-400 font-semibold mt-0.5">${p.specialty}</span>
          <p class="text-xs text-slate-400 mt-3 flex-1">${p.bio}</p>
          <p class="text-xs font-mono text-blue-400 mt-3">${p.handle}</p>
          <button onclick="showToast('Solicitud de cobertura enviada a ${p.name}', 'info')" class="mt-4 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-orange-500 text-white text-sm font-semibold transition">
            Solicitar Cobertura
          </button>
        </div>
      `;
      }).join('');
    }

    // ---------- VIEW 6: CLUBS ----------
    function renderClubs() {
      const grid = document.getElementById('clubsGrid');
      grid.innerHTML = clubs.map(c => `
        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex gap-4 items-start hover:border-slate-700 transition">
          <div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${c.color || 'from-orange-500 to-red-600'} flex items-center justify-center shrink-0 shadow-lg">
            <i class="fa-solid fa-shield-halved text-white text-2xl"></i>
          </div>
          <div class="flex-1">
            <div class="flex items-start justify-between gap-2">
              <h3 class="text-lg font-bold text-white">${c.name}</h3>
              <span class="px-2.5 py-0.5 rounded-full bg-slate-800 text-xs text-slate-300 font-semibold">${c.members} miembros</span>
            </div>
            <p class="text-xs text-orange-400 mt-0.5"><i class="fa-solid fa-location-dot mr-1"></i>${c.city}</p>
            <p class="text-xs text-slate-400 mt-2"><strong class="text-slate-200">Autos destacados:</strong> ${c.cars}</p>
          </div>
        </div>
      `).join('');
    }

    function openClubModal() {
      document.getElementById('clubModal').classList.remove('hidden');
    }

    function closeClubModal(e) {
      if (!e || e.target.id === 'clubModal') {
        document.getElementById('clubModal').classList.add('hidden');
      }
    }

    document.getElementById('clubForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('clubName').value.trim();
      const city = document.getElementById('clubCity').value.trim();
      const members = parseInt(document.getElementById('clubMembers').value, 10);
      const cars = document.getElementById('clubCars').value.trim();
      if (!name || !city || isNaN(members) || !cars) return;

      clubs.unshift({ name, city, members, cars, color: 'from-blue-500 to-cyan-500' });
      localStorage.setItem(STORAGE_CLUBS_KEY, JSON.stringify(clubs));
      renderClubs();
      updateMetrics();
      this.reset();
      closeClubModal();
      showToast(`Club "${name}" registrado correctamente.`, 'success');
    });

    // ---------- INIT ----------
    window.addEventListener('DOMContentLoaded', async () => {
      const backgroundAudio = document.getElementById('backgroundAudio');
      if (backgroundAudio) {
        const startBackgroundAudio = () => {
          backgroundAudio.play().catch(() => {});
          document.removeEventListener('pointerdown', startBackgroundAudio);
          document.removeEventListener('keydown', startBackgroundAudio);
        };

        backgroundAudio.play().catch(() => {});
        document.addEventListener('pointerdown', startBackgroundAudio, { once: true });
        document.addEventListener('keydown', startBackgroundAudio, { once: true });
      }

      renderEvents();
      populateEventSelect();
      renderGallery('Todos');
      renderPhotographers();
      renderClubs();
      updateMetrics();
      renderAttendanceTable();
      document.getElementById('adminEmailInput').value = '';
      document.getElementById('adminLoginForm').addEventListener('submit', loginAdmin);
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && adminAuthenticated && document.getElementById('view-checkin')?.classList.contains('active')) {
          refreshSharedRegistrations();
        }
      });
      window.addEventListener('focus', () => {
        if (adminAuthenticated && document.getElementById('view-checkin')?.classList.contains('active')) {
          refreshSharedRegistrations();
        }
      });
      await refreshAdminSession();
      if (window.location.hash === '#checkin' && adminAuthenticated) openAdminCheckin();
      else if (window.location.hash === '#checkin') navigateTo('admin');
      else if (window.location.hash === '#admin') navigateTo('admin');
      else navigateTo('inicio');
    });

