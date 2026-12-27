// Wishes section: guests write a blessing; it is stored in Firestore.
(function () {
  'use strict';

  /* ---------- Text in each language ---------- */
  const TEXT = {
    en: {
      del: 'Delete',
      sure: 'Delete this wish?',
      only: 'Please write your wishes in English.',
      name: 'Your name',
      msg: 'Write your wishes',
      empty: 'Please add your name and your wishes.',
      ok: 'Thank you for your blessings!',
      fail: 'Could not send. Please try again.',
      gfail:
        'Google sign-in did not open. Please type your name, or open this page in Chrome or Safari.',
      local: 'Preview mode: wishes are saved only on this device.',
    },
    hi: {
      del: 'हटाएँ',
      sure: 'क्या आप यह शुभकामना हटाना चाहते हैं?',
      only: 'कृपया अपनी शुभकामनाएँ हिंदी में लिखें।',
      name: 'आपका नाम',
      msg: 'अपनी शुभकामनाएँ लिखें',
      empty: 'कृपया अपना नाम और शुभकामनाएँ लिखें।',
      ok: 'आपके आशीर्वाद के लिए धन्यवाद!',
      fail: 'भेजा नहीं जा सका। कृपया फिर कोशिश करें।',
      gfail: 'Google साइन-इन नहीं खुला। अपना नाम लिखें, या यह पेज Chrome या Safari में खोलें।',
      local: 'प्रीव्यू मोड: शुभकामनाएँ केवल इसी फ़ोन पर सेव होती हैं।',
    },
    pa: {
      del: 'ਹਟਾਓ',
      sure: 'ਕੀ ਤੁਸੀਂ ਇਹ ਸ਼ੁਭਕਾਮਨਾ ਹਟਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ?',
      only: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀਆਂ ਸ਼ੁਭਕਾਮਨਾਵਾਂ ਪੰਜਾਬੀ ਵਿੱਚ ਲਿਖੋ।',
      name: 'ਤੁਹਾਡਾ ਨਾਮ',
      msg: 'ਆਪਣੀਆਂ ਸ਼ੁਭਕਾਮਨਾਵਾਂ ਲਿਖੋ',
      empty: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਅਤੇ ਸ਼ੁਭਕਾਮਨਾਵਾਂ ਲਿਖੋ।',
      ok: 'ਤੁਹਾਡੇ ਅਸ਼ੀਰਵਾਦ ਲਈ ਧੰਨਵਾਦ!',
      fail: 'ਭੇਜਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      gfail:
        'Google ਸਾਈਨ-ਇਨ ਨਹੀਂ ਖੁੱਲ੍ਹਿਆ। ਆਪਣਾ ਨਾਮ ਲਿਖੋ, ਜਾਂ ਇਹ ਪੇਜ Chrome ਜਾਂ Safari ਵਿੱਚ ਖੋਲ੍ਹੋ।',
      local: 'ਪ੍ਰੀਵਿਊ ਮੋਡ: ਸ਼ੁਭਕਾਮਨਾਵਾਂ ਸਿਰਫ਼ ਇਸੇ ਫ਼ੋਨ ’ਤੇ ਸੇਵ ਹੁੰਦੀਆਂ ਹਨ।',
    },
  };

  /* ---------- Elements and state ---------- */
  const $ = (id) => document.getElementById(id);
  const nameInput = $('wn');
  const messageInput = $('wm');
  const sendButton = $('ws');
  const googleButton = $('wg');
  const notice = $('wx');
  const list = $('wl');
  const isLive = Boolean(FIREBASE_CONFIG.apiKey); // false = preview, saved on this device only
  const TRASH_ICON =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>';
  let auth,
    db,
    noticeKey = null,
    wishes = [];

  /* ---------- Language ---------- */
  const text = () => TEXT[document.documentElement.lang] || TEXT.hi;

  function showNotice(key) {
    noticeKey = key;
    notice.textContent = key ? text()[key] : '';
  }

  function applyLanguage() {
    nameInput.lang = messageInput.lang = document.documentElement.lang || 'hi';
    nameInput.placeholder = text().name;
    messageInput.placeholder = text().msg;
    nameInput.setAttribute('aria-label', text().name);
    messageInput.setAttribute('aria-label', text().msg);
    showNotice(noticeKey);
    render(wishes);
  }

  /* Keep only letters of the selected language. */
  const LETTERS = { en: /[A-Za-z\u00C0-\u024F]/, hi: /[\u0900-\u097F]/, pa: /[\u0A00-\u0A7F]/ };

  function clean(value) {
    const allowed = LETTERS[document.documentElement.lang] || LETTERS.hi;
    return value.replace(/[\p{L}\p{M}]/gu, (c) =>
      allowed.test(c) || /[\uFE00-\uFE0F\u20E3]/.test(c) ? c : '',
    );
  }

  function checkMessage() {
    const value = clean(messageInput.value);
    if (value !== messageInput.value) {
      messageInput.value = value;
      showNotice('only');
    } else if (noticeKey === 'only') {
      showNotice(null);
    }
  }

  /* ---------- Preview storage ---------- */
  function readLocal() {
    try {
      return JSON.parse(localStorage.getItem('wishes')) || [];
    } catch (e) {
      return [];
    }
  }

  function saveLocal(items) {
    try {
      localStorage.setItem('wishes', JSON.stringify(items));
    } catch (e) {
      /* storage blocked */
    }
  }

  /* ---------- List ---------- */
  function canDelete(wish) {
    if (!isLive) return true;
    const user = auth && auth.currentUser;
    if (!user) return false;
    const isHost = HOST_EMAIL && user.emailVerified && user.email === HOST_EMAIL.toLowerCase();
    return user.uid === wish.uid || isHost;
  }

  function deleteWish(wish, index) {
    if (!confirm(text().sure)) return;
    if (isLive) {
      db.collection('wishes')
        .doc(wish.id)
        .delete()
        .catch(() => showNotice('fail'));
      return;
    }
    const items = readLocal();
    items.splice(index, 1);
    saveLocal(items);
    render(items);
  }

  function createRow(wish, index) {
    const row = document.createElement('li');
    const author = document.createElement('b');
    const message = document.createElement('span');
    author.textContent = wish.name; // textContent keeps guest input safe
    message.textContent = wish.msg;
    row.append(author, message);

    if (canDelete(wish)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'wdel';
      button.title = text().del;
      button.setAttribute('aria-label', text().del);
      button.innerHTML = TRASH_ICON;
      button.onclick = () => deleteWish(wish, index);
      row.className = 'own';
      row.appendChild(button);
    }
    return row;
  }

  function render(items) {
    wishes = items;
    list.textContent = '';
    list.append(...items.map(createRow));
  }

  /* ---------- Sending ---------- */
  async function sendWish() {
    if (clean(messageInput.value) !== messageInput.value) return checkMessage();
    const wish = { name: nameInput.value.trim(), msg: messageInput.value.trim() };
    if (!wish.name || !wish.msg) return showNotice('empty');

    if (!isLive) {
      const items = [wish, ...readLocal()].slice(0, 100);
      saveLocal(items);
      render(items);
      messageInput.value = '';
      return showNotice(null);
    }

    sendButton.disabled = true;
    try {
      if (!auth.currentUser) await auth.signInAnonymously();
      wish.uid = auth.currentUser.uid;
      wish.time = firebase.firestore.FieldValue.serverTimestamp();
      await db.collection('wishes').add(wish);
      messageInput.value = '';
      showNotice('ok');
    } catch (error) {
      console.error(error);
      showNotice('fail');
    } finally {
      sendButton.disabled = false;
    }
  }

  function signInWithGoogle() {
    auth
      .signInWithPopup(new firebase.auth.GoogleAuthProvider())
      .then((result) => {
        nameInput.value = (result.user.displayName || '').slice(0, 60);
        showNotice(null);
        messageInput.focus();
      })
      .catch(() => showNotice('gfail'));
  }

  /* ---------- Start ---------- */
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  async function connectFirebase() {
    const base = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-';
    sendButton.disabled = true;
    try {
      await loadScript(base + 'app-compat.js');
      await Promise.all([
        loadScript(base + 'auth-compat.js'),
        loadScript(base + 'firestore-compat.js'),
      ]);
      firebase.initializeApp(FIREBASE_CONFIG);
      auth = firebase.auth();
      db = firebase.firestore();
      auth.onAuthStateChanged(() => render(wishes));
      sendButton.disabled = false;
      googleButton.hidden = false;
      db.collection('wishes')
        .orderBy('time', 'desc')
        .limit(100)
        .onSnapshot(
          (snapshot) => render(snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }))),
          () => showNotice('fail'),
        );
    } catch (error) {
      console.error(error);
      showNotice('fail');
    }
  }

  new MutationObserver(applyLanguage).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang'],
  });
  messageInput.addEventListener('input', (e) => {
    if (!e.isComposing) checkMessage();
  });
  messageInput.addEventListener('compositionend', checkMessage);
  sendButton.onclick = sendWish;
  googleButton.onclick = signInWithGoogle;
  applyLanguage();
  if (isLive) connectFirebase();
  else render(readLocal());
})();
