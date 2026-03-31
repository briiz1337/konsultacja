/* =============================================
   DlaLokalu – Konsultacja App JS
   ============================================= */

// =============================================
// DATA: PHASES (script + tied form sections)
// =============================================

const PHASES = [
  {
    id: 'otwarcie',
    title: 'Przywitanie i otwarcie',
    duration: '1–2 min',
    intro: 'Daj klientowi mówić jako pierwsze. Nie przerywaj — słuchaj, co wymienia jako problem.',
    items: [
      { type: 'question', text: 'Cześć, tu Marcel z DlaLokalu. Cieszę się, że się odezwałeś/aś. Mam dla Ciebie chwilę — powiedz mi, co u Was się dzieje i co Cię do mnie sprowadziło?' },
      { type: 'tip', text: 'Milcz po tym pytaniu. Pozwól klientowi mówić co najmniej 60 sekund bez przerywania.' },
      { type: 'watch', text: 'Słuchaj jakie słowa kluczowe padają: "nie mamy czasu", "nie rozumiemy", "słabe wyniki" — to kierunek całej rozmowy.' },
    ],
    fields: [
      {
        section: 'Pierwsze wrażenie',
        fields: [
          { id: 'first_impression', type: 'textarea', label: 'Co klient powiedział na wstępie? (notatka)', placeholder: 'Np. "mają już Glovo od roku, ale nie wiedzą czy to działa..."' }
        ]
      }
    ]
  },
  {
    id: 'lokal',
    title: 'Dane o lokalu',
    duration: '3–5 min',
    intro: 'Zbierz podstawowe fakty — bez nich nie wiesz, co zaproponować.',
    items: [
      { type: 'question', text: 'Żebym miał kontekst — jaki to rodzaj miejsca? Co serwujecie?' },
      { type: 'question', text: 'Gdzie się znajdujecie — miasto, dzielnica?' },
      { type: 'question', text: 'Czy to jeden lokal, czy macie więcej lokalizacji?' },
      { type: 'question', text: 'Od jak dawna działacie?' },
      { type: 'tip', text: 'Nowy lokal (< 1 rok) to inne potrzeby niż lokal z 3+ latami. Dostosuj podejście.' },
    ],
    fields: [
      {
        section: 'Podstawowe dane lokalu',
        fields: [
          { id: 'lokal_typ', type: 'radio', label: 'Typ lokalu', options: ['Restauracja', 'Bar/Pub', 'Kawiarnia', 'Food truck', 'Ghost kitchen', 'Kebab/Fast food', 'Pizza', 'Inne'] },
          { id: 'lokal_miasto', type: 'input', label: 'Miasto / dzielnica', placeholder: 'np. Warszawa, Mokotów' },
          { id: 'lokal_ile', type: 'radio', label: 'Liczba lokali', options: ['1 lokal', '2–3 lokale', '4+'] },
          { id: 'lokal_staz', type: 'radio', label: 'Staż działalności', options: ['< 6 miesięcy', '6–12 miesięcy', '1–3 lata', '3+ lata'] },
        ]
      }
    ]
  },
  {
    id: 'platformy',
    title: 'Platformy sprzedażowe',
    duration: '5–7 min',
    intro: 'To Twój core — tutaj zbierasz najważniejsze dane do propozycji.',
    items: [
      { type: 'question', text: 'Jesteście teraz na jakichś platformach dostaw — Glovo, Uber Eats, Wolt, Pyszne.pl?' },
      { type: 'watch', text: 'Jeśli TAK — przejdź do pytań o wyniki. Jeśli NIE — spytaj dlaczego i czy chcą zacząć.' },
      { type: 'question', text: 'Na których konkretnie? I od jak dawna?' },
      { type: 'question', text: 'Jak oceniasz, czy to działa jak powinno? Co Cię w tym najbardziej boli?' },
      { type: 'question', text: 'Ile mniej więcej zamówień miesięcznie przychodzi z platform? Jaki mają udział w całej sprzedaży?' },
      { type: 'question', text: 'Czy ktoś u Was regularnie zagląda do panelu, zmienia promocje — czy to stoi w miejscu od uruchomienia?' },
      { type: 'tip', text: 'Jeśli NIE są na platformach: "Czemu jeszcze nie? Czy to był świadomy wybór, czy po prostu nie było czasu/wiedzy żeby to ogarnąć?"' },
    ],
    fields: [
      {
        section: 'Platformy — stan obecny',
        fields: [
          { id: 'platformy_status', type: 'radio', label: 'Czy są na platformach?', options: ['Tak, już działają', 'Nie, ale chcą zacząć', 'Nie i nie planują'] },
          { id: 'platformy_ktore', type: 'checkbox', label: 'Które platformy (jeśli tak)?', options: ['Glovo', 'Uber Eats', 'Wolt', 'Pyszne.pl', 'Bolt Food', 'Inna'] },
          { id: 'platformy_ocena', type: 'radio', label: 'Jak oceniają wyniki?', options: ['Bardzo słabe', 'Słabe', 'Przeciętne', 'Dobre', 'Nie wiedzą'] },
          { id: 'platformy_zamowienia', type: 'radio', label: 'Orientacyjna liczba zamówień/mies.', options: ['< 50', '50–150', '150–400', '400+', 'Nie wie'] },
          { id: 'platformy_problem', type: 'textarea', label: 'Główny problem z platformami (własnymi słowami)', placeholder: 'Np. "bałagan w menu", "za mało zamówień", "nie rozumieją panelu"' },
          { id: 'platformy_panel', type: 'radio', label: 'Kto obsługuje panel?', options: ['Właściciel', 'Pracownik', 'Nikt', 'Nie wiadomo'] },
        ]
      }
    ]
  },
  {
    id: 'operacje',
    title: 'Operacje i organizacja',
    duration: '3–5 min',
    intro: 'Tu odkryjesz potrzeby na wsparcie operacyjne i narzędzia (np. Grafik Lokalu).',
    items: [
      { type: 'question', text: 'Jak wygląda u Was organizacja pracy zespołu? Czy to sprawia jakieś problemy — grafiki, rotacja, koszty?' },
      { type: 'question', text: 'Czy korzystacie z jakichś narzędzi do planowania grafiku, ewidencji godzin? Czy to raczej kartka, Excel, z głowy?' },
      { type: 'question', text: 'Co w codziennej operacji lokalu najbardziej zabiera Ci czas albo głowę?' },
      { type: 'watch', text: 'Klienci często mówią: "za dużo zajmuję się rzeczami, którymi nie powinienem" — to sygnał do szerszego wsparcia operacyjnego.' },
    ],
    fields: [
      {
        section: 'Operacje i zespół',
        fields: [
          { id: 'ops_grafik', type: 'radio', label: 'Jak układają grafiki?', options: ['Kartka/ręcznie', 'Excel/Google Sheets', 'Dedykowana aplikacja', 'Nie mają problemu'] },
          { id: 'ops_ile_osob', type: 'radio', label: 'Ile osób w zespole?', options: ['1–3', '4–8', '9–15', '15+'] },
          { id: 'ops_problem', type: 'textarea', label: 'Główny problem operacyjny', placeholder: 'Np. "właściciel robi wszystko sam", "bałagan z grafikami", "wysokie koszty pracy"' },
        ]
      }
    ]
  },
  {
    id: 'cel',
    title: 'Cel i budżet',
    duration: '2–3 min',
    intro: 'Najważniejszy etap — bez tego nie wiesz co zaproponować.',
    items: [
      { type: 'question', text: 'Gdybyś miał opisać jedną rzecz, którą chcesz poprawić lub rozwiązać w ciągu najbliższych tygodni — co by to było?' },
      { type: 'question', text: 'Czy masz jakiś budżet, który chcesz przeznaczyć na takie wsparcie? Choćby orientacyjnie?' },
      { type: 'tip', text: 'Nie bój się pytać o budżet! Możesz powiedzieć: "Pytam, bo mam opcje od 249 zł do kilku tysięcy — chcę dobrze dopasować." To normalne pytanie.' },
      { type: 'watch', text: 'Brak odpowiedzi na budżet = proponuj środkową opcję. Zbyt mały budżet = zaproponuj produkt cyfrowy.' },
    ],
    fields: [
      {
        section: 'Cel i budżet',
        fields: [
          { id: 'cel_glowny', type: 'textarea', label: 'Główny cel klienta (jego słowami)', placeholder: 'Np. "Chcę żeby Glovo w końcu przynosiło sensowne przychody"' },
          { id: 'budzet', type: 'radio', label: 'Orientacyjny budżet', options: ['< 300 zł', '300–600 zł', '600 zł – 1500 zł', '1500 zł +', 'Nie podał'] },
          { id: 'pilnosc', type: 'radio', label: 'Pilność', options: ['Asap', 'Kilka tygodni', 'Nie wie', 'Tylko sprawdza'] },
        ]
      }
    ]
  },
  {
    id: 'zamkniecie',
    title: 'Zamknięcie rozmowy',
    duration: '1–2 min',
    intro: 'Nie sprzedawaj na siłę. Zbierz dane i wyślij propozycję na piśmie — to buduje zaufanie.',
    items: [
      { type: 'question', text: 'Okej, mam już dobry obraz sytuacji. Chcę to spokojnie przemyśleć i przygotować Ci konkretną propozycję. Mogę napisać do Ciebie jutro/w ciągu 24h z tym, co proponuję?' },
      { type: 'question', text: 'Na jaki kontakt piszę — mail, WhatsApp, SMS?' },
      { type: 'tip', text: 'Kończąc — powiedz konkretnie KIEDY się odezwiesz. "Napiszę do Ciebie jutro do 12:00" jest lepsze niż "wkrótce".' },
    ],
    fields: [
      {
        section: 'Kontakt i follow-up',
        fields: [
          { id: 'kontakt_imie', type: 'input', label: 'Imię klienta', placeholder: 'np. Piotr' },
          { id: 'kontakt_lokal', type: 'input', label: 'Nazwa lokalu', placeholder: 'np. Pizzeria da Vinci' },
          { id: 'kontakt_telefon', type: 'input', label: 'Telefon', placeholder: '+48 ...' },
          { id: 'kontakt_email', type: 'input', label: 'E-mail', placeholder: 'klient@lokal.pl' },
          { id: 'kontakt_prefer', type: 'radio', label: 'Preferowany kontakt', options: ['Telefon', 'WhatsApp', 'SMS', 'E-mail'] },
          { id: 'kontakt_kiedy', type: 'input', label: 'Kiedy oddzwonić/napisać?', placeholder: 'np. jutro do 12:00' },
          { id: 'notatka_ogolna', type: 'textarea', label: 'Dodatkowe notatki', placeholder: 'Cokolwiek ważnego, co padło w rozmowie...' },
        ]
      }
    ]
  }
];

