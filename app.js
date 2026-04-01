const API = 'http://localhost:3001/api';

// ── REGISTER ──────────────────────────────────────
async function handleRegister(e) {
  e.preventDefault();
  const body = {
    name:  document.getElementById('name').value.trim(),
    age:   document.getElementById('age').value.trim(),
    blood: document.getElementById('blood').value,
    phone: document.getElementById('phone').value.trim(),
    city:  document.getElementById('city').value.trim()
  };

  if (!body.name || !body.age || !body.blood || !body.phone || !body.city)
    return showMsg('registerMsg', 'Please fill all fields.', true);

  try {
    const res  = await fetch(`${API}/donors`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
    const data = await res.json();
    if (!res.ok) return showMsg('registerMsg', data.error, true);
    showMsg('registerMsg', '✅ ' + data.message);
    e.target.reset();
  } catch {
    showMsg('registerMsg', '❌ Server not running. Open http://localhost:3000', true);
  }
}

// ── DONORS LIST ───────────────────────────────────
async function loadDonors() {
  const filter    = document.getElementById('filterBlood')?.value || '';
  const container = document.getElementById('donorCards');
  if (!container) return;

  try {
    const res    = await fetch(`${API}/donors${filter ? '?blood='+filter : ''}`);
    const donors = await res.json();

    if (document.getElementById('donorCount'))
      document.getElementById('donorCount').textContent = donors.length;

    if (donors.length === 0) {
      container.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
        <i class="fa-solid fa-droplet"></i>
        <h3>No donors found</h3>
        <p><a href="register.html">Register now</a> to be the first donor!</p>
      </div>`; return;
    }

    container.innerHTML = donors.map(d => `
      <div class="donor-card">
        <div class="donor-avatar">${d.name.charAt(0).toUpperCase()}</div>
        <h3>${d.name}</h3>
        <div class="donor-info">
          <span><i class="fa-solid fa-location-dot"></i>${d.city}</span>
          <span><i class="fa-solid fa-cake-candles"></i>Age: ${d.age}</span>
          <span><i class="fa-solid fa-phone"></i>${d.phone}</span>
        </div>
        <span class="blood-badge">${d.blood}</span>
      </div>
    `).join('');
  } catch {
    container.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
      <i class="fa-solid fa-circle-exclamation"></i>
      <h3>Cannot connect to server</h3>
      <p>Make sure you opened <b>http://localhost:3000</b> — not the file directly.</p>
    </div>`;
  }
}

// ── EMERGENCY ─────────────────────────────────────
async function handleEmergency(e) {
  e.preventDefault();
  const body = {
    name:  document.getElementById('reqName').value.trim(),
    blood: document.getElementById('reqBlood').value,
    city:  document.getElementById('reqCity').value.trim(),
    phone: document.getElementById('reqPhone').value.trim()
  };
  const box   = document.getElementById('resultBox');
  const title = document.getElementById('resultTitle');
  const list  = document.getElementById('resultList');

  if (!body.name || !body.blood || !body.city || !body.phone) {
    box.className = 'result-box show error';
    title.textContent = '⚠️ Please fill all fields.';
    list.innerHTML = ''; return;
  }

  try {
    const res  = await fetch(`${API}/emergencies`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
    const data = await res.json();

    if (!res.ok) {
      box.className = 'result-box show error';
      title.textContent = '❌ ' + data.error;
      list.innerHTML = ''; return;
    }

    if (data.matched.length === 0) {
      box.className = 'result-box show error';
      title.textContent = `❌ No donors with ${body.blood} found in ${body.city}.`;
      list.innerHTML = '';
    } else {
      box.className = 'result-box show success';
      title.textContent = `✅ Found ${data.matched.length} donor(s) with ${body.blood} in ${body.city}:`;
      list.innerHTML = data.matched.map(d => `
        <div class="donor-result-card">
          <div class="result-avatar">${d.name.charAt(0).toUpperCase()}</div>
          <div class="result-info">
            <h4>${d.name}</h4>
            <span><i class="fa-solid fa-droplet"></i>Blood: <b style="color:#ff7070">${d.blood}</b></span>
            <span><i class="fa-solid fa-location-dot"></i>${d.city}</span>
            <span><i class="fa-solid fa-cake-candles"></i>Age: ${d.age}</span>
            <span><i class="fa-solid fa-phone"></i>${d.phone}</span>
          </div>
        </div>
      `).join('');
    }
    e.target.reset();
  } catch {
    box.className = 'result-box show error';
    title.textContent = '❌ Server not running. Open http://localhost:3000';
    list.innerHTML = '';
  }
}

// ── EMERGENCY LIST ────────────────────────────────
async function filterEmergencies() {
  const filter    = document.getElementById('filterBlood')?.value || '';
  const container = document.getElementById('emergencyCards');
  if (!container) return;

  try {
    const res      = await fetch(`${API}/emergencies${filter ? '?blood='+filter : ''}`);
    const requests = await res.json();

    if (document.getElementById('emergencyCount'))
      document.getElementById('emergencyCount').textContent = requests.length;

    if (requests.length === 0) {
      container.innerHTML = `<div class="empty-state">
        <i class="fa-solid fa-truck-medical"></i>
        <h3>No emergency requests yet</h3>
        <p><a href="emergency.html">Submit a request</a> if you need blood urgently.</p>
      </div>`; return;
    }

    container.innerHTML = requests.map(r => `
      <div class="donor-card">
        <div class="urgent-dot"></div>
        <div class="donor-avatar">${r.name.charAt(0).toUpperCase()}</div>
        <h3>${r.name}</h3>
        <div class="donor-info">
          <span><i class="fa-solid fa-droplet"></i>Needs: <b style="color:white;">${r.blood}</b></span>
          <span><i class="fa-solid fa-location-dot"></i>${r.city}</span>
          <span><i class="fa-solid fa-phone"></i>${r.phone}</span>
          <span><i class="fa-solid fa-clock"></i>${r.createdAt}</span>
        </div>
        <span class="blood-badge">${r.blood}</span>
      </div>
    `).join('');
  } catch {
    container.innerHTML = `<div class="empty-state">
      <i class="fa-solid fa-circle-exclamation"></i>
      <h3>Cannot connect to server</h3>
      <p>Make sure you opened <b>http://localhost:3000</b></p>
    </div>`;
  }
}

// ── UTILS ─────────────────────────────────────────
function showMsg(id, text, isError = false) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.className = 'msg show' + (isError ? ' error' : '');
}
