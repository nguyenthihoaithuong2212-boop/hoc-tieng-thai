// Đăng nhập bằng Google (Gmail) và lưu kết quả học của từng người vào Firestore.
// Cấu hình nằm trong firebase-config.js. Khi chưa có cấu hình, trang chạy ở chế độ thử:
// học được bình thường nhưng kết quả chỉ lưu trên trình duyệt đang dùng.
const SDK = '13.5.1';
const $ = id => document.getElementById(id);
const gate = $('gate'), btn = $('gbtn'), msg = $('gmsg'), who = $('who');
const OWNER = 'thai-owner';

const showGate = () => { gate.hidden = false; document.body.classList.add('locked'); };
const hideGate = () => { gate.hidden = true; document.body.classList.remove('locked'); };
const label = t => { btn.querySelector('span').textContent = t; };
const setMsg = t => { msg.textContent = t || ''; };
const escapeHTML = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function mergeResults(a, b) {
  // Gộp kết quả theo từng bài; câu nào đã có trong a thì giữ nguyên.
  const out = JSON.parse(JSON.stringify(a || {}));
  for (const [k, v] of Object.entries(b || {})) {
    out[k] = out[k] || {};
    for (const [i, x] of Object.entries(v)) if (!(i in out[k])) out[k][i] = x;
  }
  return out;
}

async function start() {
  const cfg = window.FIREBASE_CONFIG;
  if (!cfg || !cfg.apiKey) {
    label('Vào học thử (lưu trên máy này)');
    btn.disabled = false;
    setMsg('Trang đang chạy thử, chưa bật đăng nhập Gmail. Kết quả bài tập chỉ lưu trên trình duyệt này.');
    btn.onclick = () => {
      hideGate();
      who.innerHTML = '<span>Chế độ thử: kết quả lưu trên máy này</span>';
    };
    return;
  }

  let app, auth, db, A, F;
  try {
    const base = `https://www.gstatic.com/firebasejs/${SDK}/`;
    const [appM, authM, fsM] = await Promise.all([
      import(base + 'firebase-app.js'),
      import(base + 'firebase-auth.js'),
      import(base + 'firebase-firestore.js'),
    ]);
    A = authM; F = fsM;
    app = appM.initializeApp(cfg);
    auth = A.getAuth(app);
    auth.languageCode = 'vi';
    db = F.getFirestore(app);
  } catch (e) {
    setMsg('Không tải được phần đăng nhập. Hãy kiểm tra kết nối mạng rồi tải lại trang.');
    console.error(e);
    return;
  }

  const provider = new A.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  btn.onclick = async () => {
    btn.disabled = true; setMsg('');
    try {
      await A.signInWithPopup(auth, provider);
    } catch (e) {
      if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') {
        await A.signInWithRedirect(auth, provider);
        return;
      }
      if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') {
        setMsg('Đăng nhập chưa được (' + e.code + '). Thử lại hoặc mở trang bằng Chrome/Safari thay vì trình duyệt trong ứng dụng.');
      }
      btn.disabled = false;
    }
  };
  A.getRedirectResult(auth).catch(e => setMsg('Đăng nhập chưa được (' + e.code + ').'));

  let timer = null, ref = null, profile = {};
  window.thaiSync = st => {
    if (!ref) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      F.setDoc(ref, { r: st.r, ...profile, updated: F.serverTimestamp() })
        .catch(e => { console.error(e); window.dispatchEvent(new CustomEvent('thai:toast', { detail: 'Chưa lưu được lên tài khoản. Kết quả vẫn còn trên máy này.' })); });
    }, 1200);
  };

  A.onAuthStateChanged(auth, async u => {
    if (!u) {
      ref = null;
      who.innerHTML = '';
      label('Đăng nhập bằng Google');
      btn.disabled = false;
      showGate();
      return;
    }
    ref = F.doc(db, 'users', u.uid);
    profile = { name: u.displayName || '', email: u.email || '' };
    btn.disabled = true; label('Đang mở bài học…');
    let remote = null;
    try { const snap = await F.getDoc(ref); remote = snap.exists() ? snap.data() : null; }
    catch (e) { console.error(e); setMsg('Không đọc được kết quả cũ trên tài khoản; tạm dùng kết quả trên máy này.'); }
    // Kết quả trên máy chỉ được gộp vào nếu máy này trước đó cũng do chính người này dùng.
    const sameUser = localStorage.getItem(OWNER) === u.uid;
    const local = sameUser && window.thaiState ? window.thaiState().r : {};
    const merged = mergeResults(remote && remote.r, local);
    localStorage.setItem(OWNER, u.uid);
    window.thaiLoad && window.thaiLoad({ r: merged });
    if (!remote || JSON.stringify(merged) !== JSON.stringify(remote.r || {})) window.thaiSync({ r: merged });
    const pic = u.photoURL ? `<img src="${escapeHTML(u.photoURL)}" alt="" referrerpolicy="no-referrer">` : '';
    who.innerHTML = `${pic}<span>${escapeHTML(u.displayName || u.email || 'Bạn')}</span><button type="button" id="out">Đăng xuất</button>`;
    $('out').onclick = async () => {
      clearTimeout(timer);
      if (window.thaiState) await F.setDoc(ref, { r: window.thaiState().r, ...profile, updated: F.serverTimestamp() }).catch(() => {});
      await A.signOut(auth);
      window.thaiLoad && window.thaiLoad({ r: {} });
      localStorage.removeItem(OWNER);
    };
    setMsg('');
    hideGate();
  });
}

start();
