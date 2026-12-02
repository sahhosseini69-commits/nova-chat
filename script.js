const firebaseConfig = {
  apiKey: "AIzaSyCqIZyNIRoTODvqWF4VyiGNmPp6tDBC8SY",
  authDomain: "nova-chat-73222.firebaseapp.com",
  databaseURL: "https://nova-chat-73222-default-rtdb.firebaseio.com",
  projectId: "nova-chat-73222",
  storageBucket: "nova-chat-73222.firebasestorage.app",
  messagingSenderId: "695375523055",
  appId: "1:695375523055:web:360fa574c979791496bf1a",
  measurementId: "G-7N2F5FMECY"
};

const authScreen = document.getElementById('auth-screen');
const chatScreen = document.getElementById('chat-screen');
const registerForm = document.getElementById('register-form');
const authErrorEl = document.getElementById('auth-error');
const chatForm = document.getElementById('chat-form');
const messageInput = document.getElementById('message-input');
const chatMessages = document.getElementById('chat-messages');
const chatListEl = document.getElementById('chat-list');

let db = null;
let fb = null;
let firebaseReady = false;
let currentUser = null;
let activeRoomId = 'general';
let activeTargetUser = null;
let allUsersMap = {};
let unsubscribeMessages = null;

function showAuthError(msg) {
    authErrorEl.innerText = msg;
    authErrorEl.classList.remove('hidden');
}

function hideAuthError() {
    authErrorEl.classList.add('hidden');
}

function getPrivateRoomId(user1, user2) {
    return [user1.toLowerCase(), user2.toLowerCase()].sort().join('__');
}

async function initFirebase() {
    try {
        const [appMod, dbMod] = await Promise.all([
            import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
            import("https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js")
        ]);
        const app = appMod.initializeApp(firebaseConfig);
        db = dbMod.getDatabase(app);
        fb = dbMod;
        firebaseReady = true;

        const savedSession = localStorage.getItem('novaLiveSession');
        if (savedSession) {
            const parsed = JSON.parse(savedSession);
            const snap = await fb.get(fb.ref(db, `users/${parsed.key}`));
            if (snap.exists() && snap.val().password === parsed.password) {
                currentUser = snap.val();
                enterApp();
            } else {
                localStorage.removeItem('novaLiveSession');
            }
        }
    } catch (err) {
        console.error(err);
        showAuthError("خطا در اتصال به سرور گوگل (Firebase)! اتصال اینترنت یا فیلترشکن را بررسی کنید.");
    }
}

initFirebase();

registerForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    if (!firebaseReady) {
        showAuthError("در حال اتصال به سرور... چند ثانیه صبر کنید (در صورت عدم اتصال، فیلترشکن را بررسی کنید).");
        return;
    }

    const rawUsername = document.getElementById('username-input').value.trim().replace(/^@/, '');
    const userKey = rawUsername.toLowerCase();
    const password = document.getElementById('password-input').value;
    const submitBtn = document.getElementById('auth-submit-btn');

    if (!rawUsername || !password) return;
    submitBtn.disabled = true;

    try {
        const userRef = fb.ref(db, `users/${userKey}`);
        const snapshot = await fb.get(userRef);

        if (snapshot.exists()) {
            const userData = snapshot.val();
            if (userData.password === password) {
                hideAuthError();
                currentUser = userData;
                localStorage.setItem('novaLiveSession', JSON.stringify(currentUser));
                enterApp();
            } else {
                showAuthError(`نام کاربری @${userData.username} قبلاً ثبت شده و رمز عبور اشتباه است!`);
            }
        } else {
            hideAuthError();
            const newUser = {
                username: rawUsername,
                key: userKey,
                password: password,
                online: true
            };
            await fb.set(userRef, newUser);
            currentUser = newUser;
            localStorage.setItem('novaLiveSession', JSON.stringify(currentUser));
            enterApp();
        }
    } catch (err) {
        showAuthError("خطا در اتصال به دیتابیس! دسترسی Rules فایربیس را بررسی کنید.");
        console.error(err);
    } finally {
        submitBtn.disabled = false;
    }
});