// =============================================
// PROPOSAL LOGIC
// =============================================

function generateProposal(data) {
  const proposals = [];

  const platforms = data.platformy_status || '';
  const ocena = data.platformy_ocena || '';
  const budzet = data.budzet || '';
  const grafik = data.ops_grafik || '';

  // Not on platforms yet → Wdrożenie
  if (platforms.includes('Nie, ale chcą')) {
    proposals.push({
      icon: '🚀',
      name: 'Wdrożenie platform dostaw',
      price: '599 zł (2 platformy)',
      reason: 'Lokal nie jest jeszcze online — czas zacząć.'
    });
  }

  // On platforms, bad/poor results → Audyt
  if (platforms.includes('Tak') && (ocena.includes('Słabe') || ocena.includes('Bardzo') || ocena.includes('Przeciętne') || ocena.includes('Nie wiedzą'))) {
    if (budzet.includes('< 300')) {
      proposals.push({
        icon: '🔍',
        name: 'Audyt Platform Dostaw (podstawowy)',
        price: '349 zł',
        reason: 'Platformy działają, ale wyniki są słabe — potrzebna analiza.'
      });
    } else {
      proposals.push({
        icon: '🔍',
        name: 'Audyt Platform Dostaw + omówienie',
        price: '499 zł',
        reason: 'Platformy działają, ale wyniki są słabe — audyt + spotkanie online z planem działań.'
      });
    }
  }

  // Messy scheduling → Grafik Lokalu
  if (grafik.includes('Kartka') || grafik.includes('Excel')) {
    proposals.push({
      icon: '📅',
      name: 'Grafik Lokalu (aplikacja)',
      price: '249 zł jednorazowo',
      reason: 'Grafiki tworzone ręcznie — narzędzie usprawni planowanie i ewidencję godzin.'
    });
  }

  // High budget & multiple issues → consultation
  if (budzet.includes('1500') || budzet.includes('600 zł – 1500')) {
    proposals.push({
      icon: '💼',
      name: 'Wsparcie operacyjne (konsultacja)',
      price: 'Wycena indywidualna',
      reason: 'Większy zakres — omów szczegóły i przygotuj ofertę na miarę.'
    });
  }

  // Fallback
  if (proposals.length === 0) {
    proposals.push({
      icon: '💬',
      name: 'Bezpłatna krótka konsultacja',
      price: 'Gratis',
      reason: 'Za mało danych — umów krótką rozmowę żeby lepiej zrozumieć potrzeby.'
    });
  }

  return proposals;
}

// =============================================
// STATE
// =============================================

let currentPhase = 0;
let formData = {};

// =============================================
// RENDER SCRIPT
// =============================================

function renderScript() {
  const content = document.getElementById('scriptContent');
  content.innerHTML = '';

  PHASES.forEach((phase, idx) => {
    const block = document.createElement('div');
    block.className = 'phase-block' + (idx === currentPhase ? ' visible' : '');
    block.id = 'phase-' + idx;

    let itemsHTML = phase.items.map(item => `
      <div class="script-item type-${item.type}">
        <div class="script-bubble">${item.text}</div>
      </div>
    `).join('');

    const hasPrev = currentPhase > 0;
    const hasNext = currentPhase < PHASES.length - 1;

    block.innerHTML = `
      <div class="phase-header">
        <div class="phase-number">${idx + 1}</div>
        <div>
          <div class="phase-title">${phase.title}</div>
          <div class="phase-duration">${phase.duration}</div>
        </div>
      </div>
      <p class="phase-intro">${phase.intro}</p>
      ${itemsHTML}
      <div class="phase-nav-btns">
        ${hasPrev ? `<button class="btn-prev" onclick="goPhase(${currentPhase - 1})">← Wstecz</button>` : ''}
        ${hasNext ? `<button class="btn-next" onclick="goPhase(${currentPhase + 1})">Dalej →</button>` : `<button class="btn-next" onclick="showExport()">📋 Podsumowanie</button>`}
      </div>
    `;

    content.appendChild(block);
  });
}