function enterApp() {
    authScreen.classList.add('hidden');
    chatScreen.classList.remove('hidden');
    chatScreen.classList.remove('mobile-chat-open');

    document.getElementById('my-username').innerText = `@${currentUser.username}`;
    document.getElementById('my-avatar').innerText = currentUser.username.charAt(0).toUpperCase();

    const myStatusRef = fb.ref(db, `users/${currentUser.key}/online`);
    fb.set(myStatusRef, true);
    fb.onDisconnect(myStatusRef).set(false);

    fb.onValue(fb.ref(db, 'users'), (snapshot) => {
        allUsersMap = snapshot.val() || {};
        renderUsersList();
        updateActiveHeaderStatus();
    });

    selectRoom('general', null, false);
}

window.logout = async function() {
    if (currentUser && firebaseReady) {
        await fb.set(fb.ref(db, `users/${currentUser.key}/online`), false);
    }
    localStorage.removeItem('novaLiveSession');
    currentUser = null;
    if (unsubscribeMessages) unsubscribeMessages();
    chatScreen.classList.add('hidden');
    chatScreen.classList.remove('mobile-chat-open');
    authScreen.classList.remove('hidden');
    registerForm.reset();
};

window.backToChatList = function() {
    chatScreen.classList.remove('mobile-chat-open');
};

function renderUsersList(filterText = '') {
    chatListEl.innerHTML = '';

    const generalItem = document.createElement('div');
    generalItem.className = `chat-item ${activeRoomId === 'general' ? 'active' : ''}`;
    generalItem.onclick = () => selectRoom('general', null, true);
    generalItem.innerHTML = `
        <div class="avatar">#</div>
        <div class="chat-item-info">
            <div class="chat-item-top">
                <span class="chat-item-name">گروه عمومی نوا</span>
            </div>
            <div class="chat-item-preview">چت همگانی تمام کاربران</div>
        </div>
    `;
    chatListEl.appendChild(generalItem);

    Object.values(allUsersMap).forEach(user => {
        if (user.key === currentUser.key) return;
        if (filterText && !user.username.toLowerCase().includes(filterText.toLowerCase())) return;

        const roomId = getPrivateRoomId(currentUser.key, user.key);
        const isOnline = user.online === true;

        const item = document.createElement('div');
        item.className = `chat-item ${activeRoomId === roomId ? 'active' : ''}`;
        item.onclick = () => selectRoom(roomId, user, true);

        item.innerHTML = `
            <div class="avatar-wrapper">
                <div class="avatar">${user.username.charAt(0).toUpperCase()}</div>
                <span class="status-dot ${isOnline ? 'online' : 'offline'}"></span>
            </div>
            <div class="chat-item-info">
                <div class="chat-item-top">
                    <span class="chat-item-name" dir="ltr">@${user.username}</span>
                </div>
                <div class="chat-item-preview" style="color: ${isOnline ? '#10b981' : '#64748b'}">
                    ${isOnline ? 'آنلاین' : 'آفلاین'}
                </div>
            </div>
        `;
        chatListEl.appendChild(item);
    });
}

window.filterUsers = function() {
    const query = document.getElementById('search-chat').value;
    renderUsersList(query);
};

function updateActiveHeaderStatus() {
    if (!activeTargetUser) return;
    const freshUser = allUsersMap[activeTargetUser.key];
    if (freshUser) {
        const isOnline = freshUser.online === true;
        const statusEl = document.getElementById('active-chat-status');
        statusEl.innerText = isOnline ? '● آنلاین' : 'آفلاین';
        statusEl.style.color = isOnline ? '#10b981' : '#94a3b8';
    }
}