// =============================================
// RENDER PHASE DOTS
// =============================================

function renderPhaseDots() {
  const nav = document.getElementById('phaseNav');
  nav.innerHTML = '';
  PHASES.forEach((p, idx) => {
    const dot = document.createElement('button');
    dot.className = 'phase-dot' + (idx === currentPhase ? ' active' : '') + (idx < currentPhase ? ' done' : '');
    dot.textContent = idx + 1;
    dot.title = p.title;
    dot.onclick = () => goPhase(idx);
    nav.appendChild(dot);
  });
}

// =============================================
// RENDER FORM
// =============================================

function renderForm() {
  const content = document.getElementById('formContent');
  content.innerHTML = '';

  PHASES.forEach((phase) => {
    phase.fields.forEach(sectionDef => {
      const section = document.createElement('div');
      section.className = 'form-section';

      let fieldsHTML = `<div class="form-section-title">${sectionDef.section}</div><div class="field-group">`;

      sectionDef.fields.forEach(f => {
        fieldsHTML += renderField(f);
      });

      fieldsHTML += '</div>';
      section.innerHTML = fieldsHTML;
      content.appendChild(section);

      // Attach listeners after render
      sectionDef.fields.forEach(f => attachFieldListeners(f));
    });
  });

  updateCompletion();
}

function renderField(f) {
  const val = formData[f.id] || '';

  if (f.type === 'input') {
    return `
      <div class="field">
        <label for="${f.id}">${f.label}</label>
        <input type="text" id="${f.id}" name="${f.id}" placeholder="${f.placeholder || ''}" value="${escHtml(val)}" oninput="saveField('${f.id}', this.value)">
      </div>`;
  }

  if (f.type === 'textarea') {
    return `
      <div class="field">
        <label for="${f.id}">${f.label}</label>
        <textarea id="${f.id}" name="${f.id}" placeholder="${f.placeholder || ''}" oninput="saveField('${f.id}', this.value)">${escHtml(val)}</textarea>
      </div>`;
  }

  if (f.type === 'radio') {
    const chips = f.options.map(opt => {
      const isSelected = val === opt;
      return `<div class="radio-chip${isSelected ? ' selected' : ''}" data-field="${f.id}" data-value="${escHtml(opt)}" onclick="selectRadio('${f.id}', '${escHtml(opt)}')">${opt}</div>`;
    }).join('');
    return `
      <div class="field">
        <label>${f.label}</label>
        <div class="radio-group" id="radio-${f.id}">${chips}</div>
      </div>`;
  }

  if (f.type === 'checkbox') {
    const selected = val ? val.split(',') : [];
    const items = f.options.map(opt => {
      const isChecked = selected.includes(opt);
      return `
        <label class="checkbox-item${isChecked ? ' checked' : ''}" id="cb-${f.id}-${slugify(opt)}" onclick="toggleCheckbox('${f.id}', '${escHtml(opt)}')">
          <div class="checkbox-icon">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5 4-4" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <span class="checkbox-text">${opt}</span>
        </label>`;
    }).join('');
    return `
      <div class="field">
        <label>${f.label}</label>
        <div class="checkbox-group" id="cbg-${f.id}">${items}</div>
      </div>`;
  }

  return '';
}

function attachFieldListeners(f) {
  // Listeners are inline via onclick/oninput in HTML
}

// =============================================
// FIELD INTERACTIONS
// =============================================

function saveField(id, value) {
  formData[id] = value;
  updateCompletion();
  updateProposal();
  saveToStorage();
}

function selectRadio(fieldId, value) {
  formData[fieldId] = value;
  // Update UI
  const group = document.getElementById('radio-' + fieldId);
  if (group) {
    group.querySelectorAll('.radio-chip').forEach(chip => {
      chip.classList.toggle('selected', chip.dataset.value === value);
    });
  }
  updateCompletion();
  updateProposal();
  saveToStorage();
}

function toggleCheckbox(fieldId, value) {
  const selected = formData[fieldId] ? formData[fieldId].split(',').filter(Boolean) : [];
  const idx = selected.indexOf(value);
  if (idx === -1) selected.push(value);
  else selected.splice(idx, 1);
  formData[fieldId] = selected.join(',');

  const slugVal = slugify(value);
  const item = document.getElementById('cb-' + fieldId + '-' + slugVal);
  if (item) item.classList.toggle('checked', selected.includes(value));

  updateCompletion();
  updateProposal();
  saveToStorage();
}

// =============================================
// COMPLETION
// =============================================

function getAllFields() {
  const all = [];
  PHASES.forEach(phase => phase.fields.forEach(s => s.fields.forEach(f => all.push(f))));
  return all;
}

function updateCompletion() {
  const all = getAllFields();
  const filled = all.filter(f => formData[f.id] && formData[f.id].trim() !== '').length;
  const total = all.length;
  const badge = document.getElementById('completionBadge');
  badge.textContent = filled + ' / ' + total;
  badge.classList.toggle('good', filled === total);

  // Progress bar
  const pct = total > 0 ? Math.round((filled / total) * 100) : 0;
  document.getElementById('progressFill').style.width = pct + '%';
}

// =============================================
// PROPOSAL
// =============================================

function updateProposal() {
  const proposals = generateProposal(formData);
  const box = document.getElementById('proposalBox');
  const content = document.getElementById('proposalContent');

  // Only show if we have meaningful data
  const hasData = formData.platformy_status || formData.budzet;
  if (!hasData) { box.style.display = 'none'; return; }

  box.style.display = 'block';
  content.innerHTML = proposals.map(p => `
    <div class="proposal-item">
      <div class="proposal-item-icon">${p.icon}</div>
      <div class="proposal-item-text">
        <strong>${p.name}</strong>
        <span>${p.reason}</span><br>
        <span class="proposal-item-price">💰 ${p.price}</span>
      </div>
    </div>
  `).join('');
}

// =============================================
// PHASE NAVIGATION
// =============================================

function goPhase(idx) {
  if (idx < 0 || idx >= PHASES.length) return;
  currentPhase = idx;
  renderScript();
  renderPhaseDots();
  // Scroll script to top
  document.getElementById('scriptContent').scrollTop = 0;
}

// =============================================
// EXPORT
// =============================================