function selectRoom(roomId, targetUser, openMobileView = true) {
    activeRoomId = roomId;
    activeTargetUser = targetUser;

    if (openMobileView) {
        chatScreen.classList.add('mobile-chat-open');
    }

    if (roomId === 'general') {
        document.getElementById('active-chat-title').innerText = 'گروه عمومی نوا';
        document.getElementById('active-chat-avatar').innerText = '#';
        const statusEl = document.getElementById('active-chat-status');
        statusEl.innerText = 'گفتگوی زنده همه کاربران';
        statusEl.style.color = '#38bdf8';
    } else {
        document.getElementById('active-chat-title').innerText = `@${targetUser.username}`;
        document.getElementById('active-chat-avatar').innerText = targetUser.username.charAt(0).toUpperCase();
        updateActiveHeaderStatus();
    }

    renderUsersList(document.getElementById('search-chat').value);

    if (unsubscribeMessages) unsubscribeMessages();
    chatMessages.innerHTML = '';
    const renderedIds = new Set();
    let isInitialLoad = true;

    const messagesRef = fb.ref(db, `messages/${roomId}`);
    
    unsubscribeMessages = fb.onValue(messagesRef, (snapshot) => {
        const data = snapshot.val();
        if (!data) {
            chatMessages.innerHTML = '';
            renderedIds.clear();
            isInitialLoad = false;
            return;
        }

        let hasNewMessage = false;

        Object.entries(data).forEach(([msgId, msg]) => {
            if (renderedIds.has(msgId)) return;
            renderedIds.add(msgId);
            hasNewMessage = true;

            const isMine = msg.senderKey === currentUser.key;
            const msgDiv = document.createElement('div');
            msgDiv.className = `message ${isMine ? 'sent' : 'received'}`;

            if (isInitialLoad) {
                msgDiv.style.animation = 'none';
            }

            let contentHtml = '';
            if (!isMine) {
                contentHtml += `<span class="sender-name" dir="ltr">@${msg.senderName}</span>`;
            }
            if (msg.text) {
                contentHtml += `<p>${msg.text}</p>`;
            }
            if (msg.image) {
                contentHtml += `<img src="${msg.image}" alt="تصویر">`;
            }
            contentHtml += `<div class="msg-footer"><span>${msg.time}</span>${isMine ? '<span>✓✓</span>' : ''}</div>`;

            msgDiv.innerHTML = contentHtml;
            chatMessages.appendChild(msgDiv);
        });

        if (hasNewMessage) {
            chatMessages.scrollTo({
                top: chatMessages.scrollHeight,
                behavior: isInitialLoad ? 'auto' : 'smooth'
            });
        }

        isInitialLoad = false;
    });
}

function getCurrentTime() {
    return new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
}

chatForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const text = messageInput.value.trim();
    if (!text || !currentUser || !firebaseReady) return;

    messageInput.value = '';
    document.getElementById('emoji-picker').classList.add('hidden');

    await fb.push(fb.ref(db, `messages/${activeRoomId}`), {
        text: text,
        senderKey: currentUser.key,
        senderName: currentUser.username,
        time: getCurrentTime(),
        timestamp: fb.serverTimestamp()
    });
});

window.sendImage = function(event) {
    const file = event.target.files[0];
    if (!file || !currentUser || !firebaseReady) return;

    const reader = new FileReader();
    reader.onload = async function(e) {
        await fb.push(fb.ref(db, `messages/${activeRoomId}`), {
            image: e.target.result,
            senderKey: currentUser.key,
            senderName: currentUser.username,
            time: getCurrentTime(),
            timestamp: fb.serverTimestamp()
        });
    };
    reader.readAsDataURL(file);
    event.target.value = '';
};

window.toggleEmojiPicker = function() {
    document.getElementById('emoji-picker').classList.toggle('hidden');
};

window.insertEmoji = function(emoji) {
    messageInput.value += emoji;
    messageInput.focus();
};

window.openNewChatModal = function() {
    document.getElementById('new-chat-modal').classList.remove('hidden');
    document.getElementById('modal-error').classList.add('hidden');
    document.getElementById('new-contact-input').focus();
};

window.closeNewChatModal = function() {
    document.getElementById('new-chat-modal').classList.add('hidden');
    document.getElementById('new-contact-input').value = '';
};

window.findAndStartChat = function() {
    const raw = document.getElementById('new-contact-input').value.trim().replace(/^@/, '');
    const targetKey = raw.toLowerCase();
    const modalError = document.getElementById('modal-error');

    if (!targetKey) return;
    if (targetKey === currentUser.key) {
        modalError.innerText = "نمی‌توانید با نام کاربری خودتان چت کنید!";
        modalError.classList.remove('hidden');
        return;
    }

    if (allUsersMap[targetKey]) {
        closeNewChatModal();
        const roomId = getPrivateRoomId(currentUser.key, targetKey);
        selectRoom(roomId, allUsersMap[targetKey], true);
    } else {
        modalError.innerText = `کاربری با نام @${raw} هنوز ثبت‌نام نکرده است.`;
        modalError.classList.remove('hidden');
    }
};