function buildExportText() {
  const d = formData;
  const date = new Date().toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  let txt = `======================================
NOTATKA Z KONSULTACJI — DlaLokalu
${date}
======================================

KLIENT
  Imię:       ${d.kontakt_imie || '—'}
  Lokal:      ${d.kontakt_lokal || '—'}
  Telefon:    ${d.kontakt_telefon || '—'}
  E-mail:     ${d.kontakt_email || '—'}
  Kontakt:    ${d.kontakt_prefer || '—'}
  Follow-up:  ${d.kontakt_kiedy || '—'}

LOKAL
  Typ:        ${d.lokal_typ || '—'}
  Miasto:     ${d.lokal_miasto || '—'}
  Ile lokali: ${d.lokal_ile || '—'}
  Staż:       ${d.lokal_staz || '—'}

PLATFORMY
  Status:        ${d.platformy_status || '—'}
  Które:         ${d.platformy_ktore || '—'}
  Ocena wyników: ${d.platformy_ocena || '—'}
  Zamówienia:    ${d.platformy_zamowienia || '—'}/mies.
  Obsługa panelu:${d.platformy_panel || '—'}
  Problem:       ${d.platformy_problem || '—'}

OPERACJE
  Grafiki:    ${d.ops_grafik || '—'}
  Zespół:     ${d.ops_ile_osob || '—'} os.
  Problem:    ${d.ops_problem || '—'}

CEL I BUDŻET
  Główny cel: ${d.cel_glowny || '—'}
  Budżet:     ${d.budzet || '—'}
  Pilność:    ${d.pilnosc || '—'}

PIERWSZE WRAŻENIE
  ${d.first_impression || '—'}

NOTATKI DODATKOWE
  ${d.notatka_ogolna || '—'}

======================================
CO ZAPROPONOWAĆ
======================================`;

  const proposals = generateProposal(formData);
  proposals.forEach(p => {
    txt += `\n  ${p.icon} ${p.name} — ${p.price}`;
    txt += `\n     → ${p.reason}`;
  });

  txt += `\n\n======================================`;
  return txt;
}

function showExport() {
  document.getElementById('exportContent').textContent = buildExportText();
  document.getElementById('exportModal').classList.add('open');
}

// =============================================
// LOCAL STORAGE
// =============================================

function saveToStorage() {
  try { localStorage.setItem('dlalokalu_data', JSON.stringify(formData)); } catch(e) {}
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem('dlalokalu_data');
    if (raw) formData = JSON.parse(raw);
  } catch(e) {}
}

function resetData() {
  formData = {};
  currentPhase = 0;
  try { localStorage.removeItem('dlalokalu_data'); } catch(e) {}
  renderScript();
  renderPhaseDots();
  renderForm();
}

// =============================================
// MOBILE TABS
// =============================================

function initMobileTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  const panelScript = document.getElementById('panelScript');
  const panelForm = document.getElementById('panelForm');

  // Default: script active on mobile
  panelScript.classList.add('mobile-active');

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (btn.dataset.panel === 'script') {
        panelScript.classList.add('mobile-active');
        panelForm.classList.remove('mobile-active');
      } else {
        panelForm.classList.add('mobile-active');
        panelScript.classList.remove('mobile-active');
      }
    });
  });
}

// =============================================
// UTILS
// =============================================

function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '_');
}

// =============================================
// INIT
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  loadFromStorage();

  renderScript();
  renderPhaseDots();
  renderForm();
  updateCompletion();
  updateProposal();
  initMobileTabs();

  // Export button
  document.getElementById('btnExport').addEventListener('click', showExport);
  document.getElementById('modalClose').addEventListener('click', () => {
    document.getElementById('exportModal').classList.remove('open');
  });
  document.getElementById('exportModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('exportModal')) document.getElementById('exportModal').classList.remove('open');
  });

  // Copy
  document.getElementById('btnCopy').addEventListener('click', () => {
    const txt = document.getElementById('exportContent').textContent;
    navigator.clipboard.writeText(txt).then(() => {
      document.getElementById('btnCopy').textContent = '✓ Skopiowano!';
      setTimeout(() => document.getElementById('btnCopy').textContent = 'Kopiuj do schowka', 2000);
    });
  });

  // Reset
  document.getElementById('btnReset').addEventListener('click', () => {
    document.getElementById('resetModal').classList.add('open');
  });
  document.getElementById('resetClose').addEventListener('click', () => {
    document.getElementById('resetModal').classList.remove('open');
  });
  document.getElementById('resetCancel').addEventListener('click', () => {
    document.getElementById('resetModal').classList.remove('open');
  });
  document.getElementById('resetConfirm').addEventListener('click', () => {
    document.getElementById('resetModal').classList.remove('open');
    resetData();
  });
});
