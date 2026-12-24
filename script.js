const firebaseConfig = {
    apiKey: "AIzaSyCqIZyNIRoTODvqWF4VyiGNmPp6tDBC8SY",
    authDomain: "nova-chat-73222.firebaseapp.com",
    databaseURL: ['https:', '', 'nova-chat-73222-default-rtdb.firebaseio.com'].join('/'),
    projectId: "nova-chat-73222",
    storageBucket: "nova-chat-73222.firebasestorage.app",
    messagingSenderId: "695375523055",
    appId: "1:695375523055:web:360fa574c979791496bf1a",
    measurementId: "G-7N2F5FMECY"
};

const SYNTHETIC_EMAIL_DOMAIN = 'users.novachat.app';
const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/;
const GROUP_CODE_REGEX = /^[A-Z0-9]{6,10}$/;
const URL_REGEX = /(https?:\/\/[^\s<>]+)/gi;
const AVATAR_COLOR_KEYS = ['default', 'emerald', 'sunset', 'rose', 'gold', 'cyan'];
const REACTION_OPTIONS = [
    { key: 'heart', emoji: '❤️' },
    { key: 'laugh', emoji: '😂' },
    { key: 'fire', emoji: '🔥' },
    { key: 'like', emoji: '👍' },
    { key: 'wow', emoji: '😮' },
    { key: 'pray', emoji: '🙏' }
];
const BASE_PAGE_TITLE = 'نوا چت | پیام‌رسان آنلاین';
const LANG_STORAGE_KEY = 'novaLanguage';
let currentLang = 'fa';
try {
    const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
    if (savedLang === 'en' || savedLang === 'fa') currentLang = savedLang;
} catch (_) {}

const I18N = {
    fa: {
        pageTitle: 'نوا چت | پیام‌رسان آنلاین',
        appName: 'نوا چت',
        authWelcome: 'خوش آمدید',
        authSubtitle: 'برای ادامه، نام کاربری و رمز عبور خود را وارد کنید',
        usernameLabel: 'نام کاربری',
        passwordLabel: 'رمز عبور',
        authSubmit: 'ورود به نوا چت',
        authHint: 'حساب ندارید؟ با اولین ورود به‌صورت خودکار ساخته می‌شود.',
        chatsSection: 'گفتگوها، گروه‌ها و مخاطبین',
        searchInChatPlaceholder: 'جستجو در پیام‌های این گفتگو...',
        messagePlaceholder: 'پیام خود را بنویسید...',
        editingMessage: 'در حال ویرایش پیام',
        recordingVoice: 'در حال ضبط ویس...',
        unblock: 'رفع بلاک',
        settingsTitle: 'تنظیمات',
        editProfile: 'ویرایش پروفایل',
        settingsAccountGroup: 'حساب کاربری',
        editProfileSub: 'عکس، نام نمایشی، بیوگرافی و رنگ آواتار',
        newChatWithUsername: 'شروع چت جدید با یوزرنیم',
        newChatWithUsernameSub: 'پیدا کردن مخاطب جدید با آیدی',
        savedMessages: 'پیام‌های ذخیره‌شده',
        savedMessagesSub: 'یادداشت‌ها و فایل‌های شخصی',
        savedMessagesPreview: 'فضای شخصی برای ذخیره پیام و فایل',
        savedMessagesStatus: 'فضای شخصی شما (فقط خودتان می‌بینید)',
        settingsAppearanceGroup: 'تنظیمات گفتگو و ظاهر',
        bubbleColor: 'رنگ حباب پیام‌ها',
        fontSize: 'اندازه متن پیام‌ها',
        fontSmall: 'کوچک',
        fontNormal: 'عادی',
        fontLarge: 'بزرگ',
        languageTitle: 'زبان برنامه',
        settingsPrivacyGroup: 'اعلان‌ها و حریم خصوصی',
        pushNotifications: 'اعلان‌های پوش (نوتیفیکیشن)',
        blockedUsers: 'کاربران بلاک‌شده',
        logoutAccount: 'خروج از حساب کاربری',
        myProfile: 'پروفایل من',
        choosePhoto: 'انتخاب عکس',
        removePhoto: 'حذف عکس',
        avatarColorLabel: 'رنگ آواتار (در نبود عکس)',
        displayNameLabel: 'نام نمایشی (اختیاری)',
        displayNamePlaceholder: 'مثلاً: امیرحسین',
        bioLabel: 'بیوگرافی کوتاه (اختیاری)',
        bioPlaceholder: 'درباره خودت یک خط بنویس...',
        cancel: 'انصراف',
        saveChanges: 'ذخیره تغییرات',
        privateGroups: 'گروه‌های خصوصی',
        groupModalSubtitle: 'گروه جدید بسازید یا با کد دعوت عضو شوید',
        createGroup: 'ساخت گروه',
        joinWithCode: 'عضویت با کد',
        groupNameLabel: 'نام گروه',
        groupNamePlaceholder: 'مثلاً: گروه رفقا',
        groupDescLabel: 'توضیحات گروه (اختیاری)',
        groupDescPlaceholder: 'موضوع این گروه چیست؟',
        inviteCodeLabel: 'کد دعوت گروه',
        joinGroup: 'عضویت در گروه',
        groupInviteHint: 'کد دعوت به گروه (برای دوستانت بفرست)',
        copyCode: 'کپی کد',
        groupMembers: 'اعضای گروه',
        editGroupBtn: 'ویرایش نام و پروفایل گروه',
        leaveGroup: 'خروج از گروه',
        close: 'بستن',
        editGroupTitle: 'ویرایش گروه',
        editGroupSubtitle: 'نام، توضیحات و عکس پروفایل گروه را تغییر دهید',
        groupAvatarColorLabel: 'رنگ آواتار گروه (در نبود عکس)',
        removeContact: 'حذف از لیست مخاطبین',
        newChatTitle: 'شروع چت جدید',
        newChatSubtitle: 'نام کاربری مخاطب را وارد کنید',
        newContactPlaceholder: 'مثلاً: ali یا @ali',
        startChat: 'شروع چت',
        forwardTitle: 'فوروارد پیام',
        forwardSubtitle: 'مقصد ارسال پیام را انتخاب کنید',
        forwardSearchPlaceholder: 'جستجوی مخاطب یا گروه...',
        deleteTitle: 'حذف پیام',
        deleteConfirmText: 'آیا مطمئن هستید این پیام برای همه حذف شود؟',
        deleteMsg: 'حذف پیام',
        onlineDot: '● آنلاین',
        connectingDot: '● در حال اتصال...',
        online: 'آنلاین',
        offline: 'آفلاین',
        youPrefix: 'شما: ',
        blockedLabel: 'بلاک‌شده',
        privateGroup: 'گروه خصوصی',
        memberWord: 'عضو',
        creatorBadge: 'سازنده',
        kickBtn: 'حذف',
        today: 'امروز',
        yesterday: 'دیروز',
        edited: 'ویرایش‌شده',
        seen: 'دیده شد',
        sent: 'ارسال شد',
        replyMenu: 'پاسخ (ریپلای)',
        copyMenu: 'کپی متن پیام',
        forwardMenu: 'فوروارد پیام',
        pinMenu: 'پین کردن پیام',
        editMenu: 'ویرایش پیام',
        deleteMenu: 'حذف پیام',
        forwardedFrom: '↪ فوروارد شده از ',
        pinnedMsg: 'پیام پین‌شده',
        replyToPrefix: 'پاسخ به ',
        noBio: 'بیوگرافی ثبت نشده است',
        noGroupDesc: 'توضیحاتی برای این گروه ثبت نشده است.',
        pushActive: 'فعال است',
        pushDenied: 'مسدود شده (از تنظیمات مرورگر فعال کنید)',
        pushPrompt: 'غیرفعال • برای فعال‌سازی بزنید',
        pushUnsupported: 'در این مرورگر پشتیبانی نمی‌شود',
        noBlockedUsers: 'هیچ کاربری بلاک نشده است.',
        userCountSuffix: ' کاربر',
        blockUser: 'بلاک کردن کاربر',
        unblockUser: 'رفع بلاک کاربر',
        youBlockedUser: 'شما این کاربر را بلاک کرده‌اید.',
        cannotSendBlocked: 'امکان ارسال پیام به این کاربر وجود ندارد.',
        emptySaved: 'یادداشت‌ها، تصاویر، ویس‌ها یا پیام‌های فورواردشده خود را اینجا ذخیره کنید!',
        emptyChat: 'هنوز پیامی در این گفتگو ثبت نشده است. اولین پیام را ارسال کنید!',
        loadingMsgs: 'در حال بارگذاری پیام‌ها...',
        copiedNotice: 'متن پیام کپی شد.',
        restoringSession: 'در حال ورود خودکار به حساب...',
        emptyContactsHint: 'برای چت خصوصی از تنظیمات «شروع چت جدید» را بزنید یا از آیکون بالا گروه بسازید.',
        typingOne: ' در حال نوشتن است...',
        typingTwo: ' در حال نوشتن هستند...',
        typingManySuffix: ' نفر در حال نوشتن هستند...',
        photoLabel: '📷 تصویر',
        voiceLabel: '🎤 پیام صوتی',
        inviteCodePrefix: 'کد دعوت: ',
        typingShort: 'در حال نوشتن...',
        pinChat: 'پین کردن چت',
        unpinChat: 'برداشتن پین چت',
        sending: 'در حال ارسال...',
        sendFailed: 'ارسال ناموفق',
        appThemeTitle: 'تم کلی برنامه',
        themeTgNight: 'شب تلگرام',
        themeTgArctic: 'آبی قطبی',
        themeTgEmerald: 'زمردی',
        themeTgAmethyst: 'بنفش نئون',
        themeTgRose: 'رز غروب',
        themeTgAmber: 'طلایی شب',
        themeTgOled: 'مشکی OLED',
        themeTgDay: 'روز تلگرام',
        reconnectingServer: 'در حال اتصال مجدد به سرور...',
        retryBtn: 'تلاش مجدد',
        connFailedRetry: 'اتصال به سرور برقرار نشد. اینترنت یا فیلترشکن را بررسی کنید.',
        firebaseConnFailed: 'اتصال به سرور گوگل (Firebase) برقرار نشد. اینترنت یا فیلترشکن را بررسی کنید.',
        passcodeLock: 'قفل رمز ۴ رقمی',
        passcodeEnabled: 'فعال است',
        passcodeDisabled: 'غیرفعال • برای فعال‌سازی بزنید',
        passcodeManageSub: 'قفل رمز ۴ رقمی برای این دستگاه فعال است',
        passcodeChange: 'تغییر رمز ۴ رقمی',
        passcodeLockNow: 'قفل کردن همین الان',
        passcodeDisable: 'غیرفعال کردن قفل رمز',
        passcodeSetTitle: 'ساخت رمز ۴ رقمی',
        passcodeSetSub: 'یک رمز ۴ رقمی دلخواه وارد کنید',
        passcodeConfirmSub: 'رمز ۴ رقمی را دوباره تکرار کنید',
        passcodeVerifyCurrentSub: 'ابتدا رمز فعلی را وارد کنید',
        passcodeNewSub: 'رمز ۴ رقمی جدید را وارد کنید',
        passcodeEnterTitle: 'رمز نوا چت را وارد کنید',
        passcodeEnterSub: 'برای باز کردن قفل، رمز ۴ رقمی خود را وارد کنید',
        passcodeForgotLogout: 'رمز را فراموش کردید؟ خروج از حساب',
        passcodeWrong: 'رمز واردشده اشتباه است.',
        passcodeMismatch: 'رمزها با هم مطابقت ندارند. دوباره تلاش کنید.',
        passcodeSavedNotice: 'قفل رمز ۴ رقمی با موفقیت فعال شد.',
        passcodeChangedNotice: 'رمز ۴ رقمی با موفقیت تغییر کرد.',
        passcodeDisabledNotice: 'قفل رمز ۴ رقمی غیرفعال شد.',
        selectMenu: 'انتخاب پیام',
        selectedCountSuffix: ' انتخاب‌شده',
        forwardSelected: 'فوروارد',
        deleteSelected: 'حذف',
        sharedMediaTitle: 'رسانه‌ها و لینک‌های مشترک',
        sharedPhotosTab: 'تصاویر',
        sharedLinksTab: 'لینک‌ها',
        noSharedPhotos: 'هنوز تصویری در این گفتگو ارسال نشده است.',
        noSharedLinks: 'هنوز لینکی در این گفتگو ارسال نشده است.',
        sendPhotoTitle: 'ارسال تصویر',
        captionPlaceholder: 'افزودن توضیح (کپشن) اختیاری...',
        sendPhotoBtn: 'ارسال تصویر',
        wallpaperTitle: 'پس‌زمینه چت',
        wallpaperUpload: 'عکس دلخواه',
        wallpaperRemove: 'حذف',
        wpNone: 'پیش‌فرض تم',
        wpTgSilk: 'ابریشم تلگرام',
        wpAuroraFlow: 'شفق متحرک',
        wpStarfield: 'کهکشان زنده',
        wpOceanPulse: 'امواج اقیانوس',
        wpNeonMesh: 'شبکه نئونی',
        wpFireflies: 'کرم شب‌تاب',
        wallpaperDim: 'تیرگی پس‌زمینه',
        chatSoundsTitle: 'افکت صوتی پیام‌ها',
        chatSoundsSub: 'صدای ملایم ارسال و دریافت',
        hapticsTitle: 'ویبره لمسی (موبایل)',
        hapticsSub: 'لرزش ریز هنگام ریپلای و واکنش',
        wallpaperSavedNotice: 'پس‌زمینه چت ذخیره شد.',
        multiDeletedNotice: 'پیام‌های انتخاب‌شده حذف شدند.',
        multiForwardedNotice: 'پیام‌های انتخاب‌شده فوروارد شدند.'
    },
    en: {
        pageTitle: 'Nova Chat | Online Messenger',
        appName: 'Nova Chat',
        authWelcome: 'Welcome',
        authSubtitle: 'Enter your username and password to continue',
        usernameLabel: 'Username',
        passwordLabel: 'Password',
        authSubmit: 'Sign in to Nova Chat',
        authHint: 'New here? Your account will be created automatically on first sign in.',
        chatsSection: 'Chats, Groups & Contacts',
        searchInChatPlaceholder: 'Search messages in this chat...',
        messagePlaceholder: 'Write a message...',
        editingMessage: 'Editing message',
        recordingVoice: 'Recording voice...',
        unblock: 'Unblock',
        settingsTitle: 'Settings',
        editProfile: 'Edit Profile',
        settingsAccountGroup: 'Account',
        editProfileSub: 'Photo, display name, bio & avatar color',
        newChatWithUsername: 'New Chat by Username',
        newChatWithUsernameSub: 'Find a new contact by @username',
        savedMessages: 'Saved Messages',
        savedMessagesSub: 'Personal notes & files',
        savedMessagesPreview: 'Personal space for notes and files',
        savedMessagesStatus: 'Your personal space (only visible to you)',
        settingsAppearanceGroup: 'Chat & Appearance',
        bubbleColor: 'Message Bubble Color',
        fontSize: 'Message Text Size',
        fontSmall: 'Small',
        fontNormal: 'Normal',
        fontLarge: 'Large',
        languageTitle: 'Language',
        settingsPrivacyGroup: 'Notifications & Privacy',
        pushNotifications: 'Push Notifications',
        blockedUsers: 'Blocked Users',
        logoutAccount: 'Log Out',
        myProfile: 'My Profile',
        choosePhoto: 'Choose Photo',
        removePhoto: 'Remove Photo',
        avatarColorLabel: 'Avatar Color (when no photo)',
        displayNameLabel: 'Display Name (optional)',
        displayNamePlaceholder: 'e.g. Amir',
        bioLabel: 'Short Bio (optional)',
        bioPlaceholder: 'Write a short line about yourself...',
        cancel: 'Cancel',
        saveChanges: 'Save Changes',
        privateGroups: 'Private Groups',
        groupModalSubtitle: 'Create a new group or join with an invite code',
        createGroup: 'Create Group',
        joinWithCode: 'Join with Code',
        groupNameLabel: 'Group Name',
        groupNamePlaceholder: 'e.g. Friends Group',
        groupDescLabel: 'Group Description (optional)',
        groupDescPlaceholder: 'What is this group about?',
        inviteCodeLabel: 'Group Invite Code',
        joinGroup: 'Join Group',
        groupInviteHint: 'Group invite code (share with friends)',
        copyCode: 'Copy Code',
        groupMembers: 'Group Members',
        editGroupBtn: 'Edit Group Name & Photo',
        leaveGroup: 'Leave Group',
        close: 'Close',
        editGroupTitle: 'Edit Group',
        editGroupSubtitle: 'Update group name, description & photo',
        groupAvatarColorLabel: 'Group Avatar Color (when no photo)',
        removeContact: 'Remove from Contacts',
        newChatTitle: 'Start New Chat',
        newChatSubtitle: 'Enter the contact username',
        newContactPlaceholder: 'e.g. ali or @ali',
        startChat: 'Start Chat',
        forwardTitle: 'Forward Message',
        forwardSubtitle: 'Select a destination chat',
        forwardSearchPlaceholder: 'Search contact or group...',
        deleteTitle: 'Delete Message',
        deleteConfirmText: 'Are you sure you want to delete this message for everyone?',
        deleteMsg: 'Delete Message',
        onlineDot: '● Online',
        connectingDot: '● Connecting...',
        online: 'Online',
        offline: 'Offline',
        youPrefix: 'You: ',
        blockedLabel: 'Blocked',
        privateGroup: 'Private Group',
        memberWord: 'members',
        creatorBadge: 'Creator',
        kickBtn: 'Remove',
        today: 'Today',
        yesterday: 'Yesterday',
        edited: 'edited',
        seen: 'Seen',
        sent: 'Sent',
        replyMenu: 'Reply',
        copyMenu: 'Copy Text',
        forwardMenu: 'Forward',
        pinMenu: 'Pin Message',
        editMenu: 'Edit Message',
        deleteMenu: 'Delete Message',
        forwardedFrom: '↪ Forwarded from ',
        pinnedMsg: 'Pinned Message',
        replyToPrefix: 'Reply to ',
        noBio: 'No bio set yet',
        noGroupDesc: 'No description for this group.',
        pushActive: 'Enabled',
        pushDenied: 'Blocked (enable in browser settings)',
        pushPrompt: 'Disabled • Tap to enable',
        pushUnsupported: 'Not supported in this browser',
        noBlockedUsers: 'No blocked users.',
        userCountSuffix: ' users',
        blockUser: 'Block User',
        unblockUser: 'Unblock User',
        youBlockedUser: 'You have blocked this user.',
        cannotSendBlocked: 'You cannot send messages to this user.',
        emptySaved: 'Save your notes, photos, voice messages, or forwarded messages here!',
        emptyChat: 'No messages yet. Send the first message!',
        loadingMsgs: 'Loading messages...',
        copiedNotice: 'Message text copied.',
        restoringSession: 'Signing you back in...',
        emptyContactsHint: 'Open Settings -> New Chat to message someone, or create a group above.',
        typingOne: ' is typing...',
        typingTwo: ' are typing...',
        typingManySuffix: ' people are typing...',
        photoLabel: '📷 Photo',
        voiceLabel: '🎤 Voice message',
        inviteCodePrefix: 'Invite code: ',
        typingShort: 'typing...',
        pinChat: 'Pin chat',
        unpinChat: 'Unpin chat',
        sending: 'Sending...',
        sendFailed: 'Failed to send',
        appThemeTitle: 'App Theme',
        themeTgNight: 'TG Night',
        themeTgArctic: 'Arctic Blue',
        themeTgEmerald: 'Emerald',
        themeTgAmethyst: 'Amethyst',
        themeTgRose: 'Sunset Rose',
        themeTgAmber: 'Golden',
        themeTgOled: 'Pure OLED',
        themeTgDay: 'TG Day',
        reconnectingServer: 'Reconnecting to server...',
        retryBtn: 'Try Again',
        connFailedRetry: 'Could not connect to server. Check your internet or VPN.',
        firebaseConnFailed: 'Could not connect to Firebase. Check your internet or VPN.',
        passcodeLock: '4-Digit Passcode Lock',
        passcodeEnabled: 'Enabled',
        passcodeDisabled: 'Disabled • Tap to set up',
        passcodeManageSub: 'Passcode lock is active on this device',
        passcodeChange: 'Change Passcode',
        passcodeLockNow: 'Lock Now',
        passcodeDisable: 'Turn Off Passcode',
        passcodeSetTitle: 'Set 4-Digit Passcode',
        passcodeSetSub: 'Enter a 4-digit passcode',
        passcodeConfirmSub: 'Re-enter your 4-digit passcode',
        passcodeVerifyCurrentSub: 'Enter your current passcode first',
        passcodeNewSub: 'Enter your new 4-digit passcode',
        passcodeEnterTitle: 'Enter Nova Chat Passcode',
        passcodeEnterSub: 'Enter your 4-digit passcode to unlock',
        passcodeForgotLogout: 'Forgot passcode? Log out',
        passcodeWrong: 'Incorrect passcode.',
        passcodeMismatch: 'Passcodes do not match. Try again.',
        passcodeSavedNotice: '4-digit passcode lock enabled.',
        passcodeChangedNotice: 'Passcode updated successfully.',
        passcodeDisabledNotice: 'Passcode lock turned off.',
        selectMenu: 'Select',
        selectedCountSuffix: ' selected',
        forwardSelected: 'Forward',
        deleteSelected: 'Delete',
        sharedMediaTitle: 'Shared Media & Links',
        sharedPhotosTab: 'Photos',
        sharedLinksTab: 'Links',
        noSharedPhotos: 'No photos shared in this chat yet.',
        noSharedLinks: 'No links shared in this chat yet.',
        sendPhotoTitle: 'Send Photo',
        captionPlaceholder: 'Add an optional caption...',
        sendPhotoBtn: 'Send Photo',
        wallpaperTitle: 'Chat Wallpaper',
        wallpaperUpload: 'Custom Photo',
        wallpaperRemove: 'Remove',
        wpNone: 'Theme Default',
        wpTgSilk: 'TG Silk',
        wpAuroraFlow: 'Live Aurora',
        wpStarfield: 'Starfield',
        wpOceanPulse: 'Ocean Waves',
        wpNeonMesh: 'Neon Grid',
        wpFireflies: 'Fireflies',
        wallpaperDim: 'Wallpaper Dimness',
        chatSoundsTitle: 'Chat Sound Effects',
        chatSoundsSub: 'Soft sound on send & receive',
        hapticsTitle: 'Haptic Feedback',
        hapticsSub: 'Light vibration on reply & reactions',
        wallpaperSavedNotice: 'Chat wallpaper updated.',
        multiDeletedNotice: 'Selected messages deleted.',
        multiForwardedNotice: 'Selected messages forwarded.'
    }
};

function isEnglish() {
    return currentLang === 'en';
}

function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.fa[key] || key;
}

function formatNum(n) {
    return Number(n || 0).toLocaleString(isEnglish() ? 'en-US' : 'fa-IR');
}
const MIN_PASSWORD_LENGTH = 6;
const MAX_MESSAGE_LENGTH = 4000;
const MESSAGES_PAGE_SIZE = 100;
const MAX_RAW_IMAGE_BYTES = 15 * 1024 * 1024;
const MAX_IMAGE_DATA_URL_LENGTH = 750000;
const MAX_AVATAR_DATA_URL_LENGTH = 100000;
const MAX_VOICE_SECONDS = 20;
const MAX_AUDIO_DATA_URL_LENGTH = 900000;
const SEARCH_DEBOUNCE_MS = 400;
const TYPING_TIMEOUT_MS = 2600;
const PUSH_WORKER_URL = 'https://nova-push.sah-hosseini-69.workers.dev';
const FCM_VAPID_KEY = 'BKd2l9J3YWjc1E5JfNFjZp5ERzxUJQNHkJqwpkEmQXZAKYXzHTylr_SU3A1t-ZoZLXI1ibDmhkarB6flNViJOEo';

const authScreen = document.getElementById('auth-screen');
const chatScreen = document.getElementById('chat-screen');
const registerForm = document.getElementById('register-form');
const authErrorEl = document.getElementById('auth-error');
const authSubmitBtn = document.getElementById('auth-submit-btn');
const chatForm = document.getElementById('chat-form');
const chatMain = document.getElementById('chat-main');
const messageInput = document.getElementById('message-input');
const chatMessages = document.getElementById('chat-messages');
const chatListEl = document.getElementById('chat-list');
const searchChatInput = document.getElementById('search-chat');
const emojiPicker = document.getElementById('emoji-picker');
const myStatusEl = document.querySelector('.my-profile .online-text');
const sectionLabelEl = document.querySelector('.section-label');
const activeChatInfoEl = document.getElementById('active-chat-info');
const lightboxEl = document.getElementById('image-lightbox');
const lightboxImgEl = document.getElementById('lightbox-img');
const editBannerEl = document.getElementById('edit-banner');
const editBannerPreviewEl = document.getElementById('edit-banner-preview');
const replyBannerEl = document.getElementById('reply-banner');
const replyBannerTitleEl = document.getElementById('reply-banner-title');
const replyBannerPreviewEl = document.getElementById('reply-banner-preview');
const pinnedBannerEl = document.getElementById('pinned-banner');
const pinnedBannerTitleEl = document.getElementById('pinned-banner-title');
const pinnedBannerPreviewEl = document.getElementById('pinned-banner-preview');
const unpinBannerBtnEl = document.getElementById('unpin-banner-btn');
const typingIndicatorEl = document.getElementById('typing-indicator');
const typingIndicatorTextEl = document.getElementById('typing-indicator-text');
const blockedBannerEl = document.getElementById('blocked-banner');
const blockedBannerTextEl = document.getElementById('blocked-banner-text');
const unblockBannerBtnEl = document.getElementById('unblock-banner-btn');
const voiceRecordBarEl = document.getElementById('voice-record-bar');
const voiceRecordTimerEl = document.getElementById('voice-record-timer');
const chatSearchBarEl = document.getElementById('chat-search-bar');
const chatSearchInputEl = document.getElementById('chat-search-input');
const chatSearchCountEl = document.getElementById('chat-search-count');
const sendBtnEl = document.getElementById('send-btn');
const sendIconEl = document.getElementById('send-icon');
const saveEditIconEl = document.getElementById('save-edit-icon');
const deleteModalEl = document.getElementById('delete-msg-modal');
const confirmDeleteBtnEl = document.getElementById('confirm-delete-btn');
const settingsModalEl = document.getElementById('settings-modal');
const profileModalEl = document.getElementById('profile-modal');
const viewProfileModalEl = document.getElementById('view-profile-modal');
const groupModalEl = document.getElementById('group-modal');
const groupInfoModalEl = document.getElementById('group-info-modal');
const editGroupModalEl = document.getElementById('edit-group-modal');
const forwardModalEl = document.getElementById('forward-modal');
const scrollBottomBtnEl = document.getElementById('scroll-bottom-btn');
const scrollBottomBadgeEl = document.getElementById('scroll-bottom-badge');
const passcodeModalEl = document.getElementById('passcode-modal');
const passcodeLockScreenEl = document.getElementById('passcode-lock-screen');
const multiSelectBarEl = document.getElementById('multi-select-bar');
const multiSelectCountEl = document.getElementById('multi-select-count');
const multiForwardBtnEl = document.getElementById('multi-forward-btn');
const multiDeleteBtnEl = document.getElementById('multi-delete-btn');
const mentionPopupEl = document.getElementById('mention-popup');
const imagePreviewModalEl = document.getElementById('image-preview-modal');
const imagePreviewImgEl = document.getElementById('image-preview-img');
const imageCaptionInputEl = document.getElementById('image-caption-input');

let firebaseApp = null;
let db = null;
let auth = null;
let fb = null;
let authMod = null;
let firebaseReady = false;
let messaging = null;
let msgMod = null;
let currentFcmToken = null;

let currentUser = null;
let activeRoomId = '';
let activeTargetUser = null;

let contactsMap = {};
let contactProfilesMap = {};
const contactStatusUnsubs = new Map();
let contactReadStatusMap = {};
const contactReadStatusUnsubs = new Map();
let roomTypingMap = {};
const roomTypingUnsubs = new Map();
const PINNED_CHATS_STORAGE_KEY = 'novaPinnedChats';
let pinnedChatIds = new Set();
try {
    const rawPinned = JSON.parse(localStorage.getItem(PINNED_CHATS_STORAGE_KEY) || '[]');
    if (Array.isArray(rawPinned)) pinnedChatIds = new Set(rawPinned.filter((id) => typeof id === 'string'));
} catch (_) {}

function savePinnedChats() {
    try {
        localStorage.setItem(PINNED_CHATS_STORAGE_KEY, JSON.stringify(Array.from(pinnedChatIds)));
    } catch (_) {}
}

function isChatPinned(roomId) {
    return Boolean(roomId && pinnedChatIds.has(roomId));
}

function togglePinChat(roomId) {
    if (!roomId) return;
    if (pinnedChatIds.has(roomId)) {
        pinnedChatIds.delete(roomId);
    } else {
        pinnedChatIds.add(roomId);
    }
    savePinnedChats();
    renderUsersList(searchChatInput?.value || '');
}

function createPinIconSvg(size = 14) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.1');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const p1 = document.createElementNS(svgNS, 'path');
    p1.setAttribute('d', 'M12 17v5');
    const p2 = document.createElementNS(svgNS, 'path');
    p2.setAttribute('d', 'M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z');
    svg.append(p1, p2);
    return svg;
}

function getRoomActiveTypers(roomId) {
    if (!roomId || !currentUser) return [];
    const map = roomTypingMap[roomId];
    if (!map || typeof map !== 'object') return [];
    const now = Date.now();
    return Object.entries(map)
        .filter(([uid, info]) => {
            if (!uid || uid === currentUser.uid || !info || typeof info.username !== 'string') return false;
            if (blockedUsersMap[uid]) return false;
            if (typeof info.timestamp === 'number' && now - info.timestamp > 8000) return false;
            return true;
        })
        .map(([, info]) => info.username);
}

function createChatListTypingElement(isGroup, typers) {
    const wrap = document.createElement('span');
    wrap.className = 'chat-item-typing';

    const dots = document.createElement('span');
    dots.className = 'chat-list-typing-dots';
    dots.setAttribute('aria-hidden', 'true');
    dots.append(document.createElement('i'), document.createElement('i'), document.createElement('i'));

    const text = document.createElement('span');
    if (isGroup && typers.length === 1) {
        text.textContent = `${typers[0]}${t('typingOne')}`;
    } else if (isGroup && typers.length > 1) {
        text.textContent = `${formatNum(typers.length)}${t('typingManySuffix')}`;
    } else {
        text.textContent = t('typingShort');
    }

    wrap.append(dots, text);
    return wrap;
}

function syncRoomTypingListener(roomId) {
    if (!roomId || !firebaseReady || !db || roomTypingUnsubs.has(roomId)) return;
    const unsub = fb.onValue(
        fb.ref(db, `typing/${roomId}`),
        (snap) => {
            if (!currentUser) return;
            roomTypingMap[roomId] = snap.val() || {};
            renderUsersList(searchChatInput?.value || '');
        },
        () => {}
    );
    roomTypingUnsubs.set(roomId, unsub);
}

function clearRoomTypingListeners() {
    roomTypingUnsubs.forEach((unsub) => {
        try {
            unsub();
        } catch (_) {}
    });
    roomTypingUnsubs.clear();
    roomTypingMap = {};
}
const senderProfilesCache = new Map();
const pendingSenderProfileFetches = new Set();

let userGroupsMap = {};
let groupDetailsMap = {};
const groupUnsubs = new Map();

let blockedUsersMap = {};
let isBlockedByTarget = false;

let remoteSearchState = { query: '', status: 'idle', user: null };
let searchDebounceTimer = null;
let searchRequestToken = 0;

let unsubscribeContacts = null;
let unsubscribeUserGroups = null;
let unsubscribeBlocked = null;
let unsubscribeBlockedByTarget = null;
let unsubscribeConnected = null;
let unsubscribeMyProfile = null;
let unsubscribeReactions = null;
let unsubscribeReadStatus = null;
let unsubscribeTyping = null;
let unsubscribePinned = null;
let messageUnsubs = [];
let activeRoomToken = 0;

const messageElements = new Map();
const messagesData = new Map();
const roomMessagesCache = new Map();
const roomReactionsCache = new Map();
const roomPinnedCache = new Map();
let roomReactionsMap = {};
let openMessageMenuMsgId = null;
let targetLastReadTs = 0;
let currentPinnedMessage = null;
let unseenBelowCount = 0;
let lastScrollBtnVisible = false;
let lastScrollBadgeText = '';
let passcodeUnlockedThisSession = false;
let multiSelectActive = false;
const selectedMsgIds = new Set();
let forwardingBatchIds = [];
let pendingPreviewImageDataUrl = null;

let typingStopTimer = null;
let typingActiveRoomId = null;

let chatSearchMatches = [];
let chatSearchIndex = -1;

let editingMessageId = null;
let replyingToMessage = null;
let pendingDeleteMsgId = null;
let forwardingMsgId = null;

let draftAvatarDataUrl = null;
let draftAvatarColor = 'default';

let draftGroupAvatarDataUrl = null;
let draftGroupAvatarColor = 'emerald';

let mediaRecorder = null;
let voiceStream = null;
let voiceChunks = [];
let voiceTimerInterval = null;
let voiceStartTime = 0;
let voiceCanceled = false;
let voiceRoomAtStart = null;
let voiceTargetAtStart = null;
let isStartingVoice = false;
let activeVoicePlayer = null;
const VOICE_SPEEDS = [1, 1.5, 2];
let globalVoiceSpeedIndex = 0;

let authFlowActive = false;
let enteringUid = null;
let toastTimer = null;
let isSendingMessage = false;

const SESSION_CACHE_KEY = 'novaCachedProfile';

try {
    localStorage.removeItem('novaLiveSession');
} catch (_) {}

function getCachedProfile() {
    try {
        const raw = localStorage.getItem(SESSION_CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.uid === 'string' && typeof parsed.username === 'string' && typeof parsed.key === 'string') {
            return parsed;
        }
    } catch (_) {}
    return null;
}

function saveCachedProfile(profile) {
    if (!profile || !profile.uid || !profile.username || !profile.key) return;
    try {
        localStorage.setItem(SESSION_CACHE_KEY, JSON.stringify({
            uid: profile.uid,
            username: profile.username,
            key: profile.key,
            displayName: typeof profile.displayName === 'string' ? profile.displayName : '',
            bio: typeof profile.bio === 'string' ? profile.bio : '',
            avatarColor: getSafeAvatarColor(profile.avatarColor)
        }));
    } catch (_) {}
}

function clearCachedProfile() {
    try {
        localStorage.removeItem(SESSION_CACHE_KEY);
    } catch (_) {}
}

function getOverlayThemeColors() {
    let savedApp = 'tg-night';
    try {
        savedApp = normalizeAppThemeKey(localStorage.getItem('novaAppTheme'));
    } catch (_) {}
    if (savedApp === 'tg-day') {
        return {
            bg: 'radial-gradient(circle at 50% -10%, rgba(14,165,233,0.16) 0%, #eef4fb 55%, #dce9f5 100%)',
            text: '#0f172a',
            sub: '#475569',
            accent: '#0284c7'
        };
    }
    if (savedApp === 'tg-oled') {
        return { bg: '#000000', text: '#f8fafc', sub: '#cbd5e1', accent: '#2ea6ff' };
    }
    if (savedApp === 'tg-arctic') {
        return {
            bg: 'radial-gradient(circle at 50% -10%, rgba(46,166,255,0.2) 0%, #091c2e 52%, #061320 100%)',
            text: '#f8fafc',
            sub: '#bae6fd',
            accent: '#38bdf8'
        };
    }
    if (savedApp === 'tg-emerald') {
        return {
            bg: 'radial-gradient(circle at 50% -10%, rgba(16,185,129,0.2) 0%, #0a1f19 52%, #051410 100%)',
            text: '#f8fafc',
            sub: '#a7f3d0',
            accent: '#34d399'
        };
    }
    if (savedApp === 'tg-amethyst') {
        return {
            bg: 'radial-gradient(circle at 50% -10%, rgba(139,92,246,0.22) 0%, #140e26 52%, #0b0717 100%)',
            text: '#f8fafc',
            sub: '#ddd6fe',
            accent: '#a78bfa'
        };
    }
    if (savedApp === 'tg-rose') {
        return {
            bg: 'radial-gradient(circle at 50% -10%, rgba(236,72,153,0.2) 0%, #1e0d18 52%, #13070f 100%)',
            text: '#f8fafc',
            sub: '#fbcfe8',
            accent: '#f472b6'
        };
    }
    if (savedApp === 'tg-amber') {
        return {
            bg: 'radial-gradient(circle at 50% -10%, rgba(245,158,11,0.2) 0%, #191309 52%, #110d06 100%)',
            text: '#f8fafc',
            sub: '#fde68a',
            accent: '#fbbf24'
        };
    }
    return {
        bg: 'radial-gradient(circle at 50% -10%, rgba(82,136,193,0.2) 0%, #17212b 52%, #0e1621 100%)',
        text: '#f8fafc',
        sub: '#cbd5e1',
        accent: '#5288c1'
    };
}

function showSessionRestoreOverlay(message = t('restoringSession'), showRetry = false) {
    const colors = getOverlayThemeColors();
    let overlay = document.getElementById('session-restore-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'session-restore-overlay';
        overlay.setAttribute('role', 'status');
        overlay.setAttribute('aria-live', 'polite');
        overlay.style.cssText = [
            'position:fixed',
            'inset:0',
            'z-index:60',
            'display:flex',
            'flex-direction:column',
            'align-items:center',
            'justify-content:center',
            'gap:14px',
            'padding:24px',
            'text-align:center',
            `background:${colors.bg}`,
            `color:${colors.text}`
        ].join(';');
        document.body.appendChild(overlay);
    } else {
        overlay.style.background = colors.bg;
        overlay.style.color = colors.text;
    }

    overlay.dir = isEnglish() ? 'ltr' : 'rtl';
    overlay.textContent = '';

    const spinner = document.createElement('div');
    spinner.style.cssText = showRetry
        ? 'display:none'
        : `width:32px;height:32px;border-radius:50%;border:3px solid rgba(56,189,248,0.2);border-top-color:${colors.accent};animation:novaSpin 0.75s linear infinite`;

    if (!document.getElementById('nova-spin-style')) {
        const styleEl = document.createElement('style');
        styleEl.id = 'nova-spin-style';
        styleEl.textContent = '@keyframes novaSpin{to{transform:rotate(360deg)}}';
        document.head.appendChild(styleEl);
    }

    const msgEl = document.createElement('p');
    msgEl.style.cssText = `font-size:14px;color:${colors.sub};max-width:300px;line-height:1.7`;
    msgEl.textContent = message;

    overlay.append(spinner, msgEl);

    if (showRetry) {
        const retryBtn = document.createElement('button');
        retryBtn.type = 'button';
        retryBtn.className = 'primary-btn';
        retryBtn.style.cssText = 'padding:11px 22px;font-size:14px';
        retryBtn.textContent = t('retryBtn');
        retryBtn.addEventListener('click', () => {
            showSessionRestoreOverlay(t('reconnectingServer'), false);
            initFirebase();
        });
        overlay.appendChild(retryBtn);
    }
}

function hideSessionRestoreOverlay() {
    const overlay = document.getElementById('session-restore-overlay');
    if (overlay) overlay.remove();
}

// اگر کاربر قبلاً وارد شده و خودش خارج نشده، صفحه ورود را بلافاصله مخفی کن
if (getCachedProfile()) {
    authScreen.classList.add('hidden');
    showSessionRestoreOverlay(t('restoringSession'));
}

function getSavedRoomId(uid = currentUser?.uid) {
    return uid ? `saved_${uid}` : '';
}

function isSavedRoom(roomId) {
    return typeof roomId === 'string' && roomId.startsWith('saved_');
}

function isGroupRoom(roomId) {
    return typeof roomId === 'string' && roomId.startsWith('grp_');
}

function isPrivateRoom(roomId) {
    return typeof roomId === 'string' && roomId.length > 0 && !roomId.startsWith('grp_') && !roomId.startsWith('saved_');
}

function isCurrentUserGroupAdmin(roomId = activeRoomId) {
    if (!currentUser || !isGroupRoom(roomId)) return false;
    const group = groupDetailsMap[roomId];
    return Boolean(group && group.createdBy === currentUser.uid);
}

function canDeleteMessage(msg, roomId = activeRoomId) {
    if (!currentUser || !msg) return false;
    if (msg.senderUid === currentUser.uid) return true;
    return isCurrentUserGroupAdmin(roomId);
}

function canPinInCurrentRoom() {
    if (!currentUser) return false;
    if (isSavedRoom(activeRoomId) || isPrivateRoom(activeRoomId)) return true;
    if (isGroupRoom(activeRoomId)) {
        const group = groupDetailsMap[activeRoomId];
        return Boolean(group && group.createdBy === currentUser.uid);
    }
    return false;
}

function generateGroupInviteCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i += 1) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

function showAuthError(msg) {
    authErrorEl.textContent = msg;
    authErrorEl.classList.remove('hidden');
}

function hideAuthError() {
    authErrorEl.classList.add('hidden');
}

function showChatNotice(msg, isInfo = false, duration = 4500) {
    let notice = document.getElementById('chat-notice');
    if (!notice) {
        notice = document.createElement('div');
        notice.id = 'chat-notice';
        notice.setAttribute('role', 'alert');
        notice.style.position = 'absolute';
        notice.style.top = '72px';
        notice.style.left = '16px';
        notice.style.right = '16px';
        notice.style.zIndex = '15';
        chatMain.appendChild(notice);
    }

    notice.className = isInfo ? 'auth-error chat-info-notice' : 'auth-error';
    notice.textContent = msg;
    notice.classList.remove('hidden');

    if (toastTimer) clearTimeout(toastTimer);
    if (duration > 0) {
        toastTimer = setTimeout(() => {
            notice.classList.add('hidden');
        }, duration);
    }
}

function hideChatNotice() {
    const notice = document.getElementById('chat-notice');
    if (notice) notice.classList.add('hidden');
    if (toastTimer) {
        clearTimeout(toastTimer);
        toastTimer = null;
    }
}

function updateDocumentTitleUnread() {
    if (!currentUser) {
        document.title = BASE_PAGE_TITLE;
        return;
    }
    let totalUnread = 0;
    Object.values(contactsMap).forEach((contact) => {
        if (!contact || !contact.uid || blockedUsersMap[contact.uid]) return;
        const count = typeof contact.unreadCount === 'number' ? contact.unreadCount : 0;
        if (count > 0) totalUnread += count;
    });

    const baseTitle = t('pageTitle');
    document.title = totalUnread > 0
        ? `(${formatNum(totalUnread)}) ${baseTitle}`
        : baseTitle;
}

function getSafeAvatarColor(colorKey) {
    return AVATAR_COLOR_KEYS.includes(colorKey) ? colorKey : 'default';
}

function getUserDisplayLabel(user) {
    if (!user) return '';
    const customName = typeof user.displayName === 'string' ? user.displayName.trim() : '';
    return customName || `@${user.username}`;
}

function resolveSenderProfile(msg) {
    if (!msg) return null;
    const key = String(msg.senderKey || msg.senderName || '').trim().toLowerCase();

    if (currentUser && (msg.senderUid === currentUser.uid || (key && key === currentUser.key))) {
        return currentUser;
    }
    if (key && contactProfilesMap[key]) {
        return contactProfilesMap[key];
    }
    if (activeTargetUser && (msg.senderUid === activeTargetUser.uid || (key && key === activeTargetUser.key))) {
        return activeTargetUser;
    }
    if (key && senderProfilesCache.has(key)) {
        return senderProfilesCache.get(key);
    }

    if (key && firebaseReady && USERNAME_REGEX.test(key) && !pendingSenderProfileFetches.has(key)) {
        pendingSenderProfileFetches.add(key);
        fb.get(fb.ref(db, `users/${key}`))
            .then((snap) => {
                if (snap.exists()) {
                    const prof = snap.val();
                    if (prof && prof.username) {
                        senderProfilesCache.set(key, prof);
                        refreshVisibleSenderNames(key);
                    }
                }
            })
            .catch(() => {})
            .finally(() => {
                pendingSenderProfileFetches.delete(key);
            });
    }

    return null;
}

function getMessageSenderDisplayInfo(msg) {
    const key = String(msg?.senderKey || msg?.senderName || '').trim().toLowerCase();
    const profile = resolveSenderProfile(msg);
    if (profile) {
        const customName = typeof profile.displayName === 'string' ? profile.displayName.trim() : '';
        if (customName) {
            return { key, label: customName, hasDisplayName: true };
        }
        if (profile.username) {
            return { key, label: `@${profile.username}`, hasDisplayName: false };
        }
    }
    if (msg?.senderName) {
        return { key, label: `@${msg.senderName}`, hasDisplayName: false };
    }
    return { key, label: 'کاربر', hasDisplayName: true };
}

function resolveDisplayInfoFromRawLabel(rawLabel, originalMsgId = null) {
    if (originalMsgId && messagesData.has(originalMsgId)) {
        return getMessageSenderDisplayInfo(messagesData.get(originalMsgId));
    }

    const trimmed = typeof rawLabel === 'string' ? rawLabel.trim() : '';
    if (trimmed.startsWith('@')) {
        const rawUsername = trimmed.slice(1).trim();
        const key = rawUsername.toLowerCase();
        if (key && USERNAME_REGEX.test(rawUsername)) {
            return getMessageSenderDisplayInfo({ senderKey: key, senderName: rawUsername });
        }
    }

    return {
        key: '',
        label: trimmed || 'کاربر',
        hasDisplayName: true
    };
}

function refreshVisibleSenderNames(senderKey) {
    if (!chatMessages || !senderKey) return;
    const key = String(senderKey).toLowerCase();
    const profile =
        (currentUser && currentUser.key === key ? currentUser : null) ||
        contactProfilesMap[key] ||
        senderProfilesCache.get(key) ||
        (activeTargetUser && activeTargetUser.key === key ? activeTargetUser : null);
    if (!profile) return;

    const customName = typeof profile.displayName === 'string' ? profile.displayName.trim() : '';
    const label = customName || (profile.username ? `@${profile.username}` : '');
    if (!label) return;

    chatMessages.querySelectorAll('.sender-name[data-sender-key], .msg-reply-sender[data-sender-key]').forEach((el) => {
        if (el.dataset.senderKey === key) {
            el.textContent = label;
            el.setAttribute('dir', customName ? 'auto' : 'ltr');
        }
    });

    chatMessages.querySelectorAll('.msg-forwarded-tag[data-sender-key]').forEach((el) => {
        if (el.dataset.senderKey === key) {
            el.textContent = `${t('forwardedFrom')}${label}`;
        }
    });

    if (currentPinnedMessage) {
        renderPinnedBanner();
    }
}

function getAvatarInitial(user) {
    const customName = typeof user?.displayName === 'string' ? user.displayName.trim() : '';
    const source = customName || user?.username || 'U';
    return source.charAt(0).toUpperCase();
}

function createBookmarkSvg(size = 20) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.1');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z');
    svg.appendChild(path);
    return svg;
}

function applySavedAvatarToElement(el, iconSize = 20) {
    if (!el) return;
    AVATAR_COLOR_KEYS.forEach((key) => el.classList.remove(`avatar-c-${key}`));
    el.textContent = '';
    el.classList.add('avatar-c-cyan');
    el.appendChild(createBookmarkSvg(iconSize));
}

function applyAvatarToElement(el, user, fallbackText = '#', forceColor = null) {
    if (!el) return;
    AVATAR_COLOR_KEYS.forEach((key) => el.classList.remove(`avatar-c-${key}`));
    el.textContent = '';

    if (!user) {
        el.classList.add(`avatar-c-${getSafeAvatarColor(forceColor || 'default')}`);
        el.textContent = fallbackText;
        return;
    }

    el.classList.add(`avatar-c-${getSafeAvatarColor(user.avatarColor)}`);

    if (isValidImageDataUrl(user.avatar)) {
        const img = document.createElement('img');
        img.src = user.avatar;
        img.alt = getUserDisplayLabel(user);
        img.decoding = 'async';
        el.appendChild(img);
    } else {
        el.textContent = getAvatarInitial(user);
    }
}

function applyGroupAvatarToElement(el, group) {
    if (!el) return;
    AVATAR_COLOR_KEYS.forEach((key) => el.classList.remove(`avatar-c-${key}`));
    el.textContent = '';

    const colorKey = getSafeAvatarColor(group?.avatarColor || 'emerald');
    el.classList.add(`avatar-c-${colorKey}`);

    if (isValidImageDataUrl(group?.avatar)) {
        const img = document.createElement('img');
        img.src = group.avatar;
        img.alt = group?.name || 'گروه';
        img.decoding = 'async';
        el.appendChild(img);
    } else {
        const initial = (group?.name || 'G').trim().charAt(0).toUpperCase() || 'G';
        el.textContent = initial;
    }
}

function renderMyProfileHeader() {
    if (!currentUser) return;
    const nameEl = document.getElementById('my-username');
    const avatarEl = document.getElementById('my-avatar');
    const customName = typeof currentUser.displayName === 'string' ? currentUser.displayName.trim() : '';

    if (customName) {
        nameEl.textContent = customName;
        nameEl.setAttribute('dir', 'auto');
    } else {
        nameEl.textContent = `@${currentUser.username}`;
        nameEl.setAttribute('dir', 'ltr');
    }

    applyAvatarToElement(avatarEl, currentUser);
}

function updateProfilePreviewUI() {
    const previewEl = document.getElementById('profile-preview-avatar');
    const removeBtn = document.getElementById('remove-avatar-btn');
    const nameInput = document.getElementById('profile-displayname-input');
    const draftName = nameInput ? nameInput.value.trim() : '';

    applyAvatarToElement(previewEl, {
        username: currentUser?.username || 'U',
        displayName: draftName,
        avatar: draftAvatarDataUrl,
        avatarColor: draftAvatarColor
    });

    if (removeBtn) {
        removeBtn.classList.toggle('hidden', !isValidImageDataUrl(draftAvatarDataUrl));
    }

    document.querySelectorAll('#avatar-color-swatches .color-swatch').forEach((btn) => {
        btn.classList.toggle('selected', btn.dataset.color === draftAvatarColor);
    });
}

const modalCloseTimers = new WeakMap();
let overlayHistoryDepth = 0;
let isHandlingPopstate = false;
let ignoreNextPopstateCount = 0;

function pushOverlayHistory(tag) {
    overlayHistoryDepth += 1;
    try {
        history.pushState(
            { novaOverlay: tag, depth: overlayHistoryDepth },
            '',
            location.pathname + location.search + location.hash
        );
    } catch (_) {}
}

function popOverlayHistoryIfManual(instant = false) {
    if (isHandlingPopstate || overlayHistoryDepth <= 0) return;
    overlayHistoryDepth = Math.max(0, overlayHistoryDepth - 1);
    if (!instant) {
        ignoreNextPopstateCount += 1;
        try {
            history.back();
        } catch (_) {
            ignoreNextPopstateCount = Math.max(0, ignoreNextPopstateCount - 1);
        }
    }
}

function openAnimatedModal(el) {
    if (!el) return;
    const prevTimer = modalCloseTimers.get(el);
    if (prevTimer) {
        clearTimeout(prevTimer);
        modalCloseTimers.delete(el);
    }
    el.classList.remove('is-closing', 'sheet-overlay-dragging', 'sheet-overlay-settling');
    el.style.opacity = '';
    const box = el.querySelector('.modal-box');
    if (box) {
        box.classList.remove('sheet-dragging', 'sheet-settling');
        box.style.transform = '';
    }
    markAppAnimating(380);
    el.classList.remove('hidden');
}

function closeAnimatedModal(el, instant = false, onDone = null) {
    if (!el || el.classList.contains('hidden')) {
        if (onDone) onDone();
        return;
    }
    const prevTimer = modalCloseTimers.get(el);
    if (prevTimer) {
        clearTimeout(prevTimer);
        modalCloseTimers.delete(el);
    }
    if (instant) {
        el.classList.remove('is-closing');
        el.classList.add('hidden');
        if (onDone) onDone();
        return;
    }
    markAppAnimating(380);
    el.classList.add('is-closing');
    const timer = setTimeout(() => {
        el.classList.add('hidden');
        el.classList.remove('is-closing');
        modalCloseTimers.delete(el);
        if (onDone) onDone();
    }, 335);
    modalCloseTimers.set(el, timer);
}

function restoreSettingsFocusIfOpen() {
    if (!settingsModalEl || settingsModalEl.classList.contains('hidden')) return;
    settingsModalEl.classList.remove('settings-under-submodal');
    if (typeof renderSettingsModalData === 'function') {
        renderSettingsModalData();
    }
}

window.openProfileModal = function () {
    if (!currentUser || !profileModalEl) return;

    draftAvatarDataUrl = isValidImageDataUrl(currentUser.avatar) ? currentUser.avatar : null;
    draftAvatarColor = getSafeAvatarColor(currentUser.avatarColor);

    document.getElementById('profile-modal-username').textContent = `@${currentUser.username}`;
    document.getElementById('profile-displayname-input').value = currentUser.displayName || '';
    document.getElementById('profile-bio-input').value = currentUser.bio || '';
    document.getElementById('profile-error').classList.add('hidden');

    const wasHidden = profileModalEl.classList.contains('hidden');
    updateProfilePreviewUI();
    openAnimatedModal(profileModalEl);
    if (wasHidden) pushOverlayHistory('profile');
};

window.closeProfileModal = function (instant = false) {
    const wasOpen = Boolean(profileModalEl && !profileModalEl.classList.contains('hidden') && !profileModalEl.classList.contains('is-closing'));
    closeAnimatedModal(profileModalEl, instant);
    restoreSettingsFocusIfOpen();
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.selectAvatarColor = function (colorKey) {
    draftAvatarColor = getSafeAvatarColor(colorKey);
    updateProfilePreviewUI();
};

window.removeDraftAvatar = function () {
    draftAvatarDataUrl = null;
    updateProfilePreviewUI();
};

function canvasToSquareAvatar(img, size, quality) {
    const minSide = Math.min(img.naturalWidth, img.naturalHeight);
    const sx = Math.floor((img.naturalWidth - minSide) / 2);
    const sy = Math.floor((img.naturalHeight - minSide) / 2);

    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
    return canvas.toDataURL('image/jpeg', quality);
}

window.handleAvatarUpload = async function (event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const errEl = document.getElementById('profile-error');
    errEl.classList.add('hidden');

    if (!file.type.startsWith('image/')) {
        errEl.textContent = 'فقط فایل‌های تصویری مجاز هستند.';
        errEl.classList.remove('hidden');
        return;
    }

    if (file.size > MAX_RAW_IMAGE_BYTES) {
        errEl.textContent = 'حجم فایل انتخاب‌شده خیلی زیاد است.';
        errEl.classList.remove('hidden');
        return;
    }

    try {
        const rawUrl = await readFileAsDataUrl(file);
        const img = await loadImageElement(rawUrl);

        let dataUrl = canvasToSquareAvatar(img, 200, 0.78);
        if (dataUrl.length > MAX_AVATAR_DATA_URL_LENGTH) {
            dataUrl = canvasToSquareAvatar(img, 160, 0.62);
        }
        if (dataUrl.length > MAX_AVATAR_DATA_URL_LENGTH) {
            dataUrl = canvasToSquareAvatar(img, 128, 0.5);
        }
        if (dataUrl.length > MAX_AVATAR_DATA_URL_LENGTH) {
            throw new Error('AVATAR_TOO_LARGE');
        }

        draftAvatarDataUrl = dataUrl;
        updateProfilePreviewUI();
    } catch (err) {
        console.error(err);
        errEl.textContent = 'خطا در پردازش عکس پروفایل. تصویر دیگری امتحان کنید.';
        errEl.classList.remove('hidden');
    }
};

window.saveProfile = async function (event) {
    event.preventDefault();
    if (!currentUser || !firebaseReady) return;

    const displayName = document.getElementById('profile-displayname-input').value.trim();
    const bio = document.getElementById('profile-bio-input').value.trim();
    const errEl = document.getElementById('profile-error');
    const saveBtn = document.getElementById('save-profile-btn');

    if (displayName.length > 30) {
        errEl.textContent = 'نام نمایشی حداکثر ۳۰ کاراکتر می‌تواند باشد.';
        errEl.classList.remove('hidden');
        return;
    }
    if (bio.length > 80) {
        errEl.textContent = 'بیوگرافی حداکثر ۸۰ کاراکتر می‌تواند باشد.';
        errEl.classList.remove('hidden');
        return;
    }

    errEl.classList.add('hidden');
    if (saveBtn) saveBtn.disabled = true;

    try {
        const updates = {
            displayName: displayName || null,
            bio: bio || null,
            avatarColor: draftAvatarColor,
            avatar: isValidImageDataUrl(draftAvatarDataUrl) ? draftAvatarDataUrl : null
        };

        await fb.update(fb.ref(db, `users/${currentUser.key}`), updates);

        currentUser = {
            ...currentUser,
            displayName: displayName || '',
            bio: bio || '',
            avatarColor: draftAvatarColor,
            avatar: isValidImageDataUrl(draftAvatarDataUrl) ? draftAvatarDataUrl : ''
        };

        renderMyProfileHeader();
        refreshVisibleSenderNames(currentUser.key);
        closeProfileModal();
        showChatNotice('پروفایل شما با موفقیت ذخیره شد.', true, 2800);
    } catch (err) {
        console.error(err);
        errEl.textContent = isPermissionDeniedError(err)
            ? 'ذخیره پروفایل مجاز نیست. Rules جدید فایربیس را ثبت کنید.'
            : 'خطا در ذخیره پروفایل! اتصال اینترنت را بررسی کنید.';
        errEl.classList.remove('hidden');
    } finally {
        if (saveBtn) saveBtn.disabled = false;
    }
};

// ==================== نشانگر زنده در حال نوشتن ====================
function stopMyTypingStatus() {
    if (typingStopTimer) {
        clearTimeout(typingStopTimer);
        typingStopTimer = null;
    }
    if (!currentUser || !firebaseReady || !typingActiveRoomId) return;
    const roomToClear = typingActiveRoomId;
    typingActiveRoomId = null;
    fb.remove(fb.ref(db, `typing/${roomToClear}/${currentUser.uid}`)).catch(() => {});
}

function handleMyTypingInput() {
    if (!currentUser || !firebaseReady || !activeRoomId || isSavedRoom(activeRoomId)) return;
    if (isPrivateRoom(activeRoomId) && activeTargetUser && (blockedUsersMap[activeTargetUser.uid] || isBlockedByTarget)) {
        return;
    }

    const hasText = messageInput.value.trim().length > 0;
    if (!hasText) {
        stopMyTypingStatus();
        return;
    }

    const roomId = activeRoomId;
    if (typingActiveRoomId !== roomId) {
        if (typingActiveRoomId) {
            stopMyTypingStatus();
        }
        typingActiveRoomId = roomId;
        const myTypingRef = fb.ref(db, `typing/${roomId}/${currentUser.uid}`);
        fb.onDisconnect(myTypingRef).remove().catch(() => {});
        fb.set(myTypingRef, {
            username: getUserDisplayLabel(currentUser).slice(0, 40),
            timestamp: fb.serverTimestamp()
        }).catch(() => {});
    }

    if (typingStopTimer) clearTimeout(typingStopTimer);
    typingStopTimer = setTimeout(() => {
        stopMyTypingStatus();
    }, TYPING_TIMEOUT_MS);
}

function renderTypingIndicator(typingMap) {
    if (!typingIndicatorEl || !typingIndicatorTextEl || !currentUser) return;

    const now = Date.now();
    const activeTypers = Object.entries(typingMap || {})
        .filter(([uid, info]) => {
            if (!uid || uid === currentUser.uid || !info || typeof info.username !== 'string') return false;
            if (blockedUsersMap[uid]) return false;
            if (typeof info.timestamp === 'number' && now - info.timestamp > 8000) return false;
            return true;
        })
        .map(([, info]) => info.username);

    if (activeTypers.length === 0) {
        typingIndicatorEl.classList.add('hidden');
        return;
    }

    if (activeTypers.length === 1) {
        typingIndicatorTextEl.textContent = `${activeTypers[0]}${t('typingOne')}`;
    } else if (activeTypers.length === 2) {
        const sep = isEnglish() ? ' and ' : ' و ';
        typingIndicatorTextEl.textContent = `${activeTypers[0]}${sep}${activeTypers[1]}${t('typingTwo')}`;
    } else {
        typingIndicatorTextEl.textContent = `${formatNum(activeTypers.length)}${t('typingManySuffix')}`;
    }

    typingIndicatorEl.classList.remove('hidden');
}

// ==================== پین کردن پیام ====================
function renderPinnedBanner() {
    if (!pinnedBannerEl || !pinnedBannerTitleEl || !pinnedBannerPreviewEl) return;

    if (!currentPinnedMessage || !currentPinnedMessage.id) {
        pinnedBannerEl.classList.add('hidden');
        return;
    }

    const pinnedSenderInfo = resolveDisplayInfoFromRawLabel(currentPinnedMessage.senderName, currentPinnedMessage.id);
    pinnedBannerTitleEl.textContent = `${t('pinnedMsg')} • ${pinnedSenderInfo.label}`;
    pinnedBannerPreviewEl.textContent = currentPinnedMessage.preview || '';
    if (unpinBannerBtnEl) {
        unpinBannerBtnEl.classList.toggle('hidden', !canPinInCurrentRoom());
    }
    pinnedBannerEl.classList.remove('hidden');
}

async function pinMessage(msgId) {
    if (!currentUser || !firebaseReady || !canPinInCurrentRoom()) return;
    const msg = messagesData.get(msgId);
    if (!msg) return;

    let rawPreview = '📷 تصویر';
    if (typeof msg.text === 'string' && msg.text.trim().length > 0) {
        rawPreview = msg.text.trim();
    } else if (isValidAudioDataUrl(msg.audio)) {
        rawPreview = '🎤 پیام صوتی';
    }
    const preview = rawPreview.length > 130 ? `${rawPreview.slice(0, 127)}...` : rawPreview;
    const senderName = getMessageSenderDisplayInfo(msg).label;

    try {
        await fb.set(fb.ref(db, `pinnedMessages/${activeRoomId}`), {
            id: msgId,
            senderName: senderName.slice(0, 40),
            preview,
            pinnedBy: currentUser.username.slice(0, 40),
            pinnedAt: fb.serverTimestamp()
        });
        showChatNotice('پیام در بالای چت پین شد.', true, 2400);
    } catch (err) {
        console.error(err);
        showChatNotice(
            isPermissionDeniedError(err)
                ? 'پین کردن پیام مجاز نیست. Rules جدید فایربیس را ثبت کنید.'
                : 'خطا در پین کردن پیام!'
        );
    }
}

window.unpinActiveMessage = async function () {
    if (!currentUser || !firebaseReady || !canPinInCurrentRoom()) return;
    try {
        await fb.remove(fb.ref(db, `pinnedMessages/${activeRoomId}`));
        showChatNotice('پین پیام برداشته شد.', true, 2200);
    } catch (err) {
        console.error(err);
        showChatNotice('خطا در برداشتن پین پیام!');
    }
};

window.jumpToPinnedMessage = function () {
    if (!currentPinnedMessage?.id) return;
    jumpToMessage(currentPinnedMessage.id);
};

// ==================== فوروارد پیام ====================
window.openForwardModal = function (msgId) {
    if (!currentUser || !forwardModalEl || !messagesData.has(msgId)) return;
    forwardingMsgId = msgId;
    forwardingBatchIds = [];
    const searchEl = document.getElementById('forward-search-input');
    if (searchEl) searchEl.value = '';
    const wasHidden = forwardModalEl.classList.contains('hidden');
    markAppAnimating(420);
    renderForwardTargets();
    requestAnimationFrame(() => {
        openAnimatedModal(forwardModalEl);
        if (wasHidden) pushOverlayHistory('forward');
        if (window.innerWidth > 768) setTimeout(() => searchEl?.focus(), 40);
    });
};

window.closeForwardModal = function (instant = false) {
    forwardingMsgId = null;
    forwardingBatchIds = [];
    if (!forwardModalEl) return;
    const wasOpen = !forwardModalEl.classList.contains('hidden') && !forwardModalEl.classList.contains('is-closing');
    closeAnimatedModal(forwardModalEl, instant);
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.renderForwardTargets = function () {
    const listEl = document.getElementById('forward-targets-list');
    if (!listEl || !currentUser) return;

    const query = (document.getElementById('forward-search-input')?.value || '').trim().toLowerCase();
    const frag = document.createDocumentFragment();

    // ۱. پیام‌های ذخیره‌شده
    if (!query || 'پیام‌های ذخیره‌شده سیو مسیج saved messages'.includes(query)) {
        const savedBtn = document.createElement('button');
        savedBtn.type = 'button';
        savedBtn.className = 'forward-item';
        const savedAvatar = document.createElement('div');
        savedAvatar.className = 'avatar';
        applySavedAvatarToElement(savedAvatar, 17);

        const info = document.createElement('div');
        info.className = 'forward-item-info';
        const name = document.createElement('span');
        name.className = 'forward-item-name';
        name.textContent = 'پیام‌های ذخیره‌شده';
        const sub = document.createElement('span');
        sub.className = 'forward-item-sub';
        sub.textContent = 'ذخیره در فضای شخصی';
        info.append(name, sub);

        savedBtn.append(savedAvatar, info);
        savedBtn.addEventListener('click', () => executeForwardMessage(getSavedRoomId(), null, 'پیام‌های ذخیره‌شده'));
        frag.appendChild(savedBtn);
    }

    // ۲. گروه‌های خصوصی
    const groups = Object.keys(userGroupsMap)
        .map((gid) => groupDetailsMap[gid])
        .filter((g) => g && g.id && g.name && (!query || g.name.toLowerCase().includes(query)))
        .sort((a, b) => {
            const pinDiff = Number(isChatPinned(b.id)) - Number(isChatPinned(a.id));
            if (pinDiff !== 0) return pinDiff;
            return (Number(b.updatedAt) || 0) - (Number(a.updatedAt) || 0);
        });

    groups.forEach((group) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'forward-item';
        const avatar = createGroupAvatarElement(group);

        const info = document.createElement('div');
        info.className = 'forward-item-info';
        const name = document.createElement('span');
        name.className = 'forward-item-name';
        name.setAttribute('dir', 'auto');
        name.textContent = group.name;
        const sub = document.createElement('span');
        sub.className = 'forward-item-sub';
        sub.textContent = 'گروه خصوصی';
        info.append(name, sub);

        btn.append(avatar, info);
        btn.addEventListener('click', () => executeForwardMessage(group.id, null, group.name));
        frag.appendChild(btn);
    });

    // ۳. مخاطبین خصوصی (غیربلاک)
    const contacts = Object.values(contactsMap)
        .filter((c) => {
            if (!c || !c.uid || !c.key || !c.username || c.uid === currentUser.uid) return false;
            if (blockedUsersMap[c.uid]) return false;
            const live = contactProfilesMap[c.key];
            const searchable = `${c.username} ${live?.displayName || ''}`.toLowerCase();
            return !query || searchable.includes(query);
        })
        .map((c) => {
            const live = contactProfilesMap[c.key];
            return {
                ...c,
                username: live?.username || c.username,
                displayName: live?.displayName || '',
                avatar: live?.avatar || '',
                avatarColor: live?.avatarColor || 'default'
            };
        });

    contacts.forEach((user) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'forward-item';
        const avatar = createAvatarElement(user);

        const info = document.createElement('div');
        info.className = 'forward-item-info';
        const name = document.createElement('span');
        name.className = 'forward-item-name';
        name.setAttribute('dir', user.displayName ? 'auto' : 'ltr');
        name.textContent = getUserDisplayLabel(user);
        const sub = document.createElement('span');
        sub.className = 'forward-item-sub';
        sub.setAttribute('dir', 'ltr');
        sub.textContent = `@${user.username}`;
        info.append(name, sub);

        const roomId = getPrivateRoomId(currentUser.uid, user.uid);
        btn.append(avatar, info);
        btn.addEventListener('click', () => executeForwardMessage(roomId, user, getUserDisplayLabel(user)));
        frag.appendChild(btn);
    });

    if (frag.childElementCount === 0) {
        frag.appendChild(createSearchHintElement('مقصدی پیدا نشد.'));
    }
    listEl.replaceChildren(frag);
};

async function executeForwardMessage(targetRoomId, targetUser, targetLabel) {
    const batchIds = Array.isArray(forwardingBatchIds) && forwardingBatchIds.length > 0
        ? forwardingBatchIds.slice()
        : (forwardingMsgId ? [forwardingMsgId] : []);

    if (batchIds.length === 0 || !currentUser || !firebaseReady) {
        closeForwardModal();
        return;
    }

    const msgsToForward = batchIds
        .map((id) => messagesData.get(id))
        .filter(Boolean);
    const wasMulti = batchIds.length > 1;
    closeForwardModal();
    if (wasMulti) exitMultiSelectMode();
    if (msgsToForward.length === 0) return;

    if (msgsToForward.length > 1) {
        let lastPreview = '↪ پیام فورواردشده';
        const timeStr = getCurrentTime();
        try {
            for (const origMsg of msgsToForward) {
                const forwardedFrom = typeof origMsg.forwardedFrom === 'string' && origMsg.forwardedFrom.trim()
                    ? origMsg.forwardedFrom.trim().slice(0, 40)
                    : getMessageSenderDisplayInfo(origMsg).label.slice(0, 40);
                const payload = {
                    senderUid: currentUser.uid,
                    senderKey: currentUser.key,
                    senderName: currentUser.username,
                    time: timeStr,
                    timestamp: fb.serverTimestamp(),
                    forwardedFrom
                };
                if (typeof origMsg.text === 'string' && origMsg.text.trim().length > 0) {
                    payload.text = origMsg.text;
                    lastPreview = origMsg.text.trim();
                }
                if (isValidImageDataUrl(origMsg.image)) {
                    payload.image = origMsg.image;
                    if (!payload.text) lastPreview = t('photoLabel');
                }
                if (isValidAudioDataUrl(origMsg.audio)) {
                    payload.audio = origMsg.audio;
                    if (typeof origMsg.audioDuration === 'number') payload.audioDuration = origMsg.audioDuration;
                    if (!payload.text && !payload.image) lastPreview = t('voiceLabel');
                }
                if (payload.text || payload.image || payload.audio) {
                    await fb.push(fb.ref(db, `messages/${targetRoomId}`), payload);
                }
            }
            if (isPrivateRoom(targetRoomId) && targetUser) {
                syncPrivateChatContacts(targetUser, lastPreview, timeStr);
            } else if (isGroupRoom(targetRoomId)) {
                updateGroupLastMessage(targetRoomId, lastPreview, timeStr);
            }
            playChatSound('send');
            showChatNotice(t('multiForwardedNotice'), true, 2600);
        } catch (err) {
            console.error(err);
            showChatNotice('خطا در فوروارد پیام‌ها!');
        }
        return;
    }

    const origMsg = msgsToForward[0];

    const timeStr = getCurrentTime();
    const forwardedFrom = typeof origMsg.forwardedFrom === 'string' && origMsg.forwardedFrom.trim()
        ? origMsg.forwardedFrom.trim().slice(0, 40)
        : getMessageSenderDisplayInfo(origMsg).label.slice(0, 40);

    const payload = {
        senderUid: currentUser.uid,
        senderKey: currentUser.key,
        senderName: currentUser.username,
        time: timeStr,
        timestamp: fb.serverTimestamp(),
        forwardedFrom
    };

    let previewText = '↪ پیام فورواردشده';
    if (typeof origMsg.text === 'string' && origMsg.text.trim().length > 0) {
        payload.text = origMsg.text;
        previewText = origMsg.text.trim();
    }
    if (isValidImageDataUrl(origMsg.image)) {
        payload.image = origMsg.image;
        if (!payload.text) previewText = '📷 تصویر';
    }
    if (isValidAudioDataUrl(origMsg.audio)) {
        payload.audio = origMsg.audio;
        if (typeof origMsg.audioDuration === 'number') {
            payload.audioDuration = origMsg.audioDuration;
        }
        if (!payload.text && !payload.image) previewText = '🎤 پیام صوتی';
    }

    if (!payload.text && !payload.image && !payload.audio) return;

    try {
        await fb.push(fb.ref(db, `messages/${targetRoomId}`), payload);
        playChatSound('send');
        if (isPrivateRoom(targetRoomId) && targetUser) {
            syncPrivateChatContacts(targetUser, previewText, timeStr);
        } else if (isGroupRoom(targetRoomId)) {
            updateGroupLastMessage(targetRoomId, previewText, timeStr);
        }
        showChatNotice(`پیام به «${targetLabel}» فوروارد شد.`, true, 2600);
    } catch (err) {
        console.error(err);
        showChatNotice(
            isPermissionDeniedError(err)
                ? 'فوروارد پیام مجاز نیست. Rules جدید فایربیس را ثبت کنید.'
                : 'خطا در فوروارد پیام! اتصال اینترنت را بررسی کنید.'
        );
    }
}

// ==================== پیام صوتی (قالب تلگرامی + رفع باگ‌ها) ====================
function stopActiveVoicePlayback() {
    if (!activeVoicePlayer) return;
    try {
        activeVoicePlayer.pause();
    } catch (_) {}
    activeVoicePlayer = null;
}

function generateWaveformBars(seedStr, barCount = 30) {
    let hash = 2166136261;
    const str = String(seedStr || 'nova');
    for (let i = 0; i < str.length; i += 1) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }

    const bars = [];
    for (let i = 0; i < barCount; i += 1) {
        hash ^= hash << 13;
        hash ^= hash >>> 17;
        hash ^= hash << 5;
        const raw = ((hash >>> 0) % 100) / 100;
        // شکل موج طبیعی شبیه گفتار (در ابتدا و انتها کمی کوتاه‌تر)
        const edgeFactor = Math.sin(((i + 0.5) / barCount) * Math.PI);
        const height = Math.round(24 + (raw * 0.65 + edgeFactor * 0.35) * 74);
        bars.push(Math.min(100, Math.max(22, height)));
    }
    return bars;
}

function createVoiceSvgIcon(type) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');

    if (type === 'pause') {
        const r1 = document.createElementNS(svgNS, 'rect');
        r1.setAttribute('x', '6');
        r1.setAttribute('y', '4');
        r1.setAttribute('width', '4.2');
        r1.setAttribute('height', '16');
        r1.setAttribute('rx', '1.4');
        const r2 = document.createElementNS(svgNS, 'rect');
        r2.setAttribute('x', '13.8');
        r2.setAttribute('y', '4');
        r2.setAttribute('width', '4.2');
        r2.setAttribute('height', '16');
        r2.setAttribute('rx', '1.4');
        svg.append(r1, r2);
    } else {
        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', 'M7.5 4.8c0-1.1 1.2-1.8 2.15-1.22l10.6 6.45c.92.56.92 1.88 0 2.44l-10.6 6.45C8.7 19.5 7.5 18.8 7.5 17.7V4.8z');
        svg.appendChild(path);
    }
    return svg;
}

function createTelegramVoicePlayer(msgId, msg) {
    const fallbackDuration =
        typeof msg.audioDuration === 'number' && Number.isFinite(msg.audioDuration) && msg.audioDuration > 0
            ? msg.audioDuration
            : 0;

    const playerEl = document.createElement('div');
    playerEl.className = 'tg-voice-player';
    playerEl.setAttribute('dir', 'ltr');

    const audioEl = document.createElement('audio');
    audioEl.preload = 'none';
    audioEl.src = msg.audio;

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'tg-voice-play-btn';
    playBtn.title = 'پخش پیام صوتی';
    playBtn.setAttribute('aria-label', 'پخش یا توقف پیام صوتی');
    playBtn.appendChild(createVoiceSvgIcon('play'));

    const bodyEl = document.createElement('div');
    bodyEl.className = 'tg-voice-body';

    const waveEl = document.createElement('div');
    waveEl.className = 'tg-voice-waveform';
    waveEl.setAttribute('role', 'slider');
    waveEl.setAttribute('aria-label', 'نوار زمان پیام صوتی');
    waveEl.setAttribute('aria-valuemin', '0');
    waveEl.setAttribute('aria-valuemax', '100');
    waveEl.setAttribute('aria-valuenow', '0');

    const barHeights = generateWaveformBars(`${msgId}_${msg.audio.length}`, 30);
    const barEls = barHeights.map((h) => {
        const bar = document.createElement('span');
        bar.className = 'tg-wave-bar';
        bar.style.height = `${h}%`;
        waveEl.appendChild(bar);
        return bar;
    });

    const metaRow = document.createElement('div');
    metaRow.className = 'tg-voice-meta';

    const timeEl = document.createElement('span');
    timeEl.className = 'tg-voice-time';
    timeEl.textContent = formatVoiceDuration(fallbackDuration);

    const speedBtn = document.createElement('button');
    speedBtn.type = 'button';
    speedBtn.className = 'tg-voice-speed-btn';
    speedBtn.title = 'تغییر سرعت پخش';
    speedBtn.textContent = `${VOICE_SPEEDS[globalVoiceSpeedIndex]}x`;

    metaRow.append(timeEl, speedBtn);
    bodyEl.append(waveEl, metaRow);
    playerEl.append(playBtn, bodyEl, audioEl);

    function getEffectiveDuration() {
        if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
            return audioEl.duration;
        }
        return fallbackDuration;
    }

    function updateProgressUI() {
        const total = getEffectiveDuration();
        const current = Number.isFinite(audioEl.currentTime) ? audioEl.currentTime : 0;
        const ratio = total > 0 ? Math.min(1, Math.max(0, current / total)) : 0;
        const filledCount = Math.round(ratio * barEls.length);

        barEls.forEach((bar, idx) => {
            bar.classList.toggle('played', idx < filledCount);
        });

        waveEl.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));

        if (!audioEl.paused || current > 0.05) {
            timeEl.textContent = total > 0
                ? `${formatVoiceDuration(current)} / ${formatVoiceDuration(total)}`
                : formatVoiceDuration(current);
        } else {
            timeEl.textContent = formatVoiceDuration(total);
        }
    }

    function setPlayingState(isPlaying) {
        playerEl.classList.toggle('is-playing', isPlaying);
        playBtn.textContent = '';
        playBtn.appendChild(createVoiceSvgIcon(isPlaying ? 'pause' : 'play'));
        playBtn.title = isPlaying ? 'توقف' : 'پخش پیام صوتی';
        speedBtn.textContent = `${VOICE_SPEEDS[globalVoiceSpeedIndex]}x`;
    }

    const controller = {
        audioEl,
        pause() {
            audioEl.pause();
            setPlayingState(false);
        }
    };

    playBtn.addEventListener('click', async (e) => {
        e.stopPropagation();

        if (!audioEl.paused) {
            audioEl.pause();
            return;
        }

        if (activeVoicePlayer && activeVoicePlayer !== controller) {
            activeVoicePlayer.pause();
        }

        audioEl.playbackRate = VOICE_SPEEDS[globalVoiceSpeedIndex];
        activeVoicePlayer = controller;

        try {
            await audioEl.play();
        } catch (err) {
            console.error('Voice playback error:', err);
            setPlayingState(false);
            if (activeVoicePlayer === controller) activeVoicePlayer = null;
            showChatNotice('پخش این پیام صوتی با خطا مواجه شد.');
        }
    });

    speedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        globalVoiceSpeedIndex = (globalVoiceSpeedIndex + 1) % VOICE_SPEEDS.length;
        const rate = VOICE_SPEEDS[globalVoiceSpeedIndex];
        audioEl.playbackRate = rate;
        document.querySelectorAll('.tg-voice-speed-btn').forEach((btn) => {
            btn.textContent = `${rate}x`;
        });
    });

    function seekFromClientX(clientX) {
        const rect = waveEl.getBoundingClientRect();
        if (!rect.width) return;
        const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        const total = getEffectiveDuration();
        if (total > 0) {
            try {
                audioEl.currentTime = ratio * total;
                updateProgressUI();
            } catch (_) {}
        }
    }

    let isDraggingWave = false;
    waveEl.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        isDraggingWave = true;
        waveEl.setPointerCapture?.(e.pointerId);
        seekFromClientX(e.clientX);
    });
    waveEl.addEventListener('pointermove', (e) => {
        if (!isDraggingWave) return;
        e.stopPropagation();
        seekFromClientX(e.clientX);
    });
    waveEl.addEventListener('pointerup', (e) => {
        if (!isDraggingWave) return;
        isDraggingWave = false;
        waveEl.releasePointerCapture?.(e.pointerId);
    });
    waveEl.addEventListener('pointercancel', () => {
        isDraggingWave = false;
    });

    audioEl.addEventListener('loadedmetadata', updateProgressUI);
    audioEl.addEventListener('timeupdate', updateProgressUI);
    audioEl.addEventListener('play', () => {
        setPlayingState(true);
        updateProgressUI();
    });
    audioEl.addEventListener('pause', () => {
        setPlayingState(false);
        if (activeVoicePlayer === controller) {
            activeVoicePlayer = null;
        }
    });
    playerEl._playVoice = () => {
        if (audioEl.paused) playBtn.click();
    };

    audioEl.addEventListener('ended', () => {
        audioEl.currentTime = 0;
        setPlayingState(false);
        barEls.forEach((bar) => bar.classList.remove('played'));
        timeEl.textContent = formatVoiceDuration(getEffectiveDuration());
        if (activeVoicePlayer === controller) {
            activeVoicePlayer = null;
        }
        playNextVoiceAfter(msgId);
    });

    return playerEl;
}

function getSupportedAudioMimeType() {
    if (typeof MediaRecorder === 'undefined') return '';
    const candidates = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
        'audio/ogg;codecs=opus'
    ];
    for (const mime of candidates) {
        if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(mime)) {
            return mime;
        }
    }
    return '';
}

function formatVoiceDuration(sec) {
    const total = Math.max(0, Math.round(Number(sec) || 0));
    const m = String(Math.floor(total / 60)).padStart(2, '0');
    const s = String(total % 60).padStart(2, '0');
    return `${m}:${s}`;
}

function stopVoiceStreamTracks() {
    if (voiceTimerInterval) {
        clearInterval(voiceTimerInterval);
        voiceTimerInterval = null;
    }
    if (voiceStream) {
        voiceStream.getTracks().forEach((track) => {
            try {
                track.stop();
            } catch (_) {}
        });
        voiceStream = null;
    }
}

function resetVoiceRecordingUI() {
    if (voiceRecordBarEl) voiceRecordBarEl.classList.add('hidden');
    if (voiceRecordTimerEl) voiceRecordTimerEl.textContent = `00:00 / 00:${MAX_VOICE_SECONDS}`;
    updateBlockUI();
}

function readBlobAsDataUrl(blob) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = () => reject(new Error('BLOB_READ_ERROR'));
        reader.readAsDataURL(blob);
    });
}

window.startVoiceRecording = async function () {
    if (!currentUser || !firebaseReady || isStartingVoice) return;
    if (mediaRecorder && mediaRecorder.state === 'recording') return;

    if (isPrivateRoom(activeRoomId) && activeTargetUser && (blockedUsersMap[activeTargetUser.uid] || isBlockedByTarget)) {
        showChatNotice('امکان ارسال پیام صوتی در این گفتگو وجود ندارد.');
        return;
    }

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        showChatNotice('مرورگر شما از ضبط پیام صوتی پشتیبانی نمی‌کند.');
        return;
    }

    isStartingVoice = true;
    stopActiveVoicePlayback();
    stopMyTypingStatus();
    if (editingMessageId) {
        cancelEditMessage();
    }
    emojiPicker.classList.add('hidden');

    try {
        voiceStream = await navigator.mediaDevices.getUserMedia({
            audio: {
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true,
                channelCount: 1
            }
        });
    } catch (err) {
        console.error(err);
        isStartingVoice = false;
        showChatNotice('دسترسی به میکروفون رد شد یا میکروفون پیدا نشد.');
        return;
    }

    isStartingVoice = false;
    if (!currentUser) {
        stopVoiceStreamTracks();
        return;
    }

    voiceChunks = [];
    voiceCanceled = false;
    voiceRoomAtStart = activeRoomId;
    voiceTargetAtStart = activeTargetUser;
    voiceStartTime = Date.now();

    const mimeType = getSupportedAudioMimeType();
    try {
        const options = mimeType
            ? { mimeType, audioBitsPerSecond: 48000 }
            : { audioBitsPerSecond: 48000 };
        mediaRecorder = new MediaRecorder(voiceStream, options);
    } catch (_) {
        try {
            mediaRecorder = new MediaRecorder(voiceStream);
        } catch (err) {
            console.error(err);
            stopVoiceStreamTracks();
            showChatNotice('خطا در شروع ضبط صدا در این مرورگر.');
            return;
        }
    }

    mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
            voiceChunks.push(e.data);
        }
    };

    mediaRecorder.onstop = async () => {
        const wasCanceled = voiceCanceled;
        const elapsedMs = Date.now() - voiceStartTime;
        const durationSec = Math.min(MAX_VOICE_SECONDS, Math.max(1, Math.round(elapsedMs / 1000)));
        const roomToSend = voiceRoomAtStart;
        const targetToSend = voiceTargetAtStart;
        const replyData = replyingToMessage ? { ...replyingToMessage } : null;
        const recorderMime = mediaRecorder?.mimeType || mimeType || 'audio/webm';
        const chunksCopy = voiceChunks.slice();

        mediaRecorder = null;
        voiceChunks = [];
        stopVoiceStreamTracks();
        resetVoiceRecordingUI();

        if (wasCanceled || chunksCopy.length === 0 || !currentUser || !firebaseReady) return;

        showChatNotice('در حال ارسال پیام صوتی...', true, 0);

        try {
            const blob = new Blob(chunksCopy, { type: recorderMime });
            const rawAudioDataUrl = await readBlobAsDataUrl(blob);

            if (!isValidAudioDataUrl(rawAudioDataUrl)) {
                throw new Error('INVALID_AUDIO_DATA');
            }
            if (rawAudioDataUrl.length > MAX_AUDIO_DATA_URL_LENGTH) {
                throw new Error('AUDIO_TOO_LARGE');
            }

            const timeStr = getCurrentTime();
            const payload = {
                audio: rawAudioDataUrl,
                audioDuration: durationSec,
                senderUid: currentUser.uid,
                senderKey: currentUser.key,
                senderName: currentUser.username,
                time: timeStr,
                timestamp: fb.serverTimestamp()
            };
            if (replyData) {
                payload.replyTo = replyData;
            }

            await fb.push(fb.ref(db, `messages/${roomToSend}`), payload);
            playChatSound('send');
            if (isPrivateRoom(roomToSend) && targetToSend) {
                syncPrivateChatContacts(targetToSend, '🎤 پیام صوتی', timeStr);
            } else if (isGroupRoom(roomToSend)) {
                updateGroupLastMessage(roomToSend, '🎤 پیام صوتی', timeStr);
            }
            cancelReplyMessage();
            hideChatNotice();
        } catch (err) {
            console.error(err);
            if (err?.message === 'AUDIO_TOO_LARGE') {
                showChatNotice('حجم پیام صوتی زیاد شد. لطفاً ویس کوتاه‌تری ضبط کنید.');
            } else if (isPermissionDeniedError(err)) {
                showChatNotice('ارسال پیام صوتی مجاز نیست. Rules جدید فایربیس را ثبت کنید.');
            } else {
                showChatNotice('خطا در ارسال پیام صوتی! اتصال اینترنت را بررسی کنید.');
            }
        }
    };

    if (chatForm) chatForm.classList.add('hidden');
    if (voiceRecordBarEl) voiceRecordBarEl.classList.remove('hidden');
    if (voiceRecordTimerEl) voiceRecordTimerEl.textContent = `00:00 / 00:${MAX_VOICE_SECONDS}`;

    mediaRecorder.start(250);

    voiceTimerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - voiceStartTime) / 1000);
        if (voiceRecordTimerEl) {
            voiceRecordTimerEl.textContent = `${formatVoiceDuration(elapsed)} / 00:${MAX_VOICE_SECONDS}`;
        }
        if (elapsed >= MAX_VOICE_SECONDS) {
            finishVoiceRecording();
        }
    }, 300);
};

window.finishVoiceRecording = function () {
    if (!mediaRecorder || mediaRecorder.state !== 'recording') return;
    voiceCanceled = false;
    try {
        mediaRecorder.stop();
    } catch (_) {
        stopVoiceStreamTracks();
        resetVoiceRecordingUI();
    }
};

window.cancelVoiceRecording = function () {
    voiceCanceled = true;
    isStartingVoice = false;
    if (mediaRecorder && mediaRecorder.state === 'recording') {
        try {
            mediaRecorder.stop();
        } catch (_) {}
    } else {
        stopVoiceStreamTracks();
        resetVoiceRecordingUI();
    }
};

// ==================== مدیریت گروه‌های خصوصی ====================
window.openGroupModal = function (defaultTab = 'create') {
    if (!currentUser || !groupModalEl) return;
    document.getElementById('group-modal-error').classList.add('hidden');
    document.getElementById('create-group-form').reset();
    document.getElementById('join-group-form').reset();
    const wasHidden = groupModalEl.classList.contains('hidden');
    switchGroupModalTab(defaultTab, false);
    openAnimatedModal(groupModalEl);
    if (wasHidden) pushOverlayHistory('group');
};

window.closeGroupModal = function (instant = false) {
    if (!groupModalEl) return;
    const wasOpen = !groupModalEl.classList.contains('hidden') && !groupModalEl.classList.contains('is-closing');
    closeAnimatedModal(groupModalEl, instant);
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.switchGroupModalTab = function (tab, shouldFocus = true) {
    const createForm = document.getElementById('create-group-form');
    const joinForm = document.getElementById('join-group-form');
    const createTab = document.getElementById('tab-create-group');
    const joinTab = document.getElementById('tab-join-group');
    const errEl = document.getElementById('group-modal-error');

    if (errEl) errEl.classList.add('hidden');

    const isCreate = tab === 'create';
    createForm.classList.toggle('hidden', !isCreate);
    joinForm.classList.toggle('hidden', isCreate);
    createTab.classList.toggle('active', isCreate);
    joinTab.classList.toggle('active', !isCreate);

    if (shouldFocus && window.innerWidth > 768) {
        setTimeout(() => {
            if (isCreate) {
                document.getElementById('group-name-input')?.focus();
            } else {
                document.getElementById('join-group-code-input')?.focus();
            }
        }, 40);
    }
};

window.createPrivateGroup = async function (event) {
    event.preventDefault();
    if (!currentUser || !firebaseReady) return;

    const name = document.getElementById('group-name-input').value.trim();
    const description = document.getElementById('group-desc-input').value.trim();
    const errEl = document.getElementById('group-modal-error');
    const submitBtn = document.getElementById('create-group-btn');

    if (!name || name.length > 40) {
        errEl.textContent = 'نام گروه باید بین ۱ تا ۴۰ کاراکتر باشد.';
        errEl.classList.remove('hidden');
        return;
    }

    errEl.classList.add('hidden');
    if (submitBtn) submitBtn.disabled = true;

    try {
        let code = generateGroupInviteCode();
        let groupId = `grp_${code}`;

        const existingSnap = await fb.get(fb.ref(db, `groups/${groupId}`));
        if (existingSnap.exists()) {
            code = generateGroupInviteCode();
            groupId = `grp_${code}`;
        }

        const nowTs = fb.serverTimestamp();
        const groupPayload = {
            id: groupId,
            code,
            name,
            description: description || '',
            avatarColor: 'emerald',
            createdBy: currentUser.uid,
            createdByName: currentUser.username,
            createdAt: nowTs,
            updatedAt: nowTs,
            members: {
                [currentUser.uid]: {
                    uid: currentUser.uid,
                    username: currentUser.username,
                    key: currentUser.key,
                    role: 'admin',
                    joinedAt: nowTs
                }
            }
        };

        await fb.set(fb.ref(db, `groups/${groupId}`), groupPayload);
        await fb.set(fb.ref(db, `userGroups/${currentUser.uid}/${groupId}`), {
            id: groupId,
            joinedAt: nowTs
        });

        groupDetailsMap[groupId] = {
            ...groupPayload,
            createdAt: Date.now(),
            updatedAt: Date.now()
        };

        closeGroupModal();
        selectRoom(groupId, null, true);
        showChatNotice(`گروه «${name}» ساخته شد! کد دعوت: ${code}`, true, 5500);
    } catch (err) {
        console.error(err);
        errEl.textContent = isPermissionDeniedError(err)
            ? 'ساخت گروه مجاز نیست. Rules جدید فایربیس را ثبت کنید.'
            : 'خطا در ساخت گروه! اتصال اینترنت را بررسی کنید.';
        errEl.classList.remove('hidden');
    } finally {
        if (submitBtn) submitBtn.disabled = false;
    }
};

window.joinPrivateGroup = async function (event) {
    event.preventDefault();
    if (!currentUser || !firebaseReady) return;

    const rawCode = document.getElementById('join-group-code-input').value.trim().toUpperCase();
    const cleanCode = rawCode.replace(/^GRP_/i, '').replace(/[^A-Z0-9]/g, '');
    const errEl = document.getElementById('group-modal-error');
    const submitBtn = document.getElementById('join-group-btn');

    if (!GROUP_CODE_REGEX.test(cleanCode)) {
        errEl.textContent = 'کد دعوت نامعتبر است (باید ۶ تا ۱۰ حرف انگلیسی یا عدد باشد).';
        errEl.classList.remove('hidden');
        return;
    }

    errEl.classList.add('hidden');
    if (submitBtn) submitBtn.disabled = true;

    const groupId = `grp_${cleanCode}`;

    try {
        const snap = await fb.get(fb.ref(db, `groups/${groupId}`));
        if (!snap.exists()) {
            errEl.textContent = `گروهی با کد دعوت ${cleanCode} پیدا نشد.`;
            errEl.classList.remove('hidden');
            return;
        }

        const groupData = snap.val();
        const nowTs = fb.serverTimestamp();

        if (!groupData.members?.[currentUser.uid]) {
            await fb.set(fb.ref(db, `groups/${groupId}/members/${currentUser.uid}`), {
                uid: currentUser.uid,
                username: currentUser.username,
                key: currentUser.key,
                role: 'member',
                joinedAt: nowTs
            });
        }

        await fb.set(fb.ref(db, `userGroups/${currentUser.uid}/${groupId}`), {
            id: groupId,
            joinedAt: nowTs
        });

        groupDetailsMap[groupId] = {
            ...groupData,
            members: {
                ...(groupData.members || {}),
                [currentUser.uid]: {
                    uid: currentUser.uid,
                    username: currentUser.username,
                    key: currentUser.key,
                    role: groupData.createdBy === currentUser.uid ? 'admin' : 'member',
                    joinedAt: Date.now()
                }
            }
        };

        closeGroupModal();
        selectRoom(groupId, null, true);
        showChatNotice(`با موفقیت عضو گروه «${groupData.name}» شدید!`, true, 3500);
    } catch (err) {
        console.error(err);
        errEl.textContent = isPermissionDeniedError(err)
            ? 'عضویت در گروه مجاز نیست. Rules جدید فایربیس را ثبت کنید.'
            : 'خطا در عضویت در گروه! اتصال اینترنت را بررسی کنید.';
        errEl.classList.remove('hidden');
    } finally {
        if (submitBtn) submitBtn.disabled = false;
    }
};

function syncGroupListeners() {
    const activeGroupIds = new Set(Object.keys(userGroupsMap));

    for (const [groupId, unsub] of groupUnsubs.entries()) {
        if (!activeGroupIds.has(groupId)) {
            unsub();
            groupUnsubs.delete(groupId);
            delete groupDetailsMap[groupId];
        }
    }

    activeGroupIds.forEach((groupId) => {
        syncRoomTypingListener(groupId);
        if (groupUnsubs.has(groupId)) return;

        const unsub = fb.onValue(
            fb.ref(db, `groups/${groupId}`),
            (snap) => {
                if (!currentUser) return;
                if (snap.exists()) {
                    const gData = snap.val();
                    if (gData && gData.createdBy !== currentUser.uid && (!gData.members || !gData.members[currentUser.uid])) {
                        delete groupDetailsMap[groupId];
                        fb.remove(fb.ref(db, `userGroups/${currentUser.uid}/${groupId}`)).catch(() => {});
                        renderUsersList(searchChatInput?.value || '');
                        if (activeRoomId === groupId) {
                            closeGroupInfoModal();
                            showChatNotice('شما از این گروه حذف شدید.', false, 3500);
                            selectRoom(getSavedRoomId(), null, false);
                            backToChatList();
                        }
                        return;
                    }
                    groupDetailsMap[groupId] = gData;
                    renderUsersList(searchChatInput?.value || '');
                    updateActiveHeaderStatus();
                    renderPinnedBanner();
                } else {
                    delete groupDetailsMap[groupId];
                    renderUsersList(searchChatInput?.value || '');
                }
            },
            () => {}
        );
        groupUnsubs.set(groupId, unsub);
    });
}

async function updateGroupLastMessage(groupId, previewText, timeStr) {
    if (!currentUser || !groupId) return;
    const cleanPreview = String(previewText || '').slice(0, 120);
    const cleanTime = String(timeStr || '').slice(0, 20);
    const senderLabel = getUserDisplayLabel(currentUser).slice(0, 40);

    await fb.update(fb.ref(db, `groups/${groupId}`), {
        lastMessage: cleanPreview,
        lastMessageTime: cleanTime,
        lastSenderName: senderLabel,
        updatedAt: fb.serverTimestamp()
    }).catch(() => {});

    const group = groupDetailsMap[groupId];
    if (group?.members && typeof group.members === 'object') {
        const memberUids = Object.keys(group.members).filter((uid) => uid !== currentUser.uid);
        sendPushToUids(memberUids, group.name || 'گروه نوا چت', `${senderLabel}: ${cleanPreview}`, groupId);
    }
}

function updateEditGroupPreviewUI() {
    const previewEl = document.getElementById('edit-group-preview-avatar');
    const removeBtn = document.getElementById('remove-group-avatar-btn');
    const nameInput = document.getElementById('edit-group-name-input');
    const draftName = nameInput ? nameInput.value.trim() : '';

    applyGroupAvatarToElement(previewEl, {
        name: draftName || 'G',
        avatar: draftGroupAvatarDataUrl,
        avatarColor: draftGroupAvatarColor
    });

    if (removeBtn) {
        removeBtn.classList.toggle('hidden', !isValidImageDataUrl(draftGroupAvatarDataUrl));
    }

    document.querySelectorAll('#group-avatar-color-swatches .color-swatch').forEach((btn) => {
        btn.classList.toggle('selected', btn.dataset.color === draftGroupAvatarColor);
    });
}

window.openEditGroupModal = function () {
    if (!currentUser || !editGroupModalEl || !isGroupRoom(activeRoomId)) return;
    const group = groupDetailsMap[activeRoomId];
    if (!group || group.createdBy !== currentUser.uid) return;

    closeGroupInfoModal();

    draftGroupAvatarDataUrl = isValidImageDataUrl(group.avatar) ? group.avatar : null;
    draftGroupAvatarColor = getSafeAvatarColor(group.avatarColor || 'emerald');

    document.getElementById('edit-group-name-input').value = group.name || '';
    document.getElementById('edit-group-desc-input').value = group.description || '';
    document.getElementById('edit-group-error').classList.add('hidden');

    const wasHidden = editGroupModalEl.classList.contains('hidden');
    updateEditGroupPreviewUI();
    editGroupModalEl.classList.remove('hidden');
    if (wasHidden) pushOverlayHistory('edit-group');
};

window.closeEditGroupModal = function (instant = false) {
    if (!editGroupModalEl) return;
    const wasOpen = !editGroupModalEl.classList.contains('hidden');
    editGroupModalEl.classList.add('hidden');
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.selectGroupAvatarColor = function (colorKey) {
    draftGroupAvatarColor = getSafeAvatarColor(colorKey);
    updateEditGroupPreviewUI();
};

window.removeDraftGroupAvatar = function () {
    draftGroupAvatarDataUrl = null;
    updateEditGroupPreviewUI();
};

window.handleGroupAvatarUpload = async function (event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const errEl = document.getElementById('edit-group-error');
    errEl.classList.add('hidden');

    if (!file.type.startsWith('image/')) {
        errEl.textContent = 'فقط فایل‌های تصویری مجاز هستند.';
        errEl.classList.remove('hidden');
        return;
    }

    if (file.size > MAX_RAW_IMAGE_BYTES) {
        errEl.textContent = 'حجم فایل انتخاب‌شده خیلی زیاد است.';
        errEl.classList.remove('hidden');
        return;
    }

    try {
        const rawUrl = await readFileAsDataUrl(file);
        const img = await loadImageElement(rawUrl);

        let dataUrl = canvasToSquareAvatar(img, 200, 0.78);
        if (dataUrl.length > MAX_AVATAR_DATA_URL_LENGTH) {
            dataUrl = canvasToSquareAvatar(img, 160, 0.62);
        }
        if (dataUrl.length > MAX_AVATAR_DATA_URL_LENGTH) {
            dataUrl = canvasToSquareAvatar(img, 128, 0.5);
        }
        if (dataUrl.length > MAX_AVATAR_DATA_URL_LENGTH) {
            throw new Error('AVATAR_TOO_LARGE');
        }

        draftGroupAvatarDataUrl = dataUrl;
        updateEditGroupPreviewUI();
    } catch (err) {
        console.error(err);
        errEl.textContent = 'خطا در پردازش عکس گروه. تصویر دیگری امتحان کنید.';
        errEl.classList.remove('hidden');
    }
};

window.saveGroupProfile = async function (event) {
    event.preventDefault();
    if (!currentUser || !firebaseReady || !isGroupRoom(activeRoomId)) return;

    const groupId = activeRoomId;
    const group = groupDetailsMap[groupId];
    if (!group || group.createdBy !== currentUser.uid) return;

    const name = document.getElementById('edit-group-name-input').value.trim();
    const description = document.getElementById('edit-group-desc-input').value.trim();
    const errEl = document.getElementById('edit-group-error');
    const saveBtn = document.getElementById('save-group-btn');

    if (!name || name.length > 40) {
        errEl.textContent = 'نام گروه باید بین ۱ تا ۴۰ کاراکتر باشد.';
        errEl.classList.remove('hidden');
        return;
    }
    if (description.length > 120) {
        errEl.textContent = 'توضیحات گروه حداکثر ۱۲۰ کاراکتر می‌تواند باشد.';
        errEl.classList.remove('hidden');
        return;
    }

    errEl.classList.add('hidden');
    if (saveBtn) saveBtn.disabled = true;

    try {
        const updates = {
            name,
            description: description || null,
            avatarColor: draftGroupAvatarColor,
            avatar: isValidImageDataUrl(draftGroupAvatarDataUrl) ? draftGroupAvatarDataUrl : null
        };

        await fb.update(fb.ref(db, `groups/${groupId}`), updates);

        groupDetailsMap[groupId] = {
            ...group,
            name,
            description: description || '',
            avatarColor: draftGroupAvatarColor,
            avatar: isValidImageDataUrl(draftGroupAvatarDataUrl) ? draftGroupAvatarDataUrl : ''
        };

        renderUsersList(searchChatInput?.value || '');
        updateActiveHeaderStatus();
        closeEditGroupModal();
        showChatNotice('تغییرات گروه با موفقیت ذخیره شد.', true, 2800);
    } catch (err) {
        console.error(err);
        errEl.textContent = isPermissionDeniedError(err)
            ? 'ویرایش گروه مجاز نیست. Rules جدید فایربیس را ثبت کنید.'
            : 'خطا در ذخیره تغییرات گروه! اتصال اینترنت را بررسی کنید.';
        errEl.classList.remove('hidden');
    } finally {
        if (saveBtn) saveBtn.disabled = false;
    }
};

window.openGroupInfoModal = function () {
    if (!groupInfoModalEl || !isGroupRoom(activeRoomId)) return;
    const group = groupDetailsMap[activeRoomId];
    if (!group) return;

    const membersObj = group.members && typeof group.members === 'object' ? group.members : {};
    const membersList = Object.values(membersObj).filter((m) => m && m.uid && m.username);
    const isAdmin = group.createdBy === currentUser.uid;

    const avatarEl = document.getElementById('group-info-avatar');
    const nameEl = document.getElementById('group-info-name');
    const countEl = document.getElementById('group-info-count');
    const descEl = document.getElementById('group-info-desc');
    const codeEl = document.getElementById('group-invite-code');
    const listEl = document.getElementById('group-members-list');
    const editBtn = document.getElementById('open-edit-group-btn');

    applyGroupAvatarToElement(avatarEl, group);
    avatarEl.onclick = isValidImageDataUrl(group.avatar) ? () => openImageLightbox(group.avatar) : null;
    avatarEl.style.cursor = isValidImageDataUrl(group.avatar) ? 'zoom-in' : 'default';

    nameEl.textContent = group.name || 'گروه خصوصی';
    countEl.textContent = `${formatNum(membersList.length)} ${t('memberWord')}`;

    const descText = typeof group.description === 'string' ? group.description.trim() : '';
    descEl.textContent = descText || t('noGroupDesc');
    descEl.style.opacity = descText ? '1' : '0.6';

    codeEl.textContent = group.code || activeRoomId.replace(/^grp_/, '');

    if (editBtn) {
        editBtn.classList.toggle('hidden', !isAdmin);
    }

    listEl.textContent = '';
    membersList
        .sort((a, b) => Number(b.uid === group.createdBy) - Number(a.uid === group.createdBy))
        .forEach((member) => {
            const row = document.createElement('div');
            row.className = 'group-member-row';

            const uname = document.createElement('span');
            uname.setAttribute('dir', 'ltr');
            uname.textContent = `@${member.username}${member.uid === currentUser.uid ? (isEnglish() ? ' (You)' : ' (شما)') : ''}`;
            row.appendChild(uname);

            if (member.uid === group.createdBy) {
                const badge = document.createElement('span');
                badge.className = 'group-admin-badge';
                badge.textContent = t('creatorBadge');
                row.appendChild(badge);
            } else if (isAdmin && member.uid !== currentUser.uid) {
                const kickBtn = document.createElement('button');
                kickBtn.type = 'button';
                kickBtn.className = 'kick-member-btn';
                kickBtn.textContent = t('kickBtn');
                kickBtn.title = `حذف @${member.username} از گروه`;
                kickBtn.addEventListener('click', () => kickGroupMember(activeRoomId, member.uid, member.username, kickBtn));
                row.appendChild(kickBtn);
            }

            listEl.appendChild(row);
        });

    renderSharedMedia('group', 'photos');
    const wasHidden = groupInfoModalEl.classList.contains('hidden');
    groupInfoModalEl.classList.remove('hidden');
    if (wasHidden) pushOverlayHistory('group-info');
};

window.closeGroupInfoModal = function (instant = false) {
    if (!groupInfoModalEl) return;
    const wasOpen = !groupInfoModalEl.classList.contains('hidden');
    groupInfoModalEl.classList.add('hidden');
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.copyActiveGroupCode = async function () {
    const code = document.getElementById('group-invite-code')?.textContent?.trim();
    if (!code) return;

    try {
        await navigator.clipboard.writeText(code);
        showChatNotice(`کد دعوت ${code} کپی شد!`, true, 2600);
    } catch (_) {
        showChatNotice(`کد دعوت گروه: ${code}`, true, 4000);
    }
};

async function kickGroupMember(groupId, memberUid, memberUsername, btnEl) {
    if (!currentUser || !firebaseReady || !groupId || !memberUid) return;
    const group = groupDetailsMap[groupId];
    if (!group || group.createdBy !== currentUser.uid || memberUid === currentUser.uid) return;

    if (btnEl) btnEl.disabled = true;
    try {
        await fb.remove(fb.ref(db, `groups/${groupId}/members/${memberUid}`));
        await fb.remove(fb.ref(db, `userGroups/${memberUid}/${groupId}`)).catch(() => {});
        if (groupDetailsMap[groupId]?.members) {
            delete groupDetailsMap[groupId].members[memberUid];
        }
        openGroupInfoModal();
        showChatNotice(`کاربر @${memberUsername} از گروه حذف شد.`, true, 2800);
    } catch (err) {
        console.error(err);
        showChatNotice(
            isPermissionDeniedError(err)
                ? 'حذف عضو مجاز نیست. Rules فایربیس را بررسی کنید.'
                : 'خطا در حذف عضو از گروه!'
        );
    } finally {
        if (btnEl) btnEl.disabled = false;
    }
}

window.leaveActiveGroup = async function () {
    if (!currentUser || !firebaseReady || !isGroupRoom(activeRoomId)) return;
    const groupId = activeRoomId;
    const leaveBtn = document.getElementById('leave-group-btn');
    if (leaveBtn) leaveBtn.disabled = true;

    try {
        await Promise.allSettled([
            fb.remove(fb.ref(db, `groups/${groupId}/members/${currentUser.uid}`)),
            fb.remove(fb.ref(db, `userGroups/${currentUser.uid}/${groupId}`))
        ]);
        closeGroupInfoModal();
        showChatNotice('از گروه خارج شدید.', true, 2800);
        selectRoom(getSavedRoomId(), null, false);
        backToChatList();
    } catch (err) {
        console.error(err);
        showChatNotice('خطا در خروج از گروه!');
    } finally {
        if (leaveBtn) leaveBtn.disabled = false;
    }
};

window.openActiveChatDetails = function () {
    if (isGroupRoom(activeRoomId)) {
        openGroupInfoModal();
    } else if (isPrivateRoom(activeRoomId)) {
        openTargetProfileModal();
    }
};

// ==================== بلاک و مدیریت مخاطب ====================
function updateBlockUI() {
    const isPrivate = isPrivateRoom(activeRoomId) && Boolean(activeTargetUser);
    const iBlocked = isPrivate && Boolean(blockedUsersMap[activeTargetUser.uid]);
    const blockBtn = document.getElementById('block-user-btn');
    const removeContactBtn = document.getElementById('remove-contact-btn');

    if (blockBtn && isPrivate) {
        blockBtn.textContent = iBlocked ? t('unblockUser') : t('blockUser');
    }
    if (removeContactBtn && isPrivate) {
        removeContactBtn.classList.toggle('hidden', !contactsMap[activeTargetUser.key]);
    }

    if (!blockedBannerEl || !chatForm) return;
    const isRecordingVoice = mediaRecorder && mediaRecorder.state === 'recording';

    if (isPrivate && iBlocked) {
        blockedBannerTextEl.textContent = t('youBlockedUser');
        unblockBannerBtnEl.classList.remove('hidden');
        blockedBannerEl.classList.remove('hidden');
        chatForm.classList.add('hidden');
        cancelEditMessage();
        cancelReplyMessage();
    } else if (isPrivate && isBlockedByTarget) {
        blockedBannerTextEl.textContent = t('cannotSendBlocked');
        unblockBannerBtnEl.classList.add('hidden');
        blockedBannerEl.classList.remove('hidden');
        chatForm.classList.add('hidden');
        cancelEditMessage();
        cancelReplyMessage();
    } else {
        blockedBannerEl.classList.add('hidden');
        if (!isRecordingVoice) {
            chatForm.classList.remove('hidden');
        }
    }
}

window.toggleBlockActiveUser = async function () {
    if (!currentUser || !firebaseReady || !isPrivateRoom(activeRoomId) || !activeTargetUser) return;

    const targetUid = activeTargetUser.uid;
    const isCurrentlyBlocked = Boolean(blockedUsersMap[targetUid]);
    const blockRef = fb.ref(db, `blocked/${currentUser.uid}/${targetUid}`);

    try {
        if (isCurrentlyBlocked) {
            await fb.remove(blockRef);
            showChatNotice('کاربر از حالت بلاک خارج شد.', true, 2800);
        } else {
            await fb.set(blockRef, true);
            showChatNotice('کاربر بلاک شد. دیگر پیامی از او دریافت نمی‌کنید.', true, 3200);
        }
        closeViewProfileModal();
    } catch (err) {
        console.error(err);
        showChatNotice(
            isPermissionDeniedError(err)
                ? 'عملیات بلاک مجاز نیست. Rules جدید فایربیس را ثبت کنید.'
                : 'خطا در تغییر وضعیت بلاک!'
        );
    }
};

window.removeActiveContact = async function () {
    if (!currentUser || !firebaseReady || !isPrivateRoom(activeRoomId) || !activeTargetUser) return;

    const targetKey = activeTargetUser.key;
    try {
        await fb.remove(fb.ref(db, `contacts/${currentUser.uid}/${targetKey}`));
        closeViewProfileModal();
        showChatNotice('مخاطب از لیست شما حذف شد.', true, 2800);
        selectRoom(getSavedRoomId(), null, false);
        backToChatList();
    } catch (err) {
        console.error(err);
        showChatNotice('خطا در حذف مخاطب از لیست!');
    }
};

window.openTargetProfileModal = function () {
    if (!viewProfileModalEl || !isPrivateRoom(activeRoomId) || !activeTargetUser) return;

    const user = contactProfilesMap[activeTargetUser.key] || activeTargetUser;
    const isOnline = user.online === true;

    const avatarEl = document.getElementById('view-profile-avatar');
    const nameEl = document.getElementById('view-profile-name');
    const usernameEl = document.getElementById('view-profile-username');
    const statusEl = document.getElementById('view-profile-status');
    const bioEl = document.getElementById('view-profile-bio');

    applyAvatarToElement(avatarEl, user);
    avatarEl.onclick = isValidImageDataUrl(user.avatar) ? () => openImageLightbox(user.avatar) : null;
    avatarEl.style.cursor = isValidImageDataUrl(user.avatar) ? 'zoom-in' : 'default';

    nameEl.textContent = getUserDisplayLabel(user);
    usernameEl.textContent = `@${user.username}`;
    statusEl.textContent = isOnline ? t('onlineDot') : formatLastSeen(user.lastSeen);
    statusEl.style.color = isOnline ? '#10b981' : '#94a3b8';

    const bioText = typeof user.bio === 'string' ? user.bio.trim() : '';
    bioEl.textContent = bioText || t('noBio');
    bioEl.style.opacity = bioText ? '1' : '0.6';

    renderSharedMedia('contact', 'photos');
    const wasHidden = viewProfileModalEl.classList.contains('hidden');
    updateBlockUI();
    viewProfileModalEl.classList.remove('hidden');
    if (wasHidden) pushOverlayHistory('view-profile');
};

window.closeViewProfileModal = function (instant = false) {
    if (!viewProfileModalEl) return;
    const wasOpen = !viewProfileModalEl.classList.contains('hidden');
    viewProfileModalEl.classList.add('hidden');
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

// ==================== جستجو داخل پیام‌ها ====================
window.toggleChatSearch = function () {
    if (!chatSearchBarEl) return;
    if (chatSearchBarEl.classList.contains('hidden')) {
        chatSearchBarEl.classList.remove('hidden');
        chatSearchInputEl.focus();
        runChatSearch();
    } else {
        closeChatSearch();
    }
};

window.closeChatSearch = function () {
    if (!chatSearchBarEl) return;
    chatSearchBarEl.classList.add('hidden');
    if (chatSearchInputEl) chatSearchInputEl.value = '';
    if (chatSearchCountEl) chatSearchCountEl.textContent = '';
    chatSearchMatches = [];
    chatSearchIndex = -1;
};

function runChatSearch() {
    const query = (chatSearchInputEl?.value || '').trim().toLowerCase();
    chatSearchMatches = [];
    chatSearchIndex = -1;

    if (!query) {
        if (chatSearchCountEl) chatSearchCountEl.textContent = '';
        return;
    }

    messagesData.forEach((msg, msgId) => {
        if (!msg || !messageElements.has(msgId)) return;
        const text = typeof msg.text === 'string' ? msg.text.toLowerCase() : '';
        if (text.includes(query)) {
            chatSearchMatches.push(msgId);
        }
    });

    if (chatSearchMatches.length === 0) {
        if (chatSearchCountEl) chatSearchCountEl.textContent = '۰ نتیجه';
        return;
    }

    chatSearchIndex = chatSearchMatches.length - 1;
    focusChatSearchMatch();
}

function focusChatSearchMatch() {
    if (chatSearchMatches.length === 0 || chatSearchIndex < 0) return;
    const msgId = chatSearchMatches[chatSearchIndex];
    if (chatSearchCountEl) {
        chatSearchCountEl.textContent = `${formatNum(chatSearchIndex + 1)} ${isEnglish() ? 'of' : 'از'} ${formatNum(chatSearchMatches.length)}`;
    }
    jumpToMessage(msgId);
}

window.navigateChatSearch = function (delta) {
    if (chatSearchMatches.length === 0) return;
    chatSearchIndex = (chatSearchIndex + delta + chatSearchMatches.length) % chatSearchMatches.length;
    focusChatSearchMatch();
};

if (chatSearchInputEl) {
    chatSearchInputEl.addEventListener('input', runChatSearch);
    chatSearchInputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            navigateChatSearch(e.shiftKey ? -1 : 1);
        }
    });
}

window.togglePasswordVisibility = function () {
    const passwordInput = document.getElementById('password-input');
    const eyeOpen = document.getElementById('eye-open-icon');
    const eyeClosed = document.getElementById('eye-closed-icon');
    const toggleBtn = document.getElementById('password-toggle-btn');
    if (!passwordInput || !eyeOpen || !eyeClosed) return;

    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    eyeOpen.classList.toggle('hidden', isHidden);
    eyeClosed.classList.toggle('hidden', !isHidden);
    if (toggleBtn) {
        toggleBtn.title = isHidden ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور';
    }
};

let lbScale = 1;
let lbX = 0;
let lbY = 0;

function applyLightboxTransform(interacting = false) {
    if (!lightboxImgEl) return;
    if (lbScale <= 1.01) {
        lbScale = 1;
        lbX = 0;
        lbY = 0;
    } else {
        const maxX = (lightboxImgEl.offsetWidth * (lbScale - 1)) / 2 + 40;
        const maxY = (lightboxImgEl.offsetHeight * (lbScale - 1)) / 2 + 40;
        lbX = Math.max(-maxX, Math.min(maxX, lbX));
        lbY = Math.max(-maxY, Math.min(maxY, lbY));
    }
    lightboxImgEl.classList.toggle('is-zoomed', lbScale > 1);
    lightboxImgEl.classList.toggle('is-interacting', interacting);
    lightboxImgEl.style.transform = `translate3d(${lbX}px, ${lbY}px, 0) scale(${lbScale})`;
}

function resetLightboxZoom() {
    lbScale = 1;
    lbX = 0;
    lbY = 0;
    applyLightboxTransform(false);
}

function openImageLightbox(src) {
    if (!lightboxEl || !lightboxImgEl || !isValidImageDataUrl(src)) return;
    const wasHidden = lightboxEl.classList.contains('hidden');
    resetLightboxZoom();
    lightboxImgEl.src = src;
    lightboxEl.classList.remove('hidden');
    if (wasHidden) pushOverlayHistory('lightbox');
}

window.closeImageLightbox = function (instant = false) {
    if (!lightboxEl || !lightboxImgEl) return;
    const wasOpen = !lightboxEl.classList.contains('hidden');
    lightboxEl.classList.add('hidden');
    lightboxImgEl.src = '';
    resetLightboxZoom();
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

// ریپلای (پاسخ به پیام)
function startReplyMessage(msgId) {
    const msg = messagesData.get(msgId);
    if (!msg || !currentUser) return;

    if (editingMessageId) {
        cancelEditMessage();
    }

    const senderLabel = getMessageSenderDisplayInfo(msg).label;
    let rawPreview = '📷 تصویر';
    if (typeof msg.text === 'string' && msg.text.trim().length > 0) {
        rawPreview = msg.text.trim();
    } else if (isValidAudioDataUrl(msg.audio)) {
        rawPreview = '🎤 پیام صوتی';
    }
    const preview = rawPreview.length > 120 ? `${rawPreview.slice(0, 117)}...` : rawPreview;

    replyingToMessage = {
        id: msgId,
        senderName: senderLabel.slice(0, 40),
        preview
    };

    if (replyBannerTitleEl) replyBannerTitleEl.textContent = `${t('replyToPrefix')}${replyingToMessage.senderName}`;
    if (replyBannerPreviewEl) replyBannerPreviewEl.textContent = replyingToMessage.preview;
    if (replyBannerEl) replyBannerEl.classList.remove('hidden');

    messageInput.focus();
}

window.cancelReplyMessage = function () {
    replyingToMessage = null;
    if (replyBannerEl) replyBannerEl.classList.add('hidden');
    if (replyBannerTitleEl) replyBannerTitleEl.textContent = '';
    if (replyBannerPreviewEl) replyBannerPreviewEl.textContent = '';
};

function jumpToMessage(msgId) {
    const el = messageElements.get(msgId);
    if (!el) {
        showChatNotice('پیام اصلی در این صفحه موجود نیست یا حذف شده است.', true, 2500);
        return;
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.remove('msg-highlight');
    void el.offsetWidth;
    el.classList.add('msg-highlight');
    setTimeout(() => {
        el.classList.remove('msg-highlight');
    }, 1400);
}

// ==================== منوی سه‌نقطه و ری‌اکشن پیام‌ها ====================
function closeOpenMessageMenu() {
    if (!openMessageMenuMsgId) return;
    const prevEl = messageElements.get(openMessageMenuMsgId);
    if (prevEl) {
        prevEl.classList.remove('menu-open');
        const menu = prevEl.querySelector('.msg-context-menu');
        if (menu) menu.remove();
    }
    openMessageMenuMsgId = null;
}

function createMenuIconSvg(type) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '15');
    svg.setAttribute('height', '15');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.1');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    if (type === 'reply') {
        const p1 = document.createElementNS(svgNS, 'polyline');
        p1.setAttribute('points', '9 17 4 12 9 7');
        const p2 = document.createElementNS(svgNS, 'path');
        p2.setAttribute('d', 'M20 18v-2a4 4 0 0 0-4-4H4');
        svg.append(p1, p2);
    } else if (type === 'forward') {
        const p1 = document.createElementNS(svgNS, 'polyline');
        p1.setAttribute('points', '15 17 20 12 15 7');
        const p2 = document.createElementNS(svgNS, 'path');
        p2.setAttribute('d', 'M4 18v-2a4 4 0 0 1 4-4h12');
        svg.append(p1, p2);
    } else if (type === 'pin') {
        const p1 = document.createElementNS(svgNS, 'path');
        p1.setAttribute('d', 'M12 17v5');
        const p2 = document.createElementNS(svgNS, 'path');
        p2.setAttribute('d', 'M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z');
        svg.append(p1, p2);
    } else if (type === 'copy') {
        const r1 = document.createElementNS(svgNS, 'rect');
        r1.setAttribute('x', '9');
        r1.setAttribute('y', '9');
        r1.setAttribute('width', '13');
        r1.setAttribute('height', '13');
        r1.setAttribute('rx', '2');
        r1.setAttribute('ry', '2');
        const p1 = document.createElementNS(svgNS, 'path');
        p1.setAttribute('d', 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1');
        svg.append(r1, p1);
    } else if (type === 'edit') {
        const p1 = document.createElementNS(svgNS, 'path');
        p1.setAttribute('d', 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7');
        const p2 = document.createElementNS(svgNS, 'path');
        p2.setAttribute('d', 'M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z');
        svg.append(p1, p2);
    } else if (type === 'select') {
        const p1 = document.createElementNS(svgNS, 'polyline');
        p1.setAttribute('points', '9 11 12 14 22 4');
        const p2 = document.createElementNS(svgNS, 'path');
        p2.setAttribute('d', 'M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11');
        svg.append(p1, p2);
    } else if (type === 'delete') {
        const p1 = document.createElementNS(svgNS, 'polyline');
        p1.setAttribute('points', '3 6 5 6 21 6');
        const p2 = document.createElementNS(svgNS, 'path');
        p2.setAttribute('d', 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6');
        const p3 = document.createElementNS(svgNS, 'path');
        p3.setAttribute('d', 'M10 11v6');
        const p4 = document.createElementNS(svgNS, 'path');
        p4.setAttribute('d', 'M14 11v6');
        svg.append(p1, p2, p3, p4);
    } else {
        const c1 = document.createElementNS(svgNS, 'circle');
        c1.setAttribute('cx', '12');
        c1.setAttribute('cy', '5');
        c1.setAttribute('r', '1.6');
        c1.setAttribute('fill', 'currentColor');
        const c2 = document.createElementNS(svgNS, 'circle');
        c2.setAttribute('cx', '12');
        c2.setAttribute('cy', '12');
        c2.setAttribute('r', '1.6');
        c2.setAttribute('fill', 'currentColor');
        const c3 = document.createElementNS(svgNS, 'circle');
        c3.setAttribute('cx', '12');
        c3.setAttribute('cy', '19');
        c3.setAttribute('r', '1.6');
        c3.setAttribute('fill', 'currentColor');
        svg.append(c1, c2, c3);
    }

    return svg;
}

function createMenuOptionButton(type, label, onClick, isDanger = false) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `msg-menu-item${isDanger ? ' danger' : ''}`;
    btn.appendChild(createMenuIconSvg(type));

    const span = document.createElement('span');
    span.textContent = label;
    btn.appendChild(span);

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeOpenMessageMenu();
        onClick();
    });
    return btn;
}

async function copyMessageText(msgId) {
    const msg = messagesData.get(msgId);
    if (!msg || typeof msg.text !== 'string' || !msg.text) return;

    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(msg.text);
        } else {
            const ta = document.createElement('textarea');
            ta.value = msg.text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
        }
        showChatNotice(t('copiedNotice'), true, 2200);
    } catch (_) {
        showChatNotice('کپی متن پیام ناموفق بود.');
    }
}

function toggleMessageMenu(msgId, triggerBtn) {
    if (openMessageMenuMsgId === msgId) {
        closeOpenMessageMenu();
        return;
    }
    closeOpenMessageMenu();

    const msgEl = messageElements.get(msgId);
    const msg = messagesData.get(msgId);
    if (!msgEl || !msg || !currentUser) return;

    const isMine = msg.senderUid === currentUser.uid;
    const hasText = typeof msg.text === 'string' && msg.text.length > 0;

    openMessageMenuMsgId = msgId;
    msgEl.classList.add('menu-open');

    const menu = document.createElement('div');
    menu.className = 'msg-context-menu';
    menu.addEventListener('click', (e) => e.stopPropagation());

    // ردیف واکنش‌های ایموجی
    const reactionsRow = document.createElement('div');
    reactionsRow.className = 'msg-menu-reactions';
    REACTION_OPTIONS.forEach(({ key, emoji }) => {
        const rBtn = document.createElement('button');
        rBtn.type = 'button';
        rBtn.textContent = emoji;
        rBtn.title = 'واکنش';
        rBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeOpenMessageMenu();
            toggleReaction(msgId, key);
        });
        reactionsRow.appendChild(rBtn);
    });
    menu.appendChild(reactionsRow);

    const divider = document.createElement('div');
    divider.className = 'msg-menu-divider';
    menu.appendChild(divider);

    // گزینه‌های منو
    menu.appendChild(createMenuOptionButton('reply', t('replyMenu'), () => startReplyMessage(msgId)));
    if (hasText) {
        menu.appendChild(createMenuOptionButton('copy', t('copyMenu'), () => copyMessageText(msgId)));
    }
    menu.appendChild(createMenuOptionButton('forward', t('forwardMenu'), () => openForwardModal(msgId)));

    if (canPinInCurrentRoom()) {
        menu.appendChild(createMenuOptionButton('pin', t('pinMenu'), () => pinMessage(msgId)));
    }

    menu.appendChild(createMenuOptionButton('select', t('selectMenu'), () => enterMultiSelectMode(msgId)));

    if (isMine && hasText) {
        menu.appendChild(createMenuOptionButton('edit', t('editMenu'), () => startEditMessage(msgId)));
    }

    if (canDeleteMessage(msg)) {
        menu.appendChild(createMenuOptionButton('delete', t('deleteMenu'), () => openDeleteModal(msgId), true));
    }

    // اگر نزدیک پایین صفحه بود، منو به سمت بالا باز شود
    if (triggerBtn && chatMessages) {
        const chatRect = chatMessages.getBoundingClientRect();
        const btnRect = triggerBtn.getBoundingClientRect();
        if (chatRect.bottom - btnRect.bottom < 250) {
            menu.classList.add('open-up');
        }
    }

    msgEl.appendChild(menu);
}

async function toggleReaction(msgId, reactionKey) {
    if (!currentUser || !firebaseReady || !activeRoomId) return;
    const hasReacted = Boolean(roomReactionsMap[msgId]?.[reactionKey]?.[currentUser.uid]);
    const ref = fb.ref(db, `reactions/${activeRoomId}/${msgId}/${reactionKey}/${currentUser.uid}`);

    try {
        triggerHaptic(14);
        if (hasReacted) {
            await fb.remove(ref);
        } else {
            await fb.set(ref, true);
        }
    } catch (err) {
        console.error(err);
        showChatNotice(
            isPermissionDeniedError(err)
                ? 'ثبت واکنش مجاز نیست. Rules جدید فایربیس را ثبت کنید.'
                : 'خطا در ثبت واکنش ایموجی.'
        );
    }
}

function renderMessageReactions(msgId) {
    const msgEl = messageElements.get(msgId);
    if (!msgEl || !currentUser) return;

    let container = msgEl.querySelector('.msg-reactions');
    const msgReactions = roomReactionsMap[msgId] || {};

    const pills = [];
    REACTION_OPTIONS.forEach(({ key, emoji }) => {
        const usersObj = msgReactions[key];
        if (!usersObj || typeof usersObj !== 'object') return;
        const uids = Object.keys(usersObj).filter((uid) => usersObj[uid] === true);
        if (uids.length === 0) return;
        pills.push({
            key,
            emoji,
            count: uids.length,
            isMine: uids.includes(currentUser.uid)
        });
    });

    if (pills.length === 0) {
        if (container) container.remove();
        return;
    }

    if (!container) {
        container = document.createElement('div');
        container.className = 'msg-reactions';
        const menu = msgEl.querySelector('.msg-context-menu');
        if (menu) {
            msgEl.insertBefore(container, menu);
        } else {
            msgEl.appendChild(container);
        }
    }

    container.textContent = '';
    pills.forEach(({ key, emoji, count, isMine }) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `reaction-pill${isMine ? ' active' : ''}`;
        btn.textContent = `${emoji} ${formatNum(count)}`;
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleReaction(msgId, key);
        });
        container.appendChild(btn);
    });
}

function renderAllRoomReactions() {
    messageElements.forEach((_, msgId) => {
        renderMessageReactions(msgId);
    });
}

// تیک دوم و صفر کردن شمارنده خوانده‌نشده
function clearUnreadCountForContact(contactKey) {
    if (!currentUser || !firebaseReady || !contactKey) return;
    const contact = contactsMap[contactKey];
    if (!contact || !contact.unreadCount) return;
    fb.update(fb.ref(db, `contacts/${currentUser.uid}/${contactKey}`), {
        unreadCount: 0
    }).catch(() => {});
}

function markCurrentRoomAsRead() {
    if (!currentUser || !firebaseReady || !isPrivateRoom(activeRoomId) || !activeTargetUser) return;
    if (document.visibilityState !== 'visible') return;
    fb.set(fb.ref(db, `readStatus/${activeRoomId}/${currentUser.uid}`), fb.serverTimestamp()).catch(() => {});
    clearUnreadCountForContact(activeTargetUser.key);
}

function createClockIconSvg(size = 11) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.4');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('class', 'msg-clock-icon');
    svg.setAttribute('aria-hidden', 'true');
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', '12');
    c.setAttribute('cy', '12');
    c.setAttribute('r', '9');
    const p = document.createElementNS(svgNS, 'polyline');
    p.setAttribute('points', '12 7 12 12 15 14');
    svg.append(c, p);
    return svg;
}

function applyCheckmarkState(checkEl, msg) {
    if (!checkEl) return;
    checkEl.classList.remove('seen', 'pending', 'failed');
    if (msg && msg._pending) {
        checkEl.textContent = '';
        checkEl.appendChild(createClockIconSvg(11));
        checkEl.classList.add('pending');
        checkEl.title = t('sending');
        return;
    }
    if (msg && msg._failed) {
        checkEl.textContent = '!';
        checkEl.classList.add('failed');
        checkEl.title = t('sendFailed');
        return;
    }
    const isPrivate = isPrivateRoom(activeRoomId);
    const isSeen = isPrivate && typeof msg.timestamp === 'number' && targetLastReadTs >= msg.timestamp;

    checkEl.textContent = isSeen ? '✓✓' : '✓';
    checkEl.classList.toggle('seen', isSeen);
    checkEl.title = isSeen ? t('seen') : t('sent');
}

function updateSentMessagesReadState() {
    if (!currentUser) return;
    messageElements.forEach((msgEl, msgId) => {
        const msg = messagesData.get(msgId);
        if (!msg || msg.senderUid !== currentUser.uid) return;
        const checkEl = msgEl.querySelector('.msg-check');
        applyCheckmarkState(checkEl, msg);
    });
}

function startEditMessage(msgId) {
    const msg = messagesData.get(msgId);
    if (!msg || !currentUser || msg.senderUid !== currentUser.uid || typeof msg.text !== 'string') return;

    if (replyingToMessage) {
        cancelReplyMessage();
    }

    if (editingMessageId && messageElements.has(editingMessageId)) {
        messageElements.get(editingMessageId).classList.remove('editing-active');
    }

    editingMessageId = msgId;
    const msgEl = messageElements.get(msgId);
    if (msgEl) msgEl.classList.add('editing-active');

    if (editBannerPreviewEl) editBannerPreviewEl.textContent = msg.text;
    if (editBannerEl) editBannerEl.classList.remove('hidden');
    if (sendIconEl) sendIconEl.classList.add('hidden');
    if (saveEditIconEl) saveEditIconEl.classList.remove('hidden');
    if (sendBtnEl) sendBtnEl.title = 'ذخیره ویرایش';

    messageInput.value = msg.text;
    messageInput.focus();
    messageInput.setSelectionRange(messageInput.value.length, messageInput.value.length);
}

window.cancelEditMessage = function () {
    if (editingMessageId && messageElements.has(editingMessageId)) {
        messageElements.get(editingMessageId).classList.remove('editing-active');
    }
    editingMessageId = null;

    if (editBannerEl) editBannerEl.classList.add('hidden');
    if (editBannerPreviewEl) editBannerPreviewEl.textContent = '';
    if (sendIconEl) sendIconEl.classList.remove('hidden');
    if (saveEditIconEl) saveEditIconEl.classList.add('hidden');
    if (sendBtnEl) sendBtnEl.title = 'ارسال';

    messageInput.value = '';
};

function openDeleteModal(msgId) {
    const msg = messagesData.get(msgId);
    if (!canDeleteMessage(msg)) return;
    pendingDeleteMsgId = msgId;
    if (deleteModalEl) {
        const wasHidden = deleteModalEl.classList.contains('hidden');
        deleteModalEl.classList.remove('hidden');
        if (wasHidden) pushOverlayHistory('delete');
    }
}

window.closeDeleteModal = function (instant = false) {
    pendingDeleteMsgId = null;
    if (!deleteModalEl) return;
    const wasOpen = !deleteModalEl.classList.contains('hidden');
    deleteModalEl.classList.add('hidden');
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.confirmDeleteMessage = async function () {
    const msgId = pendingDeleteMsgId;
    if (!msgId || !currentUser || !firebaseReady) {
        closeDeleteModal();
        return;
    }

    const roomAtDelete = activeRoomId;
    const targetAtDelete = activeTargetUser;
    const latestEntry = getLatestMessageEntry();
    const isDeletingLatest = Boolean(latestEntry && latestEntry[0] === msgId);
    if (confirmDeleteBtnEl) confirmDeleteBtnEl.disabled = true;

    try {
        await fb.remove(fb.ref(db, `messages/${roomAtDelete}/${msgId}`));
        if (isDeletingLatest) {
            await syncRoomLastMessageAfterDelete(roomAtDelete, targetAtDelete, msgId);
        }
        if (currentPinnedMessage?.id === msgId && canPinInCurrentRoom()) {
            await fb.remove(fb.ref(db, `pinnedMessages/${roomAtDelete}`)).catch(() => {});
        }
        if (editingMessageId === msgId) {
            cancelEditMessage();
        }
        closeDeleteModal();
    } catch (err) {
        console.error(err);
        closeDeleteModal();
        showChatNotice(
            isPermissionDeniedError(err)
                ? 'حذف پیام مجاز نیست. Rules جدید فایربیس را بررسی کنید.'
                : 'خطا در حذف پیام! اتصال اینترنت را بررسی کنید.'
        );
    } finally {
        if (confirmDeleteBtnEl) confirmDeleteBtnEl.disabled = false;
    }
};

function normalizeUsername(raw) {
    return (raw || '').trim().replace(/^@/, '');
}

function usernameToEmail(userKey) {
    return `${userKey}@${SYNTHETIC_EMAIL_DOMAIN}`;
}

function emailToUserKey(email) {
    if (typeof email !== 'string') return '';
    const suffix = `@${SYNTHETIC_EMAIL_DOMAIN}`;
    if (!email.toLowerCase().endsWith(suffix)) return '';
    return email.slice(0, -suffix.length).toLowerCase();
}

function getPrivateRoomId(uid1, uid2) {
    return [uid1, uid2].sort().join('-');
}

function isValidImageDataUrl(value) {
    return typeof value === 'string' && /^data:image\/(jpeg|jpg|png|webp|gif);base64,/i.test(value);
}

function isValidAudioDataUrl(value) {
    return typeof value === 'string' && /^data:audio\/[a-z0-9.+-]+(;[^,]*)?;base64,/i.test(value);
}

function isPermissionDeniedError(err) {
    const code = String(err?.code || '').toUpperCase();
    const message = String(err?.message || '').toUpperCase();
    return code.includes('PERMISSION_DENIED') || message.includes('PERMISSION_DENIED');
}

function getCurrentTime() {
    return new Date().toLocaleTimeString(isEnglish() ? 'en-US' : 'fa-IR', { hour: '2-digit', minute: '2-digit' });
}

function formatLastSeen(ts) {
    if (typeof ts !== 'number' || !Number.isFinite(ts) || ts <= 0) {
        return t('offline');
    }

    const now = Date.now();
    const diffMs = Math.max(0, now - ts);
    const diffMin = Math.floor(diffMs / 60000);
    const locale = isEnglish() ? 'en-US' : 'fa-IR';

    if (diffMin < 1) return isEnglish() ? 'last seen just now' : 'آخرین بازدید لحظاتی پیش';
    if (diffMin < 60) {
        return isEnglish()
            ? `last seen ${diffMin} min ago`
            : `آخرین بازدید ${diffMin.toLocaleString('fa-IR')} دقیقه پیش`;
    }

    const seenDate = new Date(ts);
    const today = new Date(now);
    const timeStr = seenDate.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });

    const isSameDay =
        seenDate.getFullYear() === today.getFullYear() &&
        seenDate.getMonth() === today.getMonth() &&
        seenDate.getDate() === today.getDate();

    if (isSameDay) {
        return isEnglish() ? `last seen today at ${timeStr}` : `آخرین بازدید امروز ${timeStr}`;
    }

    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const isYesterday =
        seenDate.getFullYear() === yesterday.getFullYear() &&
        seenDate.getMonth() === yesterday.getMonth() &&
        seenDate.getDate() === yesterday.getDate();

    if (isYesterday) {
        return isEnglish() ? `last seen yesterday at ${timeStr}` : `آخرین بازدید دیروز ${timeStr}`;
    }

    const dateStr = seenDate.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
    return isEnglish() ? `last seen ${dateStr} at ${timeStr}` : `آخرین بازدید ${dateStr} ساعت ${timeStr}`;
}

function setSubmitLoading(isLoading) {
    authSubmitBtn.disabled = isLoading;
}

function setMyConnectionIndicator(isOnline) {
    if (!myStatusEl) return;
    myStatusEl.textContent = isOnline ? t('onlineDot') : t('connectingDot');
    myStatusEl.style.color = isOnline ? '#10b981' : '#f59e0b';
}

function getAuthErrorMessage(err) {
    switch (err?.code) {
        case 'auth/invalid-email':
            return 'فرمت نام کاربری نامعتبر است. فقط حروف انگلیسی، عدد و زیرخط (_) مجاز است.';
        case 'auth/wrong-password':
        case 'auth/email-already-in-use':
            return 'این نام کاربری قبلاً ثبت شده و رمز عبور اشتباه است.';
        case 'auth/weak-password':
            return `رمز عبور باید حداقل ${MIN_PASSWORD_LENGTH} کاراکتر باشد.`;
        case 'auth/operation-not-allowed':
            return 'ورود با Email/Password در Firebase Authentication هنوز فعال نشده است.';
        case 'auth/too-many-requests':
            return 'تعداد تلاش‌ها زیاد بوده است. لطفاً کمی صبر کنید و دوباره امتحان کنید.';
        case 'auth/network-request-failed':
            return 'خطا در اتصال شبکه به سرور گوگل (Firebase). اینترنت یا فیلترشکن را بررسی کنید.';
        default:
            return 'خطا در احراز هویت! تنظیمات Firebase و اتصال اینترنت را بررسی کنید.';
    }
}

function clearContactStatusListeners() {
    contactStatusUnsubs.forEach((unsub) => {
        try {
            unsub();
        } catch (_) {}
    });
    contactStatusUnsubs.clear();
    contactProfilesMap = {};

    contactReadStatusUnsubs.forEach((unsub) => {
        try {
            unsub();
        } catch (_) {}
    });
    contactReadStatusUnsubs.clear();
    contactReadStatusMap = {};
}

function clearGroupListeners() {
    groupUnsubs.forEach((unsub) => {
        try {
            unsub();
        } catch (_) {}
    });
    groupUnsubs.clear();
    groupDetailsMap = {};
}

function clearMessageListeners() {
    messageUnsubs.forEach((unsub) => {
        try {
            unsub();
        } catch (_) {}
    });
    messageUnsubs = [];

    if (unsubscribeReactions) {
        unsubscribeReactions();
        unsubscribeReactions = null;
    }
    if (unsubscribeReadStatus) {
        unsubscribeReadStatus();
        unsubscribeReadStatus = null;
    }
    if (unsubscribeBlockedByTarget) {
        unsubscribeBlockedByTarget();
        unsubscribeBlockedByTarget = null;
    }
    if (unsubscribeTyping) {
        unsubscribeTyping();
        unsubscribeTyping = null;
    }
    if (unsubscribePinned) {
        unsubscribePinned();
        unsubscribePinned = null;
    }

    stopActiveVoicePlayback();
    closeOpenMessageMenu();
    messageElements.clear();
    messagesData.clear();
    roomReactionsMap = {};
    targetLastReadTs = 0;
    isBlockedByTarget = false;
    currentPinnedMessage = null;
    renderPinnedBanner();
    if (typingIndicatorEl) typingIndicatorEl.classList.add('hidden');
    unseenBelowCount = 0;
    lastScrollBtnVisible = false;
    lastScrollBadgeText = '';
    if (scrollBottomBtnEl) scrollBottomBtnEl.classList.add('hidden');
    if (scrollBottomBadgeEl) scrollBottomBadgeEl.classList.add('hidden');
}

function cleanupListeners() {
    stopMyTypingStatus();
    clearMessageListeners();
    if (unsubscribeContacts) {
        unsubscribeContacts();
        unsubscribeContacts = null;
    }
    if (unsubscribeUserGroups) {
        unsubscribeUserGroups();
        unsubscribeUserGroups = null;
    }
    if (unsubscribeBlocked) {
        unsubscribeBlocked();
        unsubscribeBlocked = null;
    }
    if (unsubscribeConnected) {
        unsubscribeConnected();
        unsubscribeConnected = null;
    }
    if (unsubscribeMyProfile) {
        unsubscribeMyProfile();
        unsubscribeMyProfile = null;
    }
    if (searchDebounceTimer) {
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = null;
    }
    clearContactStatusListeners();
    clearGroupListeners();
    clearRoomTypingListeners();
    activeRoomToken += 1;
    searchRequestToken += 1;
}

function resetToAuthScreen() {
    stopMyTypingStatus();
    cancelVoiceRecording();
    cancelEditMessage();
    cancelReplyMessage();
    closeChatSearch();
    closeDeleteModal();
    closeForwardModal();
    exitMultiSelectMode();
    hideMentionPopup();
    closeProfileModal(true);
    closePasscodeModal(true);
    closeNewChatModal(true);
    closeSettingsModal(true);
    closeViewProfileModal();
    closeGroupModal();
    closeGroupInfoModal();
    closeEditGroupModal();
    cleanupListeners();
    closeImageLightbox();
    hideChatNotice();
    currentUser = null;
    currentFcmToken = null;
    enteringUid = null;
    roomMessagesCache.clear();
    roomReactionsCache.clear();
    roomPinnedCache.clear();
    senderProfilesCache.clear();
    pendingSenderProfileFetches.clear();
    contactsMap = {};
    userGroupsMap = {};
    blockedUsersMap = {};
    remoteSearchState = { query: '', status: 'idle', user: null };
    activeRoomId = '';
    activeTargetUser = null;
    document.title = BASE_PAGE_TITLE;

    if (location.hash === '#chat') {
        history.replaceState(null, '', location.pathname + location.search);
    }

    chatListEl.textContent = '';
    chatMessages.textContent = '';
    emojiPicker.classList.add('hidden');
    if (searchChatInput) searchChatInput.value = '';
    clearCachedProfile();
    hideSessionRestoreOverlay();
    chatScreen.classList.add('hidden');
    resetMobileSwipeInlineStyles();
    chatScreen.classList.remove('mobile-chat-open');
    authScreen.classList.remove('hidden');
}

const FB_CDN_BASE = ['https:', '', 'www.gstatic.com', 'firebasejs', '10.12.2'].join('/') + '/';

async function ensureMessagingLoaded() {
    if (messaging && msgMod) return true;
    if (!firebaseApp) return false;
    try {
        const messagingModule = await import(FB_CDN_BASE + 'firebase-messaging.js');
        if (messagingModule && (await messagingModule.isSupported())) {
            messaging = messagingModule.getMessaging(firebaseApp);
            msgMod = messagingModule;
            return true;
        }
    } catch (_) {}
    return false;
}

async function initFirebase() {
    try {
        const [appMod, dbMod, authModule] = await Promise.all([
            import(FB_CDN_BASE + 'firebase-app.js'),
            import(FB_CDN_BASE + 'firebase-database.js'),
            import(FB_CDN_BASE + 'firebase-auth.js')
        ]);

        firebaseApp = appMod.initializeApp(firebaseConfig);
        db = dbMod.getDatabase(firebaseApp);
        auth = authModule.getAuth(firebaseApp);
        fb = dbMod;
        authMod = authModule;

        if (authMod.setPersistence && authMod.browserLocalPersistence) {
            authMod.setPersistence(auth, authMod.browserLocalPersistence).catch(() => {});
        }

        firebaseReady = true;

        authMod.onAuthStateChanged(auth, async (authUser) => {
            if (!authUser) {
                if (!authFlowActive) {
                    resetToAuthScreen();
                }
                return;
            }

            if (authFlowActive) return;

            try {
                await completeLogin(authUser, null);
            } catch (err) {
                console.error(err);
                const isFatalAuthError =
                    isPermissionDeniedError(err) ||
                    err?.message === 'USERNAME_UID_MISMATCH' ||
                    err?.message === 'INVALID_AUTH_IDENTITY';

                if (isFatalAuthError) {
                    showAuthError(
                        isPermissionDeniedError(err)
                            ? 'دسترسی به دیتابیس مسدود است! Rules فایربیس را مطابق نسخه جدید تنظیم کنید.'
                            : 'خطا در بارگذاری اطلاعات حساب کاربری!'
                    );
                    await authMod.signOut(auth).catch(() => {});
                    resetToAuthScreen();
                } else {
                    showSessionRestoreOverlay(t('connFailedRetry'), true);
                }
            }
        });
    } catch (err) {
        console.error(err);
        if (getCachedProfile()) {
            showSessionRestoreOverlay(t('firebaseConnFailed'), true);
        } else {
            hideSessionRestoreOverlay();
            authScreen.classList.remove('hidden');
            showAuthError(t('firebaseConnFailed'));
        }
    }
}

initFirebase();

async function ensureUserProfile(authUser, preferredUsername) {
    const userKey = emailToUserKey(authUser.email);
    if (!userKey || !USERNAME_REGEX.test(userKey)) {
        throw new Error('INVALID_AUTH_IDENTITY');
    }

    const cached = getCachedProfile();
    if (!preferredUsername && cached && cached.uid === authUser.uid && cached.key === userKey) {
        return { ...cached, online: true, lastSeen: Date.now() };
    }

    const userRef = fb.ref(db, `users/${userKey}`);
    let snapshot;
    try {
        snapshot = await fb.get(userRef);
    } catch (err) {
        if (!isPermissionDeniedError(err) && cached && cached.uid === authUser.uid && cached.key === userKey) {
            return { ...cached, online: false, lastSeen: Date.now() };
        }
        throw err;
    }

    if (snapshot.exists()) {
        const existing = snapshot.val();
        if (existing && existing.uid === authUser.uid) {
            return existing;
        }
        throw new Error('USERNAME_UID_MISMATCH');
    }

    const candidate = normalizeUsername(preferredUsername || authUser.displayName || userKey);
    const displayUsername =
        USERNAME_REGEX.test(candidate) && candidate.toLowerCase() === userKey
            ? candidate
            : userKey;

    const newUser = {
        uid: authUser.uid,
        username: displayUsername,
        key: userKey,
        online: true,
        lastSeen: fb.serverTimestamp()
    };

    await fb.set(userRef, newUser);
    return { ...newUser, lastSeen: Date.now() };
}

async function completeLogin(authUser, preferredUsername) {
    if (currentUser && currentUser.uid === authUser.uid) return;
    if (enteringUid === authUser.uid) return;

    enteringUid = authUser.uid;
    try {
        const profile = await ensureUserProfile(authUser, preferredUsername);
        hideAuthError();
        currentUser = profile;
        enterApp();
    } finally {
        enteringUid = null;
    }
}

registerForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    if (!firebaseReady) {
        showAuthError('در حال اتصال به سرور... چند ثانیه صبر کنید (در صورت عدم اتصال، فیلترشکن را بررسی کنید).');
        return;
    }

    const rawUsername = normalizeUsername(document.getElementById('username-input').value);
    const userKey = rawUsername.toLowerCase();
    const password = document.getElementById('password-input').value;

    if (!USERNAME_REGEX.test(rawUsername)) {
        showAuthError('نام کاربری باید بین ۳ تا ۲۰ کاراکتر و فقط شامل حروف انگلیسی، عدد و زیرخط (_) باشد.');
        return;
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
        showAuthError(`رمز عبور باید حداقل ${MIN_PASSWORD_LENGTH} کاراکتر باشد.`);
        return;
    }

    const email = usernameToEmail(userKey);
    hideAuthError();
    setSubmitLoading(true);
    authFlowActive = true;

    try {
        if (authMod.setPersistence && authMod.browserLocalPersistence) {
            await authMod.setPersistence(auth, authMod.browserLocalPersistence).catch(() => {});
        }
        let cred;
        try {
            cred = await authMod.signInWithEmailAndPassword(auth, email, password);
        } catch (signInErr) {
            if (signInErr.code === 'auth/user-not-found' || signInErr.code === 'auth/invalid-credential') {
                cred = await authMod.createUserWithEmailAndPassword(auth, email, password);
                await authMod.updateProfile(cred.user, { displayName: rawUsername }).catch(() => {});
            } else {
                throw signInErr;
            }
        }

        await completeLogin(cred.user, rawUsername);
        registerForm.reset();
    } catch (err) {
        console.error(err);
        if (isPermissionDeniedError(err)) {
            showAuthError('دسترسی به دیتابیس رد شد! Rules جدید Realtime Database را در کنسول Firebase ثبت کنید.');
            await authMod.signOut(auth).catch(() => {});
            resetToAuthScreen();
        } else if (err?.message === 'USERNAME_UID_MISMATCH') {
            showAuthError('این نام کاربری متعلق به حساب دیگری است.');
            await authMod.signOut(auth).catch(() => {});
            resetToAuthScreen();
        } else if (err?.code) {
            showAuthError(getAuthErrorMessage(err));
        } else {
            showAuthError('خطای غیرمنتظره در ورود به حساب رخ داد.');
        }
    } finally {
        authFlowActive = false;
        setSubmitLoading(false);
    }
});

function syncContactStatusListeners() {
    const activeKeys = new Set(Object.keys(contactsMap));

    for (const [key, unsub] of contactStatusUnsubs.entries()) {
        if (!activeKeys.has(key)) {
            unsub();
            contactStatusUnsubs.delete(key);
            delete contactProfilesMap[key];
        }
    }

    for (const [key, unsub] of contactReadStatusUnsubs.entries()) {
        if (!activeKeys.has(key)) {
            unsub();
            contactReadStatusUnsubs.delete(key);
            delete contactReadStatusMap[key];
        }
    }

    activeKeys.forEach((contactKey) => {
        if (!contactStatusUnsubs.has(contactKey)) {
            const unsub = fb.onValue(
                fb.ref(db, `users/${contactKey}`),
                (snap) => {
                    if (!currentUser) return;
                    if (snap.exists()) {
                        contactProfilesMap[contactKey] = snap.val();
                        senderProfilesCache.set(contactKey, snap.val());
                        renderUsersList(searchChatInput?.value || '');
                        updateActiveHeaderStatus();
                        refreshVisibleSenderNames(contactKey);
                    }
                },
                () => {}
            );
            contactStatusUnsubs.set(contactKey, unsub);
        }

        const contact = contactsMap[contactKey];
        if (
            currentUser &&
            contact &&
            contact.uid &&
            contact.uid !== currentUser.uid &&
            !contactReadStatusUnsubs.has(contactKey)
        ) {
            const roomId = getPrivateRoomId(currentUser.uid, contact.uid);
            syncRoomTypingListener(roomId);
            const unsubRead = fb.onValue(
                fb.ref(db, `readStatus/${roomId}/${contact.uid}`),
                (snap) => {
                    if (!currentUser) return;
                    const val = snap.val();
                    const ts = typeof val === 'number' ? val : 0;
                    if (contactReadStatusMap[contactKey] !== ts) {
                        contactReadStatusMap[contactKey] = ts;
                        renderUsersList(searchChatInput?.value || '');
                    }
                },
                () => {}
            );
            contactReadStatusUnsubs.set(contactKey, unsubRead);
        }
    });
}

async function saveContactForMe(targetUser) {
    if (!currentUser || !targetUser || !targetUser.uid || !targetUser.key) return;
    try {
        await fb.update(fb.ref(db, `contacts/${currentUser.uid}/${targetUser.key}`), {
            uid: targetUser.uid,
            username: targetUser.username,
            key: targetUser.key,
            updatedAt: fb.serverTimestamp()
        });
    } catch (err) {
        console.error(err);
    }
}

async function syncPrivateChatContacts(targetUser, previewText, timeStr) {
    if (!currentUser || !targetUser || !targetUser.uid || !targetUser.key) return;
    const cleanPreview = String(previewText || '').slice(0, 120);
    const cleanTime = String(timeStr || '').slice(0, 20);

    await Promise.allSettled([
        fb.update(fb.ref(db, `contacts/${currentUser.uid}/${targetUser.key}`), {
            uid: targetUser.uid,
            username: targetUser.username,
            key: targetUser.key,
            updatedAt: fb.serverTimestamp(),
            lastMessage: cleanPreview,
            lastMessageTime: cleanTime,
            lastSenderUid: currentUser.uid,
            unreadCount: 0
        }),
        fb.update(fb.ref(db, `contacts/${targetUser.uid}/${currentUser.key}`), {
            uid: currentUser.uid,
            username: currentUser.username,
            key: currentUser.key,
            updatedAt: fb.serverTimestamp(),
            lastMessage: cleanPreview,
            lastMessageTime: cleanTime,
            lastSenderUid: currentUser.uid,
            unreadCount: fb.increment(1)
        })
    ]);

    sendPushToUids(
        [targetUser.uid],
        getUserDisplayLabel(currentUser),
        cleanPreview,
        getPrivateRoomId(currentUser.uid, targetUser.uid)
    );
}

async function lookupUserByKey(userKey) {
    const snap = await fb.get(fb.ref(db, `users/${userKey}`));
    if (!snap.exists()) return null;
    const data = snap.val();
    if (!data || !data.uid || !data.key || !data.username) return null;
    return data;
}

// ==================== نوتیفیکیشن پوش (FCM + Cloudflare Worker) ====================
function getSafeTokenKey(token) {
    return String(token || '').slice(-32).replace(/[.#$\[\]\/]/g, '_');
}

async function registerPushForCurrentUser() {
    if (!currentUser || !firebaseReady) return;
    if (!(await ensureMessagingLoaded())) return;
    if (!('Notification' in window) || !('serviceWorker' in navigator)) return;

    try {
        let permission = Notification.permission;
        if (permission === 'default') {
            permission = await Notification.requestPermission();
        }
        if (permission !== 'granted') return;

        const reg = await navigator.serviceWorker.ready;
        const token = await msgMod.getToken(messaging, {
            vapidKey: FCM_VAPID_KEY,
            serviceWorkerRegistration: reg
        });

        if (token && currentUser) {
            currentFcmToken = token;
            const tokenKey = getSafeTokenKey(token);
            await fb.set(fb.ref(db, `fcmTokens/${currentUser.uid}/${tokenKey}`), token);
        }
    } catch (err) {
        console.error('Push registration error:', err);
    }
}

async function sendPushToUids(targetUids, title, body, tag) {
    if (!currentUser || !firebaseReady || !Array.isArray(targetUids) || targetUids.length === 0) return;

    const uniqueUids = [...new Set(targetUids)].filter((uid) => uid && uid !== currentUser.uid);
    if (uniqueUids.length === 0) return;

    try {
        const snaps = await Promise.all(
            uniqueUids.map((uid) => fb.get(fb.ref(db, `fcmTokens/${uid}`)).catch(() => null))
        );

        const tokens = [];
        snaps.forEach((snap) => {
            if (!snap || !snap.exists()) return;
            const val = snap.val();
            if (val && typeof val === 'object') {
                Object.values(val).forEach((t) => {
                    if (typeof t === 'string' && t.length > 20) tokens.push(t);
                });
            }
        });

        if (tokens.length === 0) return;

        fetch(PUSH_WORKER_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                tokens: [...new Set(tokens)],
                title,
                body,
                tag
            })
        }).catch(() => {});
    } catch (_) {}
}

function enterApp() {
    cleanupListeners();

    saveCachedProfile(currentUser);
    hideSessionRestoreOverlay();
    if (hasPasscodeLock() && !passcodeUnlockedThisSession) {
        showPasscodeLockScreen();
    }
    authScreen.classList.add('hidden');
    chatScreen.classList.remove('hidden');
    chatScreen.classList.remove('mobile-chat-open');
    history.replaceState({ novaView: 'list' }, '', location.pathname + location.search);

    if (sectionLabelEl) {
        sectionLabelEl.textContent = t('chatsSection');
    }

    renderMyProfileHeader();
    if ('Notification' in window && Notification.permission === 'granted') {
        registerPushForCurrentUser();
    } else {
        document.addEventListener('click', registerPushForCurrentUser, { once: true });
    }
    setMyConnectionIndicator(false);

    const myStatusRef = fb.ref(db, `users/${currentUser.key}/online`);
    const myLastSeenRef = fb.ref(db, `users/${currentUser.key}/lastSeen`);
    const connectedRef = fb.ref(db, '.info/connected');

    unsubscribeConnected = fb.onValue(connectedRef, (snap) => {
        const isConnected = snap.val() === true;
        setMyConnectionIndicator(isConnected);

        if (isConnected && currentUser) {
            fb.onDisconnect(myStatusRef).set(false).catch(() => {});
            fb.onDisconnect(myLastSeenRef).set(fb.serverTimestamp()).catch(() => {});
            fb.set(myStatusRef, true).catch(() => {});
            fb.set(myLastSeenRef, fb.serverTimestamp()).catch(() => {});
        }
    });

    unsubscribeMyProfile = fb.onValue(
        fb.ref(db, `users/${currentUser.key}`),
        (snap) => {
            if (!currentUser || !snap.exists()) return;
            const fresh = snap.val();
            if (fresh && fresh.uid === currentUser.uid) {
                currentUser = fresh;
                saveCachedProfile(currentUser);
                renderMyProfileHeader();
                refreshVisibleSenderNames(currentUser.key);
            }
        },
        () => {}
    );

    unsubscribeBlocked = fb.onValue(
        fb.ref(db, `blocked/${currentUser.uid}`),
        (snap) => {
            if (!currentUser) return;
            blockedUsersMap = snap.val() || {};
            updateBlockUI();
            renderUsersList(searchChatInput?.value || '');
            updateDocumentTitleUnread();
        },
        () => {}
    );

    unsubscribeUserGroups = fb.onValue(
        fb.ref(db, `userGroups/${currentUser.uid}`),
        (snap) => {
            if (!currentUser) return;
            userGroupsMap = snap.val() || {};
            syncGroupListeners();
            renderUsersList(searchChatInput?.value || '');
        },
        () => {}
    );

    unsubscribeContacts = fb.onValue(
        fb.ref(db, `contacts/${currentUser.uid}`),
        (snapshot) => {
            if (!currentUser) return;
            contactsMap = snapshot.val() || {};
            syncContactStatusListeners();
            renderUsersList(searchChatInput?.value || '');
            updateActiveHeaderStatus();
            updateDocumentTitleUnread();
        },
        (err) => {
            console.error(err);
            showChatNotice('خطا در دریافت لیست مخاطبین! Rules جدید دیتابیس را در کنسول Firebase ثبت کنید.');
        }
    );

    selectRoom(getSavedRoomId(), null, false);
}

window.logout = async function () {
    const userToOffline = currentUser;
    clearCachedProfile();
    stopMyTypingStatus();
    cancelVoiceRecording();
    cancelEditMessage();
    cancelReplyMessage();
    closeChatSearch();
    closeDeleteModal();
    closeForwardModal();
    exitMultiSelectMode();
    hideMentionPopup();
    closeProfileModal(true);
    closePasscodeModal(true);
    closeNewChatModal(true);
    closeSettingsModal(true);
    closeViewProfileModal();
    closeGroupModal();
    closeGroupInfoModal();
    closeEditGroupModal();
    cleanupListeners();

    try {
        if (userToOffline && firebaseReady && auth?.currentUser) {
            const myStatusRef = fb.ref(db, `users/${userToOffline.key}/online`);
            const myLastSeenRef = fb.ref(db, `users/${userToOffline.key}/lastSeen`);
            await Promise.race([
                Promise.allSettled([
                    fb.onDisconnect(myStatusRef).cancel(),
                    fb.onDisconnect(myLastSeenRef).cancel(),
                    fb.set(myStatusRef, false),
                    fb.set(myLastSeenRef, fb.serverTimestamp()),
                    ...(currentFcmToken
                        ? [fb.remove(fb.ref(db, `fcmTokens/${userToOffline.uid}/${getSafeTokenKey(currentFcmToken)}`))]
                        : [])
                ]),
                new Promise((resolve) => setTimeout(resolve, 2000))
            ]);
        }
        if (authMod && auth) {
            await authMod.signOut(auth);
        }
    } catch (err) {
        console.error(err);
    } finally {
        resetToAuthScreen();
        registerForm.reset();
    }
};

const MOBILE_SLIDE_MS = 350;
let mobileTransitionUntil = 0;
let animatingBodyTimer = null;

function markAppAnimating(durationMs = 380) {
    document.body.classList.add('nova-animating');
    if (animatingBodyTimer) clearTimeout(animatingBodyTimer);
    animatingBodyTimer = setTimeout(() => {
        animatingBodyTimer = null;
        document.body.classList.remove('nova-animating');
    }, durationMs);
}

function markMobileTransitionActive() {
    if (window.innerWidth > 768) return;
    mobileTransitionUntil = Date.now() + MOBILE_SLIDE_MS;
    markAppAnimating(MOBILE_SLIDE_MS + 40);
}

function waitForMobileTransition() {
    const remaining = mobileTransitionUntil - Date.now();
    if (remaining <= 0) return Promise.resolve();
    return new Promise((resolve) => setTimeout(resolve, remaining));
}

function resetMobileSwipeInlineStyles() {
    const sidebarEl = document.getElementById('sidebar');
    if (chatScreen) chatScreen.classList.remove('mobile-swiping');
    if (chatMain) chatMain.style.transform = '';
    if (sidebarEl) sidebarEl.style.transform = '';
}

function closeMobileChatView() {
    stopMyTypingStatus();
    cancelVoiceRecording();
    closeChatSearch();
    closeOpenMessageMenu();
    exitMultiSelectMode();
    hideMentionPopup();
    emojiPicker.classList.add('hidden');
    if (document.activeElement === messageInput) {
        messageInput.blur();
    }
    markMobileTransitionActive();
    resetMobileSwipeInlineStyles();
    chatScreen.classList.remove('mobile-chat-open');
}

function closeTopOverlayIfOpen() {
    if (openMessageMenuMsgId) {
        closeOpenMessageMenu();
        return true;
    }
    if (lightboxEl && !lightboxEl.classList.contains('hidden')) {
        closeImageLightbox();
        return true;
    }
    if (chatSearchBarEl && !chatSearchBarEl.classList.contains('hidden')) {
        closeChatSearch();
        return true;
    }
    if (imagePreviewModalEl && !imagePreviewModalEl.classList.contains('hidden')) {
        closeImagePreviewModal();
        return true;
    }
    if (multiSelectActive) {
        exitMultiSelectMode();
        return true;
    }
    if (forwardModalEl && !forwardModalEl.classList.contains('hidden')) {
        closeForwardModal();
        return true;
    }
    if (editGroupModalEl && !editGroupModalEl.classList.contains('hidden')) {
        closeEditGroupModal();
        return true;
    }
    if (groupModalEl && !groupModalEl.classList.contains('hidden')) {
        closeGroupModal();
        return true;
    }
    if (groupInfoModalEl && !groupInfoModalEl.classList.contains('hidden')) {
        closeGroupInfoModal();
        return true;
    }
    if (passcodeModalEl && !passcodeModalEl.classList.contains('hidden')) {
        closePasscodeModal();
        return true;
    }
    if (profileModalEl && !profileModalEl.classList.contains('hidden')) {
        closeProfileModal();
        return true;
    }
    const newChatModal = document.getElementById('new-chat-modal');
    if (newChatModal && !newChatModal.classList.contains('hidden')) {
        closeNewChatModal();
        return true;
    }
    if (settingsModalEl && !settingsModalEl.classList.contains('hidden')) {
        closeSettingsModal();
        return true;
    }
    if (viewProfileModalEl && !viewProfileModalEl.classList.contains('hidden')) {
        closeViewProfileModal();
        return true;
    }
    if (deleteModalEl && !deleteModalEl.classList.contains('hidden')) {
        closeDeleteModal();
        return true;
    }
    if (emojiPicker && !emojiPicker.classList.contains('hidden')) {
        emojiPicker.classList.add('hidden');
        return true;
    }
    return false;
}

window.backToChatList = function () {
    closeMobileChatView();
    if (location.hash === '#chat' || history.state?.novaView === 'chat') {
        history.back();
    }
};

window.addEventListener('popstate', () => {
    if (ignoreNextPopstateCount > 0) {
        ignoreNextPopstateCount -= 1;
        return;
    }
    if (!currentUser) return;

    isHandlingPopstate = true;
    let closedOverlay = false;
    try {
        closedOverlay = closeTopOverlayIfOpen();
    } finally {
        isHandlingPopstate = false;
    }

    if (closedOverlay) {
        if (overlayHistoryDepth > 0) overlayHistoryDepth -= 1;
        return;
    }

    if (chatScreen.classList.contains('mobile-chat-open')) {
        closeMobileChatView();
    }
});

function createAvatarElement(user, fallbackText = '#', forceColor = null) {
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    applyAvatarToElement(avatar, user, fallbackText, forceColor);
    return avatar;
}

function createGroupAvatarElement(group) {
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    applyGroupAvatarToElement(avatar, group);
    return avatar;
}

function createSearchHintElement(text, isError = false) {
    const hint = document.createElement('div');
    hint.style.padding = '12px 14px';
    hint.style.fontSize = '12px';
    hint.style.textAlign = 'center';
    hint.style.color = isError ? '#fca5a5' : '#64748b';
    hint.style.lineHeight = '1.6';
    hint.textContent = text;
    return hint;
}

function renderUsersList(filterText = '') {
    if (!currentUser) return;
    chatListEl.textContent = '';

    const normalizedFilter = normalizeUsername(filterText).toLowerCase();
    const savedRoomId = getSavedRoomId();

    // ۱. پیام‌های ذخیره‌شده (Saved Messages)
    if (!normalizedFilter || 'پیام‌های ذخیره‌شده سیو مسیج saved messages'.includes(normalizedFilter)) {
        const savedItem = document.createElement('div');
        savedItem.className = `chat-item ${activeRoomId === savedRoomId ? 'active' : ''}`;
        savedItem.dataset.roomId = savedRoomId;
        savedItem.addEventListener('click', () => selectRoom(savedRoomId, null, true));

        const savedAvatar = document.createElement('div');
        savedAvatar.className = 'avatar';
        applySavedAvatarToElement(savedAvatar, 20);

        const savedInfo = document.createElement('div');
        savedInfo.className = 'chat-item-info';

        const savedTop = document.createElement('div');
        savedTop.className = 'chat-item-top';
        const savedName = document.createElement('span');
        savedName.className = 'chat-item-name';
        savedName.textContent = t('savedMessages');
        savedTop.appendChild(savedName);

        const savedPreview = document.createElement('div');
        savedPreview.className = 'chat-item-preview';
        savedPreview.textContent = t('savedMessagesPreview');

        savedInfo.append(savedTop, savedPreview);
        savedItem.append(savedAvatar, savedInfo);
        chatListEl.appendChild(savedItem);
    }

    // ۲. گروه‌های خصوصی
    const joinedGroups = Object.keys(userGroupsMap)
        .map((groupId) => groupDetailsMap[groupId])
        .filter((group) => {
            if (!group || !group.id || !group.name) return false;
            if (normalizedFilter && !group.name.toLowerCase().includes(normalizedFilter) && !String(group.code || '').toLowerCase().includes(normalizedFilter)) {
                return false;
            }
            return true;
        })
        .sort((a, b) => {
            const pinDiff = Number(isChatPinned(b.id)) - Number(isChatPinned(a.id));
            if (pinDiff !== 0) return pinDiff;
            return (Number(b.updatedAt) || 0) - (Number(a.updatedAt) || 0);
        });

    joinedGroups.forEach((group) => {
        const membersCount = group.members && typeof group.members === 'object'
            ? Object.keys(group.members).length
            : 1;

        const groupPinned = isChatPinned(group.id);
        const groupTypers = getRoomActiveTypers(group.id);

        const item = document.createElement('div');
        item.className = `chat-item ${activeRoomId === group.id ? 'active' : ''}${groupPinned ? ' pinned' : ''}`;
        item.dataset.roomId = group.id;
        item.addEventListener('click', () => selectRoom(group.id, null, true));

        const avatarWrapper = document.createElement('div');
        avatarWrapper.className = 'avatar-wrapper';
        const badge = document.createElement('span');
        badge.className = 'group-avatar-badge';
        badge.textContent = isEnglish() ? 'G' : 'گ';
        avatarWrapper.append(createGroupAvatarElement(group), badge);

        const info = document.createElement('div');
        info.className = 'chat-item-info';

        const top = document.createElement('div');
        top.className = 'chat-item-top';
        const nameEl = document.createElement('span');
        nameEl.className = 'chat-item-name';
        nameEl.setAttribute('dir', 'auto');
        nameEl.textContent = group.name;
        top.appendChild(nameEl);

        if (typeof group.lastMessageTime === 'string' && group.lastMessageTime) {
            const timeEl = document.createElement('span');
            timeEl.className = 'chat-item-time';
            timeEl.textContent = group.lastMessageTime;
            top.appendChild(timeEl);
        }

        const groupBottom = document.createElement('div');
        groupBottom.className = 'chat-item-bottom';

        const preview = document.createElement('div');
        preview.className = 'chat-item-preview';
        if (groupTypers.length > 0) {
            preview.appendChild(createChatListTypingElement(true, groupTypers));
        } else if (typeof group.lastMessage === 'string' && group.lastMessage.trim().length > 0) {
            const prefix = group.lastSenderName ? `${group.lastSenderName}: ` : '';
            preview.textContent = `${prefix}${group.lastMessage}`;
        } else {
            preview.style.color = '#34d399';
            preview.textContent = `${t('privateGroup')} • ${formatNum(membersCount)} ${t('memberWord')}`;
        }

        const gPinBtn = document.createElement('button');
        gPinBtn.type = 'button';
        gPinBtn.className = `chat-pin-btn${groupPinned ? ' active' : ''}`;
        gPinBtn.title = groupPinned ? t('unpinChat') : t('pinChat');
        gPinBtn.setAttribute('aria-label', gPinBtn.title);
        gPinBtn.appendChild(createPinIconSvg(13));
        gPinBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePinChat(group.id);
        });

        groupBottom.append(preview, gPinBtn);
        info.append(top, groupBottom);
        item.append(avatarWrapper, info);
        chatListEl.appendChild(item);
    });

    // ۳. مخاطبین خصوصی
    const contacts = Object.values(contactsMap)
        .filter((contact) => {
            if (!contact || !contact.uid || !contact.key || !contact.username) return false;
            if (contact.uid === currentUser.uid) return false;
            const liveProfile = contactProfilesMap[contact.key];
            const searchable = `${contact.username} ${liveProfile?.displayName || ''}`.toLowerCase();
            if (normalizedFilter && !searchable.includes(normalizedFilter)) return false;
            return true;
        })
        .map((contact) => {
            const liveProfile = contactProfilesMap[contact.key];
            return {
                ...contact,
                username: liveProfile?.username || contact.username,
                displayName: liveProfile?.displayName || '',
                bio: liveProfile?.bio || '',
                avatar: liveProfile?.avatar || '',
                avatarColor: liveProfile?.avatarColor || 'default',
                online: liveProfile?.online === true,
                lastSeen: liveProfile?.lastSeen ?? null,
                updatedAt: typeof contact.updatedAt === 'number' ? contact.updatedAt : 0,
                unreadCount: typeof contact.unreadCount === 'number' ? contact.unreadCount : 0
            };
        })
        .sort((a, b) => {
            const roomA = getPrivateRoomId(currentUser.uid, a.uid);
            const roomB = getPrivateRoomId(currentUser.uid, b.uid);
            const pinDiff = Number(isChatPinned(roomB)) - Number(isChatPinned(roomA));
            if (pinDiff !== 0) return pinDiff;
            if (b.updatedAt !== a.updatedAt) return b.updatedAt - a.updatedAt;
            const onlineDiff = Number(b.online) - Number(a.online);
            if (onlineDiff !== 0) return onlineDiff;
            return a.username.localeCompare(b.username, 'en', { sensitivity: 'base' });
        });

    contacts.forEach((user) => {
        const roomId = getPrivateRoomId(currentUser.uid, user.uid);
        const isOnline = user.online === true;
        const isBlocked = Boolean(blockedUsersMap[user.uid]);
        const isPinned = isChatPinned(roomId);
        const roomTypers = !isBlocked ? getRoomActiveTypers(roomId) : [];

        const item = document.createElement('div');
        item.className = `chat-item ${activeRoomId === roomId ? 'active' : ''}${isPinned ? ' pinned' : ''}`;
        item.dataset.roomId = roomId;
        item.addEventListener('click', () => selectRoom(roomId, user, true));

        const avatarWrapper = document.createElement('div');
        avatarWrapper.className = 'avatar-wrapper';
        const dot = document.createElement('span');
        dot.className = `status-dot ${isOnline && !isBlocked ? 'online' : 'offline'}`;
        avatarWrapper.append(createAvatarElement(user), dot);

        const info = document.createElement('div');
        info.className = 'chat-item-info';

        const top = document.createElement('div');
        top.className = 'chat-item-top';
        const nameEl = document.createElement('span');
        nameEl.className = 'chat-item-name';
        nameEl.setAttribute('dir', user.displayName ? 'auto' : 'ltr');
        nameEl.textContent = getUserDisplayLabel(user);
        top.appendChild(nameEl);

        const hasLastMsg = typeof user.lastMessage === 'string' && user.lastMessage.trim().length > 0;
        const isMyLastMsg = hasLastMsg && user.lastSenderUid === currentUser.uid && !isBlocked;
        const hasTime = typeof user.lastMessageTime === 'string' && user.lastMessageTime;

        if (isMyLastMsg || hasTime) {
            const metaEl = document.createElement('div');
            metaEl.className = 'chat-item-meta';

            if (isMyLastMsg) {
                const readTs = typeof contactReadStatusMap[user.key] === 'number' ? contactReadStatusMap[user.key] : 0;
                const isSeen = user.updatedAt > 0 && readTs >= user.updatedAt;
                const checkEl = document.createElement('span');
                checkEl.className = `chat-item-check${isSeen ? ' seen' : ''}`;
                checkEl.textContent = isSeen ? '✓✓' : '✓';
                checkEl.title = isSeen ? t('seen') : t('sent');
                metaEl.appendChild(checkEl);
            }

            if (hasTime) {
                const timeEl = document.createElement('span');
                timeEl.className = 'chat-item-time';
                timeEl.textContent = user.lastMessageTime;
                metaEl.appendChild(timeEl);
            }

            top.appendChild(metaEl);
        }

        const bottom = document.createElement('div');
        bottom.className = 'chat-item-bottom';

        const preview = document.createElement('div');
        preview.className = 'chat-item-preview';

        if (isBlocked) {
            preview.style.color = '#f87171';
            preview.textContent = t('blockedLabel');
        } else if (roomTypers.length > 0) {
            preview.appendChild(createChatListTypingElement(false, roomTypers));
        } else if (typeof user.lastMessage === 'string' && user.lastMessage.trim().length > 0) {
            const prefix = user.lastSenderUid === currentUser.uid ? t('youPrefix') : '';
            preview.style.color = '#94a3b8';
            preview.textContent = `${prefix}${user.lastMessage}`;
        } else {
            preview.style.color = isOnline ? '#10b981' : '#64748b';
            preview.textContent = isOnline ? t('online') : formatLastSeen(user.lastSeen);
        }

        bottom.appendChild(preview);

        const itemActions = document.createElement('div');
        itemActions.className = 'chat-item-actions';

        if (user.unreadCount > 0 && activeRoomId !== roomId && !isBlocked) {
            const badge = document.createElement('span');
            badge.className = 'unread-badge';
            badge.textContent = user.unreadCount > 99 ? (isEnglish() ? '99+' : '+۹۹') : formatNum(user.unreadCount);
            itemActions.appendChild(badge);
        }

        const cPinBtn = document.createElement('button');
        cPinBtn.type = 'button';
        cPinBtn.className = `chat-pin-btn${isPinned ? ' active' : ''}`;
        cPinBtn.title = isPinned ? t('unpinChat') : t('pinChat');
        cPinBtn.setAttribute('aria-label', cPinBtn.title);
        cPinBtn.appendChild(createPinIconSvg(13));
        cPinBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePinChat(roomId);
        });
        itemActions.appendChild(cPinBtn);
        bottom.appendChild(itemActions);

        info.append(top, bottom);
        item.append(avatarWrapper, info);
        chatListEl.appendChild(item);
    });

    if (normalizedFilter) {
        const alreadyInContacts = Boolean(contactsMap[normalizedFilter]);

        if (!alreadyInContacts && normalizedFilter !== currentUser.key) {
            if (remoteSearchState.query === normalizedFilter && remoteSearchState.status === 'loading') {
                chatListEl.appendChild(createSearchHintElement(`در حال جستجوی @${normalizedFilter}...`));
            } else if (
                remoteSearchState.query === normalizedFilter &&
                remoteSearchState.status === 'found' &&
                remoteSearchState.user
            ) {
                const foundUser = remoteSearchState.user;
                const isOnline = foundUser.online === true;

                const item = document.createElement('div');
                item.className = 'chat-item';
                item.style.borderColor = 'rgba(56, 189, 248, 0.45)';
                item.style.background = 'rgba(56, 189, 248, 0.08)';
                item.addEventListener('click', async () => {
                    if (searchChatInput) searchChatInput.value = '';
                    remoteSearchState = { query: '', status: 'idle', user: null };
                    await saveContactForMe(foundUser);
                    const roomId = getPrivateRoomId(currentUser.uid, foundUser.uid);
                    selectRoom(roomId, foundUser, true);
                });

                const avatarWrapper = document.createElement('div');
                avatarWrapper.className = 'avatar-wrapper';
                const dot = document.createElement('span');
                dot.className = `status-dot ${isOnline ? 'online' : 'offline'}`;
                avatarWrapper.append(createAvatarElement(foundUser), dot);

                const info = document.createElement('div');
                info.className = 'chat-item-info';

                const top = document.createElement('div');
                top.className = 'chat-item-top';
                const nameEl = document.createElement('span');
                nameEl.className = 'chat-item-name';
                nameEl.setAttribute('dir', foundUser.displayName ? 'auto' : 'ltr');
                nameEl.textContent = getUserDisplayLabel(foundUser);
                top.appendChild(nameEl);

                const preview = document.createElement('div');
                preview.className = 'chat-item-preview';
                preview.style.color = '#38bdf8';
                preview.textContent = 'کاربر پیدا شد • برای شروع چت کلیک کنید';

                info.append(top, preview);
                item.append(avatarWrapper, info);
                chatListEl.appendChild(item);
            } else if (remoteSearchState.query === normalizedFilter && remoteSearchState.status === 'not_found' && joinedGroups.length === 0) {
                chatListEl.appendChild(createSearchHintElement(`کاربری با یوزرنیم @${normalizedFilter} پیدا نشد.`));
            } else if (remoteSearchState.query === normalizedFilter && remoteSearchState.status === 'error') {
                chatListEl.appendChild(createSearchHintElement('خطا در جستجوی کاربر. اتصال اینترنت را بررسی کنید.', true));
            }
        }
    } else if (contacts.length === 0 && joinedGroups.length === 0) {
        chatListEl.appendChild(
            createSearchHintElement(t('emptyContactsHint'))
        );
    }
}

window.filterUsers = function () {
    const raw = normalizeUsername(searchChatInput?.value || '');
    const key = raw.toLowerCase();

    if (searchDebounceTimer) {
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = null;
    }

    if (!key || !currentUser || !firebaseReady || key === currentUser.key || contactsMap[key] || !USERNAME_REGEX.test(raw)) {
        searchRequestToken += 1;
        remoteSearchState = { query: '', status: 'idle', user: null };
        renderUsersList(searchChatInput?.value || '');
        return;
    }

    const token = ++searchRequestToken;
    remoteSearchState = { query: key, status: 'loading', user: null };
    renderUsersList(searchChatInput?.value || '');

    searchDebounceTimer = setTimeout(async () => {
        try {
            const foundUser = await lookupUserByKey(key);
            if (token !== searchRequestToken || !currentUser) return;

            if (foundUser && foundUser.uid !== currentUser.uid) {
                remoteSearchState = { query: key, status: 'found', user: foundUser };
            } else {
                remoteSearchState = { query: key, status: 'not_found', user: null };
            }
        } catch (err) {
            if (token !== searchRequestToken) return;
            console.error(err);
            remoteSearchState = { query: key, status: 'error', user: null };
        }
        renderUsersList(searchChatInput?.value || '');
    }, SEARCH_DEBOUNCE_MS);
};

function updateActiveHeaderStatus() {
    if (isSavedRoom(activeRoomId)) {
        document.getElementById('active-chat-title').textContent = t('savedMessages');
        applySavedAvatarToElement(document.getElementById('active-chat-avatar'), 20);
        const statusEl = document.getElementById('active-chat-status');
        statusEl.textContent = t('savedMessagesStatus');
        statusEl.style.color = '#38bdf8';
        return;
    }

    if (isGroupRoom(activeRoomId)) {
        const group = groupDetailsMap[activeRoomId];
        if (!group) return;
        const count = group.members && typeof group.members === 'object' ? Object.keys(group.members).length : 1;
        document.getElementById('active-chat-title').textContent = group.name;
        applyGroupAvatarToElement(document.getElementById('active-chat-avatar'), group);
        const statusEl = document.getElementById('active-chat-status');
        statusEl.textContent = `${formatNum(count)} ${t('memberWord')}`;
        statusEl.style.color = '#34d399';
        return;
    }

    if (!activeTargetUser || !isPrivateRoom(activeRoomId)) return;
    const freshUser = contactProfilesMap[activeTargetUser.key];
    if (freshUser) {
        activeTargetUser = freshUser;
        const isOnline = freshUser.online === true;
        const statusEl = document.getElementById('active-chat-status');
        document.getElementById('active-chat-title').textContent = getUserDisplayLabel(freshUser);
        applyAvatarToElement(document.getElementById('active-chat-avatar'), freshUser);
        statusEl.textContent = isOnline ? t('onlineDot') : formatLastSeen(freshUser.lastSeen);
        statusEl.style.color = isOnline ? '#10b981' : '#94a3b8';
    }
}

function showEmptyChatState(text) {
    chatMessages.textContent = '';
    const emptyEl = document.createElement('div');
    emptyEl.className = 'empty-chat-state';
    emptyEl.textContent = text;
    chatMessages.appendChild(emptyEl);
}

function clearEmptyChatState() {
    const emptyEl = chatMessages.querySelector('.empty-chat-state');
    if (emptyEl) emptyEl.remove();
}

function isNearBottom() {
    return chatMessages.scrollHeight - chatMessages.scrollTop - chatMessages.clientHeight < 180;
}

let scrollBottomRafId = null;
let scrollIdleTimer = null;

function updateScrollBottomButton() {
    scrollBottomRafId = null;
    if (!scrollBottomBtnEl || !chatMessages) return;

    const scrollHeight = chatMessages.scrollHeight;
    const clientHeight = chatMessages.clientHeight;
    const hasScrollable = scrollHeight - clientHeight > 140;
    const nearBottom = scrollHeight - chatMessages.scrollTop - clientHeight < 180;
    const shouldShow = hasScrollable && !nearBottom;

    if (!shouldShow) {
        unseenBelowCount = 0;
        if (lastScrollBtnVisible) {
            lastScrollBtnVisible = false;
            scrollBottomBtnEl.classList.add('hidden');
        }
        if (scrollBottomBadgeEl && lastScrollBadgeText !== '') {
            lastScrollBadgeText = '';
            scrollBottomBadgeEl.classList.add('hidden');
        }
    } else {
        if (!lastScrollBtnVisible) {
            lastScrollBtnVisible = true;
            scrollBottomBtnEl.classList.remove('hidden');
        }
        if (scrollBottomBadgeEl) {
            const nextBadge = unseenBelowCount > 0
                ? (unseenBelowCount > 99 ? (isEnglish() ? '99+' : '+۹۹') : formatNum(unseenBelowCount))
                : '';
            if (nextBadge !== lastScrollBadgeText) {
                lastScrollBadgeText = nextBadge;
                if (nextBadge) {
                    scrollBottomBadgeEl.textContent = nextBadge;
                    scrollBottomBadgeEl.classList.remove('hidden');
                } else {
                    scrollBottomBadgeEl.classList.add('hidden');
                }
            }
        }
    }
}

function handleChatMessagesScroll() {
    if (chatMessages && !chatMessages.classList.contains('is-scrolling')) {
        chatMessages.classList.add('is-scrolling');
    }
    if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => {
        scrollIdleTimer = null;
        if (chatMessages) chatMessages.classList.remove('is-scrolling');
    }, 140);

    if (scrollBottomRafId === null) {
        scrollBottomRafId = requestAnimationFrame(updateScrollBottomButton);
    }
}

window.scrollToBottom = function (smooth = true) {
    unseenBelowCount = 0;
    chatMessages.scrollTo({
        top: chatMessages.scrollHeight,
        behavior: smooth ? 'smooth' : 'auto'
    });
    updateScrollBottomButton();
};

function getMessageDateKey(ts) {
    if (typeof ts !== 'number' || !Number.isFinite(ts) || ts <= 0) return '';
    const d = new Date(ts);
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function formatDateSeparatorLabel(ts) {
    const d = new Date(ts);
    const now = new Date();
    const isSameDay =
        d.getFullYear() === now.getFullYear() &&
        d.getMonth() === now.getMonth() &&
        d.getDate() === now.getDate();
    if (isSameDay) return t('today');

    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    const isYesterday =
        d.getFullYear() === yesterday.getFullYear() &&
        d.getMonth() === yesterday.getMonth() &&
        d.getDate() === yesterday.getDate();
    if (isYesterday) return t('yesterday');

    const sameYear = d.getFullYear() === now.getFullYear();
    return d.toLocaleDateString(isEnglish() ? 'en-US' : 'fa-IR', sameYear
        ? { day: 'numeric', month: 'long' }
        : { day: 'numeric', month: 'long', year: 'numeric' }
    );
}

function syncChatDateSeparators() {
    if (!chatMessages) return;
    chatMessages.querySelectorAll('.date-separator').forEach((el) => el.remove());

    let lastDateKey = '';
    const msgNodes = Array.from(chatMessages.querySelectorAll('.message[data-msg-id]'));
    msgNodes.forEach((msgEl) => {
        const msgId = msgEl.dataset.msgId;
        const msg = messagesData.get(msgId);
        if (!msg || typeof msg.timestamp !== 'number') return;

        const dateKey = getMessageDateKey(msg.timestamp);
        if (!dateKey || dateKey === lastDateKey) return;

        lastDateKey = dateKey;
        const sep = document.createElement('div');
        sep.className = 'date-separator';
        sep.textContent = formatDateSeparatorLabel(msg.timestamp);
        chatMessages.insertBefore(sep, msgEl);
    });
}

function renderTextWithLinks(container, text) {
    const parts = text.split(URL_REGEX);
    parts.forEach((part) => {
        if (!part) return;
        if (/^https?:\/\//i.test(part)) {
            const link = document.createElement('a');
            link.className = 'msg-link';
            link.href = part;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.setAttribute('dir', 'ltr');
            link.textContent = part;
            container.appendChild(link);
        } else {
            const mentionParts = part.split(/(@[a-zA-Z0-9_]{3,20})/g);
            mentionParts.forEach((mPart) => {
                if (!mPart) return;
                if (/^@[a-zA-Z0-9_]{3,20}$/.test(mPart)) {
                    const span = document.createElement('span');
                    span.className = 'msg-mention';
                    span.setAttribute('dir', 'ltr');
                    span.textContent = mPart;
                    container.appendChild(span);
                } else {
                    container.appendChild(document.createTextNode(mPart));
                }
            });
        }
    });
}

function renderMessageContent(msgDiv, msgId, msg, isInitial) {
    const isMine = msg.senderUid === currentUser.uid;
    if (activeVoicePlayer && msgDiv.contains(activeVoicePlayer.audioEl)) {
        stopActiveVoicePlayback();
    }
    msgDiv.textContent = '';

    if (!isMine && (msg.senderName || msg.senderKey)) {
        const senderInfo = getMessageSenderDisplayInfo(msg);
        const senderEl = document.createElement('span');
        senderEl.className = 'sender-name';
        if (senderInfo.key) senderEl.dataset.senderKey = senderInfo.key;
        senderEl.setAttribute('dir', senderInfo.hasDisplayName ? 'auto' : 'ltr');
        senderEl.textContent = senderInfo.label;
        msgDiv.appendChild(senderEl);
    }

    if (typeof msg.forwardedFrom === 'string' && msg.forwardedFrom.trim().length > 0) {
        const fwdInfo = resolveDisplayInfoFromRawLabel(msg.forwardedFrom);
        const fwdEl = document.createElement('div');
        fwdEl.className = 'msg-forwarded-tag';
        if (fwdInfo.key) fwdEl.dataset.senderKey = fwdInfo.key;
        fwdEl.textContent = `${t('forwardedFrom')}${fwdInfo.label}`;
        msgDiv.appendChild(fwdEl);
    }

    if (msg.replyTo && typeof msg.replyTo.id === 'string') {
        const quoteEl = document.createElement('div');
        quoteEl.className = 'msg-reply-quote';
        quoteEl.title = 'رفتن به پیام اصلی';
        quoteEl.addEventListener('click', (e) => {
            e.stopPropagation();
            jumpToMessage(msg.replyTo.id);
        });

        const replySenderInfo = resolveDisplayInfoFromRawLabel(msg.replyTo.senderName, msg.replyTo.id);
        const quoteSender = document.createElement('span');
        quoteSender.className = 'msg-reply-sender';
        if (replySenderInfo.key) quoteSender.dataset.senderKey = replySenderInfo.key;
        quoteSender.setAttribute('dir', replySenderInfo.hasDisplayName ? 'auto' : 'ltr');
        quoteSender.textContent = replySenderInfo.label;

        const quoteText = document.createElement('span');
        quoteText.className = 'msg-reply-text';
        quoteText.textContent = msg.replyTo.preview || '';

        quoteEl.append(quoteSender, quoteText);
        msgDiv.appendChild(quoteEl);
    }

    const hasText = typeof msg.text === 'string' && msg.text.length > 0;
    if (hasText) {
        const textEl = document.createElement('p');
        renderTextWithLinks(textEl, msg.text);
        msgDiv.appendChild(textEl);
    }

    if (isValidImageDataUrl(msg.image)) {
        const shouldFollow = isInitial || isMine || isNearBottom();
        const imgEl = document.createElement('img');
        imgEl.src = msg.image;
        imgEl.alt = 'تصویر ارسالی';
        imgEl.title = 'برای بزرگ‌نمایی کلیک کنید';
        imgEl.loading = 'lazy';
        imgEl.decoding = 'async';
        imgEl.addEventListener('click', () => openImageLightbox(msg.image));
        imgEl.addEventListener(
            'load',
            () => {
                if (shouldFollow) scrollToBottom(false);
            },
            { once: true }
        );
        msgDiv.appendChild(imgEl);
    }

    if (isValidAudioDataUrl(msg.audio)) {
        msgDiv.appendChild(createTelegramVoicePlayer(msgId, msg));
    }

    const footerEl = document.createElement('div');
    footerEl.className = 'msg-footer';

    // دکمه سه‌نقطه (شامل واکنش، پاسخ، فوروارد، پین، ویرایش و حذف)
    const actionsEl = document.createElement('div');
    actionsEl.className = 'msg-actions';

    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.className = 'msg-menu-btn';
    menuBtn.title = 'گزینه‌های پیام';
    menuBtn.setAttribute('aria-label', 'گزینه‌های پیام');
    menuBtn.appendChild(createMenuIconSvg('dots'));
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMessageMenu(msgId, menuBtn);
    });
    actionsEl.appendChild(menuBtn);
    footerEl.appendChild(actionsEl);

    const metaEl = document.createElement('div');
    metaEl.className = 'msg-meta';

    if (msg.edited === true) {
        const editedEl = document.createElement('span');
        editedEl.className = 'msg-edited';
        editedEl.textContent = t('edited');
        metaEl.appendChild(editedEl);
    }

    const timeEl = document.createElement('span');
    timeEl.textContent = typeof msg.time === 'string' ? msg.time : '';
    metaEl.appendChild(timeEl);

    if (isMine) {
        const checkEl = document.createElement('span');
        checkEl.className = 'msg-check';
        applyCheckmarkState(checkEl, msg);
        metaEl.appendChild(checkEl);
    }

    footerEl.appendChild(metaEl);
    msgDiv.appendChild(footerEl);

    renderMessageReactions(msgId);
}

function createMessageElement(msgId, msg, isInitial) {
    const isMine = msg.senderUid === currentUser.uid;
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isMine ? 'sent' : 'received'}`;
    msgDiv.dataset.msgId = msgId;

    if (isInitial) {
        msgDiv.style.animation = 'none';
    }

    msgDiv.addEventListener('click', (e) => {
        if (!multiSelectActive) return;
        e.preventDefault();
        e.stopPropagation();
        toggleMessageSelection(msgId);
    });

    msgDiv.addEventListener('dblclick', (e) => {
        if (multiSelectActive) return;
        if (e.target.closest('button, a, img, .tg-voice-waveform, .msg-context-menu, .msg-reply-quote')) return;
        startReplyMessage(msgId);
    });

    renderMessageContent(msgDiv, msgId, msg, isInitial);
    return { msgDiv, isMine };
}

function updateActiveChatItemHighlight(roomId) {
    if (!chatListEl) return;
    chatListEl.querySelectorAll('.chat-item[data-room-id]').forEach((el) => {
        const isTarget = el.dataset.roomId === roomId;
        el.classList.toggle('active', isTarget);
        if (isTarget) {
            const badge = el.querySelector('.unread-badge');
            if (badge) badge.remove();
        }
    });
}

function showChatLoadingState() {
    chatMessages.textContent = '';
    const loadingEl = document.createElement('div');
    loadingEl.className = 'empty-chat-state chat-loading-state';
    loadingEl.textContent = t('loadingMsgs');
    chatMessages.appendChild(loadingEl);
}

function syncRoomCacheFromCurrentState(roomId) {
    if (!roomId) return;
    const entries = Array.from(messagesData.entries()).slice(-MESSAGES_PAGE_SIZE);
    roomMessagesCache.set(roomId, entries);
}

function renderBatchMessages(entries, roomId, requestToken = activeRoomToken) {
    chatMessages.textContent = '';
    messageElements.clear();
    messagesData.clear();

    const visibleEntries = entries.filter(
        ([, msg]) => msg && !(isGroupRoom(roomId) && blockedUsersMap[msg.senderUid])
    );

    if (visibleEntries.length === 0) {
        showEmptyChatState(
            isSavedRoom(roomId)
                ? t('emptySaved')
                : t('emptyChat')
        );
        return;
    }

    const fragment = document.createDocumentFragment();
    visibleEntries.forEach(([msgId, msg]) => {
        if (!msg || messageElements.has(msgId)) return;
        messagesData.set(msgId, msg);
        const { msgDiv } = createMessageElement(msgId, msg, true);
        messageElements.set(msgId, msgDiv);
        fragment.appendChild(msgDiv);
    });

    chatMessages.appendChild(fragment);
    syncChatDateSeparators();
    chatMessages.scrollTop = chatMessages.scrollHeight;
    requestAnimationFrame(() => {
        if (requestToken === activeRoomToken && chatMessages) {
            chatMessages.scrollTop = chatMessages.scrollHeight;
            updateScrollBottomButton();
        }
    });
}

async function selectRoom(roomId, targetUser, openMobileView = true) {
    if (!currentUser || !roomId) return;

    // اگر همین چت از قبل باز و لود شده است، دوباره از سرور نگیر (باز شدن فوری)
    if (activeRoomId === roomId && messageUnsubs.length > 0) {
        if (openMobileView) {
            resetMobileSwipeInlineStyles();
            markMobileTransitionActive();
            chatScreen.classList.add('mobile-chat-open');
            if (location.hash !== '#chat') {
                history.pushState({ novaView: 'chat' }, '', '#chat');
            }
        }
        if (isPrivateRoom(roomId) && activeTargetUser) {
            markCurrentRoomAsRead();
        }
        updateActiveChatItemHighlight(roomId);
        return;
    }

    stopMyTypingStatus();
    cancelVoiceRecording();
    cancelEditMessage();
    cancelReplyMessage();
    closeChatSearch();
    closeDeleteModal();
    closeForwardModal();
    exitMultiSelectMode();
    hideMentionPopup();

    activeRoomId = roomId;
    activeTargetUser = targetUser;
    emojiPicker.classList.add('hidden');

    if (openMobileView && location.hash !== '#chat') {
        history.pushState({ novaView: 'chat' }, '', '#chat');
    }

    if (isSavedRoom(roomId)) {
        document.getElementById('active-chat-title').textContent = t('savedMessages');
        applySavedAvatarToElement(document.getElementById('active-chat-avatar'), 20);
        const statusEl = document.getElementById('active-chat-status');
        statusEl.textContent = t('savedMessagesStatus');
        statusEl.style.color = '#38bdf8';
        if (activeChatInfoEl) {
            activeChatInfoEl.classList.remove('clickable');
            activeChatInfoEl.title = '';
        }
    } else if (isGroupRoom(roomId)) {
        const group = groupDetailsMap[roomId] || { name: 'گروه خصوصی', code: roomId.replace(/^grp_/, ''), members: {} };
        const count = group.members && typeof group.members === 'object' ? Object.keys(group.members).length : 1;
        document.getElementById('active-chat-title').textContent = group.name;
        applyGroupAvatarToElement(document.getElementById('active-chat-avatar'), group);
        const statusEl = document.getElementById('active-chat-status');
        statusEl.textContent = `${formatNum(count)} ${t('memberWord')}`;
        statusEl.style.color = '#34d399';
        if (activeChatInfoEl) {
            activeChatInfoEl.classList.add('clickable');
            activeChatInfoEl.title = 'مشاهده اعضا و تنظیمات گروه';
        }
    } else {
        const liveProfile = contactProfilesMap[targetUser.key] || targetUser;
        document.getElementById('active-chat-title').textContent = getUserDisplayLabel(liveProfile);
        applyAvatarToElement(document.getElementById('active-chat-avatar'), liveProfile);
        const isOnline = liveProfile.online === true;
        const statusEl = document.getElementById('active-chat-status');
        statusEl.textContent = isOnline ? t('onlineDot') : formatLastSeen(liveProfile.lastSeen);
        statusEl.style.color = isOnline ? '#10b981' : '#94a3b8';
        if (activeChatInfoEl) {
            activeChatInfoEl.classList.add('clickable');
            activeChatInfoEl.title = 'مشاهده پروفایل و تنظیمات مخاطب';
        }
    }

    clearMessageListeners();
    updateBlockUI();
    updateActiveChatItemHighlight(roomId);

    if (window.innerWidth > 768 && chatMain) {
        chatMain.classList.remove('room-entering');
        void chatMain.offsetWidth;
        chatMain.classList.add('room-entering');
        setTimeout(() => chatMain.classList.remove('room-entering'), 280);
    }

    const requestToken = ++activeRoomToken;

    // اگر این چت قبلاً باز شده، فوراً از کش حافظه بدون هیچ مکثی نمایش بده
    const hasCachedMessages = roomMessagesCache.has(roomId);
    if (roomReactionsCache.has(roomId)) {
        roomReactionsMap = roomReactionsCache.get(roomId) || {};
    }
    if (roomPinnedCache.has(roomId)) {
        currentPinnedMessage = roomPinnedCache.get(roomId) || null;
        renderPinnedBanner();
    }

    if (hasCachedMessages) {
        const cachedList = roomMessagesCache.get(roomId) || [];
        const fastSlice = (openMobileView && window.innerWidth <= 768 && cachedList.length > 26)
            ? cachedList.slice(-26)
            : cachedList;
        renderBatchMessages(fastSlice, roomId, requestToken);
    } else {
        showChatLoadingState();
    }

    // شروع انیمیشن اسلاید iOS موبایل با دو فریم پاک برای حداکثر نرمی ۶۰/۱۲۰ فریم
    if (openMobileView) {
        resetMobileSwipeInlineStyles();
        markMobileTransitionActive();
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                if (requestToken === activeRoomToken && currentUser) {
                    chatScreen.classList.add('mobile-chat-open');
                }
            });
        });
    }

    unsubscribeReactions = fb.onValue(
        fb.ref(db, `reactions/${roomId}`),
        (snap) => {
            if (requestToken !== activeRoomToken || !currentUser) return;
            const freshReactions = snap.val() || {};
            const hasAny = Object.keys(freshReactions).length > 0 || Object.keys(roomReactionsMap).length > 0;
            roomReactionsMap = freshReactions;
            roomReactionsCache.set(roomId, roomReactionsMap);
            if (!hasAny) return;
            if (Date.now() < mobileTransitionUntil) {
                waitForMobileTransition().then(() => {
                    if (requestToken === activeRoomToken && currentUser) {
                        renderAllRoomReactions();
                    }
                });
            } else {
                renderAllRoomReactions();
            }
        },
        () => {}
    );

    if (!isSavedRoom(roomId)) {
        unsubscribeTyping = fb.onValue(
            fb.ref(db, `typing/${roomId}`),
            (snap) => {
                if (requestToken !== activeRoomToken || !currentUser) return;
                renderTypingIndicator(snap.val() || {});
            },
            () => {}
        );
    }

    unsubscribePinned = fb.onValue(
        fb.ref(db, `pinnedMessages/${roomId}`),
        (snap) => {
            if (requestToken !== activeRoomToken || !currentUser) return;
            currentPinnedMessage = snap.exists() ? snap.val() : null;
            roomPinnedCache.set(roomId, currentPinnedMessage);
            renderPinnedBanner();
        },
        () => {}
    );

    if (isPrivateRoom(roomId) && targetUser && targetUser.uid) {
        markCurrentRoomAsRead();

        unsubscribeReadStatus = fb.onValue(
            fb.ref(db, `readStatus/${roomId}/${targetUser.uid}`),
            (snap) => {
                if (requestToken !== activeRoomToken || !currentUser) return;
                const val = snap.val();
                targetLastReadTs = typeof val === 'number' ? val : 0;
                updateSentMessagesReadState();
            },
            () => {}
        );

        unsubscribeBlockedByTarget = fb.onValue(
            fb.ref(db, `blocked/${targetUser.uid}/${currentUser.uid}`),
            (snap) => {
                if (requestToken !== activeRoomToken || !currentUser) return;
                isBlockedByTarget = snap.val() === true;
                updateBlockUI();
            },
            () => {}
        );
    }

    const messagesQuery = fb.query(
        fb.ref(db, `messages/${roomId}`),
        fb.orderByChild('timestamp'),
        fb.limitToLast(MESSAGES_PAGE_SIZE)
    );

    try {
        const [initialSnap] = await Promise.all([
            fb.get(messagesQuery),
            waitForMobileTransition()
        ]);
        if (requestToken !== activeRoomToken || !currentUser) return;

        const initialEntries = [];
        initialSnap.forEach((childSnap) => {
            initialEntries.push([childSnap.key, childSnap.val()]);
        });

        roomMessagesCache.set(roomId, initialEntries);

        if (!hasCachedMessages) {
            renderBatchMessages(initialEntries, roomId, requestToken);
        } else {
            // حفظ پیام‌های در حال ارسال (_pending) تا حین همگام‌سازی حذف نشوند
            const pendingEntries = [];
            messagesData.forEach((m, id) => {
                if (m && m._pending) pendingEntries.push([id, m]);
            });

            const freshIds = new Set(initialEntries.map(([id]) => id));
            let needsFullReorder = false;

            // اگر پیام‌های قدیمی‌تر در صفحه فعلی (به دلیل fastSlice موبایل) نیستند، مرتب از نو رندر کن
            const firstRenderedId = chatMessages.querySelector('.message[data-msg-id]')?.dataset?.msgId || '';
            const firstRenderedIdx = firstRenderedId ? initialEntries.findIndex(([id]) => id === firstRenderedId) : -1;
            if (firstRenderedIdx > 0) {
                needsFullReorder = true;
            }

            if (needsFullReorder) {
                const merged = initialEntries.slice();
                pendingEntries.forEach(([pid, pmsg]) => {
                    if (!freshIds.has(pid)) merged.push([pid, pmsg]);
                });
                const wasAtBottom = isNearBottom();
                const prevBottomOffset = chatMessages.scrollHeight - chatMessages.scrollTop;
                renderBatchMessages(merged, roomId, requestToken);
                if (!wasAtBottom) {
                    chatMessages.scrollTop = Math.max(0, chatMessages.scrollHeight - prevBottomOffset);
                }
            } else {
                for (const [existingId, existingEl] of Array.from(messageElements.entries())) {
                    const existingMsg = messagesData.get(existingId);
                    if (existingMsg && existingMsg._pending) continue;
                    if (!freshIds.has(existingId)) {
                        existingEl.remove();
                        messageElements.delete(existingId);
                        messagesData.delete(existingId);
                    }
                }

                const follow = isNearBottom();
                const newFrag = document.createDocumentFragment();
                let addedCount = 0;

                initialEntries.forEach(([msgId, msg]) => {
                    if (!msg) return;
                    if (isGroupRoom(roomId) && blockedUsersMap[msg.senderUid]) return;

                    if (!messageElements.has(msgId)) {
                        messagesData.set(msgId, msg);
                        const { msgDiv } = createMessageElement(msgId, msg, true);
                        messageElements.set(msgId, msgDiv);
                        newFrag.appendChild(msgDiv);
                        addedCount += 1;
                    } else {
                        const prev = messagesData.get(msgId);
                        if (prev && (prev.text !== msg.text || prev.edited !== msg.edited || prev._pending)) {
                            messagesData.set(msgId, msg);
                            const el = messageElements.get(msgId);
                            el.classList.remove('is-pending', 'is-failed');
                            renderMessageContent(el, msgId, msg, true);
                        }
                    }
                });

                if (addedCount > 0) {
                    clearEmptyChatState();
                    chatMessages.appendChild(newFrag);
                    syncChatDateSeparators();
                    if (follow) chatMessages.scrollTop = chatMessages.scrollHeight;
                    updateScrollBottomButton();
                } else if (messageElements.size === 0) {
                    showEmptyChatState(
                        isSavedRoom(roomId)
                            ? t('emptySaved')
                            : t('emptyChat')
                    );
                }
            }
        }
    } catch (err) {
        if (requestToken !== activeRoomToken) return;
        console.error(err);
        if (!hasCachedMessages) {
            showEmptyChatState('خطا در دریافت پیام‌ها. دسترسی دیتابیس یا اینترنت را بررسی کنید.');
        }
        return;
    }

    const unsubAdded = fb.onChildAdded(
        messagesQuery,
        (childSnap) => {
            if (requestToken !== activeRoomToken || !currentUser) return;
            const msgId = childSnap.key;
            const msg = childSnap.val();
            if (!msg || messageElements.has(msgId)) return;
            if (isGroupRoom(activeRoomId) && blockedUsersMap[msg.senderUid]) return;

            const follow = isNearBottom();
            clearEmptyChatState();
            messagesData.set(msgId, msg);
            syncRoomCacheFromCurrentState(roomId);

            const { msgDiv, isMine } = createMessageElement(msgId, msg, false);
            messageElements.set(msgId, msgDiv);
            chatMessages.appendChild(msgDiv);
            syncChatDateSeparators();

            if (!isMine) {
                playChatSound('receive');
                if (isPrivateRoom(activeRoomId)) markCurrentRoomAsRead();
            }

            if (isMine || follow) {
                scrollToBottom(true);
            } else {
                unseenBelowCount += 1;
                updateScrollBottomButton();
            }
        },
        (err) => {
            if (requestToken !== activeRoomToken) return;
            console.error(err);
            showChatNotice('خطا در دریافت زنده پیام‌های جدید.');
        }
    );

    const unsubChanged = fb.onChildChanged(
        messagesQuery,
        (childSnap) => {
            if (requestToken !== activeRoomToken || !currentUser) return;
            const msgId = childSnap.key;
            const msg = childSnap.val();
            const existingEl = messageElements.get(msgId);
            if (!msg || !existingEl) return;

            messagesData.set(msgId, msg);
            syncRoomCacheFromCurrentState(roomId);
            renderMessageContent(existingEl, msgId, msg, true);
        },
        () => {}
    );

    const unsubRemoved = fb.onChildRemoved(
        messagesQuery,
        (childSnap) => {
            if (requestToken !== activeRoomToken || !currentUser) return;
            const msgId = childSnap.key;
            const existingEl = messageElements.get(msgId);
            if (existingEl) existingEl.remove();

            messageElements.delete(msgId);
            messagesData.delete(msgId);
            syncRoomCacheFromCurrentState(roomId);
            syncChatDateSeparators();
            updateScrollBottomButton();

            if (openMessageMenuMsgId === msgId) {
                openMessageMenuMsgId = null;
            }
            if (editingMessageId === msgId) {
                cancelEditMessage();
            }
            if (replyingToMessage?.id === msgId) {
                cancelReplyMessage();
            }
            if (pendingDeleteMsgId === msgId) {
                closeDeleteModal();
            }
            if (messageElements.size === 0) {
                showEmptyChatState(
                    isSavedRoom(activeRoomId)
                        ? t('emptySaved')
                        : t('emptyChat')
                );
            }
        },
        () => {}
    );

    messageUnsubs = [unsubAdded, unsubChanged, unsubRemoved];
}

function getMessagePreviewText(msg) {
    if (!msg) return '';
    if (typeof msg.text === 'string' && msg.text.trim().length > 0) {
        return msg.text.trim().slice(0, 120);
    }
    if (isValidImageDataUrl(msg.image)) return '📷 تصویر';
    if (isValidAudioDataUrl(msg.audio)) return '🎤 پیام صوتی';
    return '';
}

function getLatestMessageEntry(excludeMsgId = null) {
    let latestEntry = null;
    let latestTs = -1;
    messagesData.forEach((msg, id) => {
        if (!msg || id === excludeMsgId) return;
        const ts = typeof msg.timestamp === 'number' ? msg.timestamp : 0;
        if (ts >= latestTs) {
            latestTs = ts;
            latestEntry = [id, msg];
        }
    });
    return latestEntry;
}

async function syncRoomLastMessageAfterEdit(roomId, targetUser, newPreviewText) {
    if (!currentUser || !firebaseReady || !roomId) return;
    const cleanPreview = String(newPreviewText || '').slice(0, 120);

    if (isPrivateRoom(roomId) && targetUser && targetUser.uid && targetUser.key) {
        await Promise.allSettled([
            fb.update(fb.ref(db, `contacts/${currentUser.uid}/${targetUser.key}`), {
                lastMessage: cleanPreview
            }),
            fb.update(fb.ref(db, `contacts/${targetUser.uid}/${currentUser.key}`), {
                lastMessage: cleanPreview
            })
        ]);
    } else if (isGroupRoom(roomId)) {
        await fb.update(fb.ref(db, `groups/${roomId}`), {
            lastMessage: cleanPreview
        }).catch(() => {});
    }
}

async function syncRoomLastMessageAfterDelete(roomId, targetUser, deletedMsgId) {
    if (!currentUser || !firebaseReady || !roomId) return;
    const prevEntry = getLatestMessageEntry(deletedMsgId);
    const prevMsg = prevEntry ? prevEntry[1] : null;
    const newPreview = prevMsg ? getMessagePreviewText(prevMsg) : '';
    const newTime = prevMsg && typeof prevMsg.time === 'string' ? prevMsg.time.slice(0, 20) : '';

    if (isPrivateRoom(roomId) && targetUser && targetUser.uid && targetUser.key) {
        const updateObj = {
            lastMessage: newPreview || null,
            lastMessageTime: newTime || null,
            lastSenderUid: prevMsg?.senderUid || null
        };
        await Promise.allSettled([
            fb.update(fb.ref(db, `contacts/${currentUser.uid}/${targetUser.key}`), updateObj),
            fb.update(fb.ref(db, `contacts/${targetUser.uid}/${currentUser.key}`), updateObj)
        ]);
    } else if (isGroupRoom(roomId)) {
        const senderLabel = prevMsg ? getMessageSenderDisplayInfo(prevMsg).label.slice(0, 40) : null;
        await fb.update(fb.ref(db, `groups/${roomId}`), {
            lastMessage: newPreview || null,
            lastMessageTime: newTime || null,
            lastSenderName: senderLabel
        }).catch(() => {});
    }
}

async function handleChatSubmit() {
    if (isSendingMessage) return;

    const text = messageInput.value.trim();
    if (!text || !currentUser || !firebaseReady) return;

    if (isPrivateRoom(activeRoomId) && activeTargetUser && (blockedUsersMap[activeTargetUser.uid] || isBlockedByTarget)) {
        showChatNotice('امکان ارسال پیام در این گفتگو وجود ندارد.');
        return;
    }

    if (text.length > MAX_MESSAGE_LENGTH) {
        showChatNotice(`طول پیام نمی‌تواند بیشتر از ${MAX_MESSAGE_LENGTH} کاراکتر باشد.`);
        return;
    }

    isSendingMessage = true;
    stopMyTypingStatus();
    emojiPicker.classList.add('hidden');

    const editId = editingMessageId;
    const replyData = replyingToMessage ? { ...replyingToMessage } : null;
    const roomAtSend = activeRoomId;
    const targetAtSend = activeTargetUser;

    if (editId) {
        const oldMsg = messagesData.get(editId);
        cancelEditMessage();
        if (!oldMsg || oldMsg.text === text) {
            isSendingMessage = false;
            return;
        }

        const latestEntry = getLatestMessageEntry();
        const isEditingLatest = Boolean(latestEntry && latestEntry[0] === editId);

        try {
            await fb.update(fb.ref(db, `messages/${roomAtSend}/${editId}`), {
                text: text,
                edited: true,
                editedAt: fb.serverTimestamp()
            });
            if (isEditingLatest) {
                await syncRoomLastMessageAfterEdit(roomAtSend, targetAtSend, text);
            }
        } catch (err) {
            console.error(err);
            showChatNotice(
                isPermissionDeniedError(err)
                    ? 'ویرایش پیام مجاز نیست. Rules دیتابیس فایربیس را بررسی کنید.'
                    : 'ویرایش پیام ناموفق بود! اتصال اینترنت را بررسی کنید.'
            );
        } finally {
            isSendingMessage = false;
        }
        return;
    }

    messageInput.value = '';
    cancelReplyMessage();
    hideMentionPopup();

    const timeStr = getCurrentTime();
    const newMsgRef = fb.push(fb.ref(db, `messages/${roomAtSend}`));
    const realMsgId = newMsgRef.key || `pending_${Date.now()}`;
    const optimisticMsg = {
        text: text,
        senderUid: currentUser.uid,
        senderKey: currentUser.key,
        senderName: currentUser.username,
        time: timeStr,
        timestamp: Date.now(),
        _pending: true
    };
    if (replyData) {
        optimisticMsg.replyTo = replyData;
    }

    if (activeRoomId === roomAtSend) {
        clearEmptyChatState();
        const { msgDiv: optEl } = createMessageElement(realMsgId, optimisticMsg, false);
        optEl.classList.add('is-pending');
        messageElements.set(realMsgId, optEl);
        messagesData.set(realMsgId, optimisticMsg);
        chatMessages.appendChild(optEl);
        syncChatDateSeparators();
        scrollToBottom(true);
    }

    try {
        const payload = {
            text: text,
            senderUid: currentUser.uid,
            senderKey: currentUser.key,
            senderName: currentUser.username,
            time: timeStr,
            timestamp: fb.serverTimestamp()
        };
        if (replyData) {
            payload.replyTo = replyData;
        }

        await fb.set(newMsgRef, payload);
        playChatSound('send');

        const sentEl = messageElements.get(realMsgId);
        if (sentEl) {
            optimisticMsg._pending = false;
            sentEl.classList.remove('is-pending');
            const checkEl = sentEl.querySelector('.msg-check');
            applyCheckmarkState(checkEl, optimisticMsg);
        }
        syncRoomCacheFromCurrentState(roomAtSend);

        if (isPrivateRoom(roomAtSend) && targetAtSend) {
            syncPrivateChatContacts(targetAtSend, text, timeStr);
        } else if (isGroupRoom(roomAtSend)) {
            updateGroupLastMessage(roomAtSend, text, timeStr);
        }
    } catch (err) {
        console.error(err);
        const failEl = messageElements.get(realMsgId);
        if (failEl) {
            optimisticMsg._pending = false;
            optimisticMsg._failed = true;
            failEl.classList.remove('is-pending');
            failEl.classList.add('is-failed');
            const checkEl = failEl.querySelector('.msg-check');
            applyCheckmarkState(checkEl, optimisticMsg);
        }
        if (!messageInput.value) {
            messageInput.value = text;
        }
        showChatNotice(
            isPermissionDeniedError(err)
                ? 'ارسال پیام مجاز نیست. Rules دیتابیس فایربیس را بررسی کنید.'
                : 'ارسال پیام ناموفق بود! اتصال اینترنت را بررسی کنید و دوباره تلاش کنید.'
        );
    } finally {
        isSendingMessage = false;
    }
}

if (sendBtnEl) {
    sendBtnEl.setAttribute('tabindex', '-1');
    sendBtnEl.addEventListener('pointerdown', (e) => e.preventDefault());
    sendBtnEl.addEventListener('mousedown', (e) => e.preventDefault());
    sendBtnEl.addEventListener(
        'touchend',
        (e) => {
            e.preventDefault();
            handleChatSubmit();
        },
        { passive: false }
    );
}

chatForm.addEventListener('submit', function (e) {
    e.preventDefault();
    handleChatSubmit();
});

messageInput.addEventListener('input', () => {
    handleMyTypingInput();
    updateMentionPopup();
});
messageInput.addEventListener('blur', stopMyTypingStatus);

function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = () => reject(new Error('FILE_READ_ERROR'));
        reader.readAsDataURL(file);
    });
}

function loadImageElement(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('IMAGE_LOAD_ERROR'));
        img.src = src;
    });
}

function canvasToJpegDataUrl(img, maxSide, quality) {
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toDataURL('image/jpeg', quality);
}

async function compressImageForChat(file) {
    const rawDataUrl = await readFileAsDataUrl(file);
    const img = await loadImageElement(rawDataUrl);

    let compressed = canvasToJpegDataUrl(img, 1024, 0.75);
    if (compressed.length > MAX_IMAGE_DATA_URL_LENGTH) {
        compressed = canvasToJpegDataUrl(img, 800, 0.58);
    }
    if (compressed.length > MAX_IMAGE_DATA_URL_LENGTH) {
        compressed = canvasToJpegDataUrl(img, 640, 0.45);
    }
    if (compressed.length > MAX_IMAGE_DATA_URL_LENGTH) {
        throw new Error('IMAGE_TOO_LARGE');
    }

    return compressed;
}


async function processAndSendImageFile(file) {
    if (!file || !currentUser || !firebaseReady) return;

    if (isPrivateRoom(activeRoomId) && activeTargetUser && (blockedUsersMap[activeTargetUser.uid] || isBlockedByTarget)) {
        showChatNotice('امکان ارسال تصویر در این گفتگو وجود ندارد.');
        return;
    }

    if (editingMessageId) {
        cancelEditMessage();
    }

    if (!file.type.startsWith('image/')) {
        showChatNotice('فقط فایل‌های تصویری مجاز هستند.');
        return;
    }

    if (file.size > MAX_RAW_IMAGE_BYTES) {
        showChatNotice('حجم فایل انتخاب‌شده خیلی زیاد است (حداکثر ۱۵ مگابایت).');
        return;
    }

    showChatNotice('در حال آماده‌سازی تصویر...', true, 0);

    try {
        const compressedDataUrl = await compressImageForChat(file);
        hideChatNotice();
        openImagePreviewModal(compressedDataUrl);
    } catch (err) {
        console.error(err);
        if (err?.message === 'IMAGE_TOO_LARGE') {
            showChatNotice('تصویر حتی پس از فشرده‌سازی هنوز بزرگ است. عکس سبک‌تری انتخاب کنید.');
        } else {
            showChatNotice('خطا در پردازش تصویر.');
        }
    }
}

function openImagePreviewModal(dataUrl) {
    if (!imagePreviewModalEl || !imagePreviewImgEl || !isValidImageDataUrl(dataUrl)) return;
    pendingPreviewImageDataUrl = dataUrl;
    imagePreviewImgEl.src = dataUrl;
    if (imageCaptionInputEl) imageCaptionInputEl.value = '';
    const wasHidden = imagePreviewModalEl.classList.contains('hidden');
    imagePreviewModalEl.classList.remove('hidden');
    if (wasHidden) pushOverlayHistory('image-preview');
    setTimeout(() => imageCaptionInputEl?.focus(), 60);
}

window.closeImagePreviewModal = function (instant = false) {
    pendingPreviewImageDataUrl = null;
    if (!imagePreviewModalEl) return;
    const wasOpen = !imagePreviewModalEl.classList.contains('hidden');
    imagePreviewModalEl.classList.add('hidden');
    if (imagePreviewImgEl) imagePreviewImgEl.src = '';
    if (imageCaptionInputEl) imageCaptionInputEl.value = '';
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.confirmSendPreviewImage = async function (event) {
    if (event) event.preventDefault();
    if (!pendingPreviewImageDataUrl || !currentUser || !firebaseReady) {
        closeImagePreviewModal();
        return;
    }

    const sendBtn = document.getElementById('confirm-send-image-btn');
    const dataUrl = pendingPreviewImageDataUrl;
    const caption = (imageCaptionInputEl?.value || '').trim();
    const roomAtSend = activeRoomId;
    const targetAtSend = activeTargetUser;
    const replyData = replyingToMessage ? { ...replyingToMessage } : null;

    if (sendBtn) sendBtn.disabled = true;

    try {
        const timeStr = getCurrentTime();
        const payload = {
            image: dataUrl,
            senderUid: currentUser.uid,
            senderKey: currentUser.key,
            senderName: currentUser.username,
            time: timeStr,
            timestamp: fb.serverTimestamp()
        };
        if (caption) {
            payload.text = caption.slice(0, MAX_MESSAGE_LENGTH);
        }
        if (replyData) {
            payload.replyTo = replyData;
        }

        await fb.push(fb.ref(db, `messages/${roomAtSend}`), payload);
        const previewText = caption ? `📷 ${caption}` : t('photoLabel');
        if (isPrivateRoom(roomAtSend) && targetAtSend) {
            syncPrivateChatContacts(targetAtSend, previewText, timeStr);
        } else if (isGroupRoom(roomAtSend)) {
            updateGroupLastMessage(roomAtSend, previewText, timeStr);
        }
        cancelReplyMessage();
        closeImagePreviewModal();
        playChatSound('send');
    } catch (err) {
        console.error(err);
        showChatNotice(
            isPermissionDeniedError(err)
                ? 'ارسال تصویر مجاز نیست. Rules دیتابیس فایربیس را بررسی کنید.'
                : 'خطا در ارسال تصویر! اتصال اینترنت را بررسی کنید.'
        );
    } finally {
        if (sendBtn) sendBtn.disabled = false;
    }
};

window.sendImage = async function (event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    await processAndSendImageFile(file);
};

messageInput.addEventListener('paste', (event) => {
    const items = event.clipboardData?.items;
    if (!items) return;

    for (const item of items) {
        if (item.type && item.type.startsWith('image/')) {
            const file = item.getAsFile();
            if (file) {
                event.preventDefault();
                processAndSendImageFile(file);
                break;
            }
        }
    }
});

document.getElementById('profile-displayname-input')?.addEventListener('input', () => {
    updateProfilePreviewUI();
});

document.getElementById('edit-group-name-input')?.addEventListener('input', () => {
    updateEditGroupPreviewUI();
});

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        markCurrentRoomAsRead();
    } else {
        stopMyTypingStatus();
    }
});

const emojiToggleBtn = document.querySelector('button[onclick="toggleEmojiPicker()"]');
if (emojiToggleBtn) {
    emojiToggleBtn.setAttribute('tabindex', '-1');
    emojiToggleBtn.addEventListener('pointerdown', (e) => e.preventDefault());
    emojiToggleBtn.addEventListener('mousedown', (e) => e.preventDefault());
}

if (emojiPicker) {
    emojiPicker.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
    });
    emojiPicker.addEventListener('mousedown', (e) => {
        e.preventDefault();
        e.stopPropagation();
    });
    emojiPicker.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

window.toggleEmojiPicker = function () {
    emojiPicker.classList.toggle('hidden');
};

window.insertEmoji = function (emoji) {
    const start = typeof messageInput.selectionStart === 'number' ? messageInput.selectionStart : messageInput.value.length;
    const end = typeof messageInput.selectionEnd === 'number' ? messageInput.selectionEnd : messageInput.value.length;
    messageInput.value = messageInput.value.slice(0, start) + emoji + messageInput.value.slice(end);
    const nextPos = start + emoji.length;

    if (window.innerWidth > 768) {
        messageInput.focus();
        try {
            messageInput.setSelectionRange(nextPos, nextPos);
        } catch (_) {}
    } else if (document.activeElement === messageInput) {
        try {
            messageInput.setSelectionRange(nextPos, nextPos);
        } catch (_) {}
    }
    handleMyTypingInput();
};

window.openNewChatModal = function () {
    const newChatEl = document.getElementById('new-chat-modal');
    const wasHidden = Boolean(newChatEl && newChatEl.classList.contains('hidden'));
    openAnimatedModal(newChatEl);
    document.getElementById('modal-error').classList.add('hidden');
    if (wasHidden) pushOverlayHistory('new-chat');
    if (window.innerWidth > 768) setTimeout(() => document.getElementById('new-contact-input')?.focus(), 40);
};

window.closeNewChatModal = function (instant = false) {
    const newChatEl = document.getElementById('new-chat-modal');
    const wasOpen = Boolean(newChatEl && !newChatEl.classList.contains('hidden') && !newChatEl.classList.contains('is-closing'));
    closeAnimatedModal(newChatEl, instant, () => {
        const inputEl = document.getElementById('new-contact-input');
        if (inputEl) inputEl.value = '';
    });
    restoreSettingsFocusIfOpen();
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.findAndStartChat = async function () {
    if (!currentUser || !firebaseReady) return;
    const raw = normalizeUsername(document.getElementById('new-contact-input').value);
    const targetKey = raw.toLowerCase();
    const modalError = document.getElementById('modal-error');

    if (!targetKey) return;
    if (!USERNAME_REGEX.test(raw)) {
        modalError.textContent = 'نام کاربری نامعتبر است (۳ تا ۲۰ کاراکتر انگلیسی، عدد یا _).';
        modalError.classList.remove('hidden');
        return;
    }

    if (targetKey === currentUser.key) {
        modalError.textContent = 'برای پیام به خودتان از بخش «پیام‌های ذخیره‌شده» استفاده کنید.';
        modalError.classList.remove('hidden');
        return;
    }

    modalError.classList.add('hidden');

    try {
        const targetUser = await lookupUserByKey(targetKey);
        if (targetUser && targetUser.uid) {
            await saveContactForMe(targetUser);
            closeNewChatModal(true);
            closeSettingsModal(true);
            overlayHistoryDepth = 0;
            const roomId = getPrivateRoomId(currentUser.uid, targetUser.uid);
            selectRoom(roomId, targetUser, true);
        } else {
            modalError.textContent = `کاربری با نام @${raw} هنوز ثبت‌نام نکرده است.`;
            modalError.classList.remove('hidden');
        }
    } catch (err) {
        console.error(err);
        modalError.textContent = isPermissionDeniedError(err)
            ? 'دسترسی جستجو مسدود است. Rules جدید فایربیس را بررسی کنید.'
            : 'خطا در جستجوی کاربر! اتصال اینترنت را بررسی کنید.';
        modalError.classList.remove('hidden');
    }
};

document.addEventListener('click', (event) => {
    if (openMessageMenuMsgId && !event.target.closest('.msg-context-menu') && !event.target.closest('.msg-menu-btn')) {
        closeOpenMessageMenu();
    }
    if (emojiPicker.classList.contains('hidden')) return;
    const clickedInsidePicker = emojiPicker.contains(event.target);
    const clickedToggleBtn = event.target.closest('button[onclick="toggleEmojiPicker()"]');
    if (!clickedInsidePicker && !clickedToggleBtn) {
        emojiPicker.classList.add('hidden');
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (mediaRecorder && mediaRecorder.state === 'recording') {
        cancelVoiceRecording();
        return;
    }
    if (mentionPopupEl && !mentionPopupEl.classList.contains('hidden')) {
        hideMentionPopup();
        return;
    }
    if (openMessageMenuMsgId) {
        closeOpenMessageMenu();
        return;
    }
    if (lightboxEl && !lightboxEl.classList.contains('hidden')) {
        closeImageLightbox();
        return;
    }
    if (chatSearchBarEl && !chatSearchBarEl.classList.contains('hidden')) {
        closeChatSearch();
        return;
    }
    if (imagePreviewModalEl && !imagePreviewModalEl.classList.contains('hidden')) {
        closeImagePreviewModal();
        return;
    }
    if (multiSelectActive) {
        exitMultiSelectMode();
        return;
    }
    if (forwardModalEl && !forwardModalEl.classList.contains('hidden')) {
        closeForwardModal();
        return;
    }
    if (editGroupModalEl && !editGroupModalEl.classList.contains('hidden')) {
        closeEditGroupModal();
        return;
    }
    if (groupModalEl && !groupModalEl.classList.contains('hidden')) {
        closeGroupModal();
        return;
    }
    if (groupInfoModalEl && !groupInfoModalEl.classList.contains('hidden')) {
        closeGroupInfoModal();
        return;
    }
    if (passcodeModalEl && !passcodeModalEl.classList.contains('hidden')) {
        closePasscodeModal();
        return;
    }
    if (profileModalEl && !profileModalEl.classList.contains('hidden')) {
        closeProfileModal();
        return;
    }
    const modal = document.getElementById('new-chat-modal');
    if (modal && !modal.classList.contains('hidden')) {
        closeNewChatModal();
        return;
    }
    if (settingsModalEl && !settingsModalEl.classList.contains('hidden')) {
        closeSettingsModal();
        return;
    }
    if (viewProfileModalEl && !viewProfileModalEl.classList.contains('hidden')) {
        closeViewProfileModal();
        return;
    }
    if (deleteModalEl && !deleteModalEl.classList.contains('hidden')) {
        closeDeleteModal();
        return;
    }
    if (!emojiPicker.classList.contains('hidden')) {
        emojiPicker.classList.add('hidden');
        return;
    }
    if (editingMessageId) {
        cancelEditMessage();
    }
    if (replyingToMessage) {
        cancelReplyMessage();
    }
});

// ==================== اسکرول‌بار اختصاصی کپسولی و نرم (سازگار با فایرفاکس و کروم) ====================
function initCustomScrollbar(scrollEl, hostEl, extraClass) {
    if (!scrollEl || !hostEl) return null;

    const track = document.createElement('div');
    track.className = `nova-scrollbar-track ${extraClass || ''} is-hidden`;
    track.setAttribute('aria-hidden', 'true');

    const thumb = document.createElement('div');
    thumb.className = 'nova-scrollbar-thumb';
    track.appendChild(thumb);
    hostEl.appendChild(track);

    let rafId = null;
    let hideTimer = null;
    let isHovered = false;
    let isDragging = false;
    let dragStartY = 0;
    let dragStartScrollTop = 0;
    let pendingReveal = false;
    let lastThumbHeight = 0;
    let isTrackHidden = true;

    function updateThumb() {
        rafId = null;
        const shouldReveal = pendingReveal;
        pendingReveal = false;
        if (window.innerWidth <= 768) return;

        const scrollHeight = scrollEl.scrollHeight;
        const clientHeight = scrollEl.clientHeight;
        const maxScroll = scrollHeight - clientHeight;

        if (maxScroll <= 2 || clientHeight <= 0) {
            if (!isTrackHidden) {
                isTrackHidden = true;
                track.classList.add('is-hidden');
                track.classList.remove('is-visible');
            }
            return;
        }

        if (isTrackHidden) {
            isTrackHidden = false;
            track.classList.remove('is-hidden');
        }

        const trackHeight = track.clientHeight;
        if (trackHeight <= 0) return;

        const thumbHeight = Math.min(
            trackHeight,
            Math.max(36, Math.round((clientHeight / scrollHeight) * trackHeight))
        );
        const maxThumbTop = Math.max(0, trackHeight - thumbHeight);
        const ratio = Math.min(1, Math.max(0, scrollEl.scrollTop / maxScroll));
        const thumbTop = ratio * maxThumbTop;

        if (thumbHeight !== lastThumbHeight) {
            lastThumbHeight = thumbHeight;
            thumb.style.height = `${thumbHeight}px`;
        }
        thumb.style.transform = `translate3d(-50%, ${thumbTop}px, 0)`;

        if (shouldReveal) {
            track.classList.add('is-visible');
            if (hideTimer) clearTimeout(hideTimer);
            if (!isHovered && !isDragging) {
                hideTimer = setTimeout(() => {
                    if (!isHovered && !isDragging) {
                        track.classList.remove('is-visible');
                    }
                }, 1100);
            }
        }
    }

    function scheduleUpdate() {
        if (window.innerWidth <= 768 || rafId !== null) return;
        rafId = requestAnimationFrame(updateThumb);
    }

    function revealTemporarily() {
        if (window.innerWidth <= 768) return;
        pendingReveal = true;
        scheduleUpdate();
    }

    scrollEl.addEventListener('scroll', revealTemporarily, { passive: true });

    hostEl.addEventListener('mouseenter', () => {
        isHovered = true;
        scheduleUpdate();
        if (scrollEl.scrollHeight > scrollEl.clientHeight + 2) {
            track.classList.add('is-visible');
        }
        if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
        }
    });

    hostEl.addEventListener('mouseleave', () => {
        isHovered = false;
        if (!isDragging) {
            if (hideTimer) clearTimeout(hideTimer);
            hideTimer = setTimeout(() => {
                if (!isHovered && !isDragging) {
                    track.classList.remove('is-visible');
                }
            }, 450);
        }
    });

    thumb.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        isDragging = true;
        dragStartY = e.clientY;
        dragStartScrollTop = scrollEl.scrollTop;
        track.classList.add('is-dragging', 'is-visible');
        thumb.setPointerCapture?.(e.pointerId);
    });

    thumb.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight;
        const maxThumbTop = Math.max(1, track.clientHeight - thumb.offsetHeight);
        const deltaY = e.clientY - dragStartY;
        scrollEl.scrollTop = dragStartScrollTop + (deltaY / maxThumbTop) * maxScroll;
    });

    function endDrag(e) {
        if (!isDragging) return;
        isDragging = false;
        track.classList.remove('is-dragging');
        if (e?.pointerId !== undefined) {
            thumb.releasePointerCapture?.(e.pointerId);
        }
        if (!isHovered) {
            revealTemporarily();
        }
    }

    thumb.addEventListener('pointerup', endDrag);
    thumb.addEventListener('pointercancel', endDrag);

    track.addEventListener('pointerdown', (e) => {
        if (e.target === thumb) return;
        const rect = track.getBoundingClientRect();
        const clickY = e.clientY - rect.top;
        const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight;
        if (maxScroll <= 0 || rect.height <= 0) return;
        const targetRatio = Math.min(1, Math.max(0, (clickY - thumb.offsetHeight / 2) / Math.max(1, rect.height - thumb.offsetHeight)));
        scrollEl.scrollTo({ top: targetRatio * maxScroll, behavior: 'smooth' });
    });

    if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(scheduleUpdate);
        ro.observe(scrollEl);
        ro.observe(hostEl);
    }

    if (typeof MutationObserver !== 'undefined') {
        const mo = new MutationObserver(scheduleUpdate);
        mo.observe(scrollEl, { childList: true, subtree: false });
    }

    window.addEventListener('resize', scheduleUpdate, { passive: true });
    scheduleUpdate();

    return { update: scheduleUpdate };
}

initCustomScrollbar(chatMessages, chatMain, 'for-chat');
initCustomScrollbar(chatListEl, document.getElementById('sidebar'), 'for-sidebar');

// ==================== ژست‌های لمسی سبک تلگرام iOS (خروج از چت + سوایپ ریپلای دقیق + کشیدن شیت‌ها) ====================
let isMessageReplySwiping = false;

function initMobileSwipeBack() {
    const sidebarEl = document.getElementById('sidebar');
    if (!chatScreen || !chatMain || !sidebarEl) return;

    let tracking = false;
    let decided = false;
    let isHorizontalSwipe = false;
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let currentDx = 0;

    function hasOpenModalOrOverlay() {
        return Boolean(
            openMessageMenuMsgId ||
            (lightboxEl && !lightboxEl.classList.contains('hidden')) ||
            (forwardModalEl && !forwardModalEl.classList.contains('hidden')) ||
            (editGroupModalEl && !editGroupModalEl.classList.contains('hidden')) ||
            (groupModalEl && !groupModalEl.classList.contains('hidden')) ||
            (groupInfoModalEl && !groupInfoModalEl.classList.contains('hidden')) ||
            (settingsModalEl && !settingsModalEl.classList.contains('hidden')) ||
            (profileModalEl && !profileModalEl.classList.contains('hidden')) ||
            (viewProfileModalEl && !viewProfileModalEl.classList.contains('hidden')) ||
            (deleteModalEl && !deleteModalEl.classList.contains('hidden')) ||
            (emojiPicker && !emojiPicker.classList.contains('hidden'))
        );
    }

    chatMain.addEventListener('touchstart', (e) => {
        if (window.innerWidth > 768) return;
        if (!chatScreen.classList.contains('mobile-chat-open')) return;
        if (e.touches.length !== 1 || hasOpenModalOrOverlay()) return;
        if (e.target.closest('.tg-voice-waveform, input, textarea, .chat-search-bar')) return;

        const touch = e.touches[0];
        const ltr = isEnglish();
        if (ltr ? touch.clientX > window.innerWidth * 0.48 : touch.clientX < window.innerWidth * 0.52) return;

        tracking = true;
        decided = false;
        isHorizontalSwipe = false;
        startX = touch.clientX;
        startY = touch.clientY;
        startTime = Date.now();
        currentDx = 0;
    }, { passive: true });

    chatMain.addEventListener('touchmove', (e) => {
        if (!tracking || e.touches.length !== 1) return;
        if (isMessageReplySwiping) {
            tracking = false;
            return;
        }
        const touch = e.touches[0];
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;

        if (!decided) {
            if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
            decided = true;
            const ltr = isEnglish();
            const validDir = ltr ? dx > 6 : dx < -6;
            if (validDir && Math.abs(dx) > Math.abs(dy) * 1.15) {
                isHorizontalSwipe = true;
                chatScreen.classList.add('mobile-swiping');
                if (document.activeElement === messageInput) {
                    messageInput.blur();
                }
            } else {
                tracking = false;
                return;
            }
        }

        if (!isHorizontalSwipe) return;
        if (e.cancelable) e.preventDefault();

        const ltr = isEnglish();
        const width = Math.max(1, window.innerWidth);
        currentDx = ltr ? Math.min(width, Math.max(0, dx)) : Math.max(-width, Math.min(0, dx));
        const progress = Math.abs(currentDx) / width;
        const sideScale = 0.965 + progress * 0.035;

        chatMain.style.transform = `translate3d(${currentDx}px, 0, 0)`;
        sidebarEl.style.transform = `translate3d(${(ltr ? -1 : 1) * (1 - progress) * 24}%, 0, 0) scale(${sideScale.toFixed(4)})`;
    }, { passive: false });

    function finishSwipe() {
        if (!tracking) return;
        tracking = false;

        if (!isHorizontalSwipe) {
            resetMobileSwipeInlineStyles();
            return;
        }

        const width = Math.max(1, window.innerWidth);
        const progress = Math.abs(currentDx) / width;
        const elapsed = Math.max(1, Date.now() - startTime);
        const velocity = Math.abs(currentDx) / elapsed;

        markMobileTransitionActive();
        resetMobileSwipeInlineStyles();

        if (progress > 0.28 || (progress > 0.12 && velocity > 0.42)) {
            backToChatList();
        }
    }

    chatMain.addEventListener('touchend', finishSwipe, { passive: true });
    chatMain.addEventListener('touchcancel', finishSwipe, { passive: true });
    window.addEventListener('blur', () => {
        if (tracking) finishSwipe();
    });
}

initMobileSwipeBack();

// ==================== دکمه برگشت به پایین و سوایپ سریع و دقیق ریپلای (سبک تلگرام iOS) ====================
if (chatMessages) {
    chatMessages.addEventListener('scroll', handleChatMessagesScroll, { passive: true });
}

function createSwipeReplyIndicator() {
    const el = document.createElement('span');
    el.className = 'swipe-reply-indicator';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"></polyline><path d="M20 18v-2a4 4 0 0 0-4-4H4"></path></svg>';
    return el;
}

function initMobileSwipeToReply() {
    if (!chatMessages) return;

    let activeMsgEl = null;
    let activeMsgId = null;
    let indicatorEl = null;
    let startX = 0;
    let startY = 0;
    let decided = false;
    let isReplySwipe = false;
    let currentDx = 0;
    let crossedThreshold = false;

    const TRIGGER_PX = 38;
    const MAX_DRAG_PX = 66;

    function removeIndicator(el) {
        if (!el) return;
        el.remove();
    }

    chatMessages.addEventListener('touchstart', (e) => {
        if (window.innerWidth > 768 || e.touches.length !== 1 || multiSelectActive) return;
        const msgEl = e.target.closest('.message[data-msg-id]');
        if (!msgEl || e.target.closest('.tg-voice-waveform, .msg-context-menu, button, a')) return;

        const touch = e.touches[0];
        activeMsgEl = msgEl;
        activeMsgId = msgEl.dataset.msgId;
        indicatorEl = null;
        startX = touch.clientX;
        startY = touch.clientY;
        decided = false;
        isReplySwipe = false;
        isMessageReplySwiping = false;
        currentDx = 0;
        crossedThreshold = false;
    }, { passive: true });

    chatMessages.addEventListener('touchmove', (e) => {
        if (!activeMsgEl || e.touches.length !== 1) return;
        const touch = e.touches[0];
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;

        if (!decided) {
            if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
            const ltr = isEnglish();
            const validReplyDir = ltr ? dx < -4 : dx > 4;
            if (validReplyDir && Math.abs(dx) >= Math.abs(dy) * 0.8) {
                decided = true;
                isReplySwipe = true;
                isMessageReplySwiping = true;
                activeMsgEl.classList.add('reply-swiping');
                indicatorEl = createSwipeReplyIndicator();
                activeMsgEl.appendChild(indicatorEl);
            } else if (Math.abs(dy) > 12) {
                decided = true;
                activeMsgEl = null;
                activeMsgId = null;
                return;
            } else {
                return;
            }
        }

        if (!isReplySwipe) return;
        if (e.cancelable) e.preventDefault();

        const ltr = isEnglish();
        const raw = ltr ? Math.min(0, dx) : Math.max(0, dx);
        const absRaw = Math.abs(raw);
        // کشسانی نرم (Rubber-band) مشابه iOS تلگرام
        const damped = absRaw <= 44
            ? absRaw * 0.78
            : 44 * 0.78 + (absRaw - 44) * 0.28;
        const clamped = Math.min(MAX_DRAG_PX, damped);
        currentDx = ltr ? -clamped : clamped;

        activeMsgEl.style.transform = `translate3d(${currentDx}px, 0, 0)`;

        const progress = Math.min(1, clamped / TRIGGER_PX);
        if (indicatorEl) {
            const scale = 0.45 + progress * 0.6;
            indicatorEl.style.opacity = String(Math.min(1, progress * 1.15));
            indicatorEl.style.transform = `translate3d(0, -50%, 0) scale(${scale.toFixed(3)})`;
            indicatorEl.classList.toggle('ready', clamped >= TRIGGER_PX);
        }

        if (clamped >= TRIGGER_PX && !crossedThreshold) {
            crossedThreshold = true;
            triggerHaptic(14);
        } else if (clamped < TRIGGER_PX - 6 && crossedThreshold) {
            crossedThreshold = false;
        }
    }, { passive: false });

    function endReplySwipe() {
        if (!activeMsgEl) {
            isMessageReplySwiping = false;
            return;
        }
        const el = activeMsgEl;
        const id = activeMsgId;
        const ind = indicatorEl;
        const triggered = isReplySwipe && Math.abs(currentDx) >= TRIGGER_PX;

        activeMsgEl = null;
        activeMsgId = null;
        indicatorEl = null;
        isReplySwipe = false;
        isMessageReplySwiping = false;
        currentDx = 0;
        crossedThreshold = false;

        el.classList.remove('reply-swiping');
        el.style.transition = 'transform 0.32s cubic-bezier(0.32, 0.72, 0, 1)';
        el.style.transform = '';
        if (ind) {
            ind.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
            ind.style.opacity = '0';
            ind.style.transform = 'translate3d(0, -50%, 0) scale(0.4)';
        }
        setTimeout(() => {
            el.style.transition = '';
            removeIndicator(ind);
        }, 320);

        if (triggered && id) {
            startReplyMessage(id);
        }
    }

    chatMessages.addEventListener('touchend', endReplySwipe, { passive: true });
    chatMessages.addEventListener('touchcancel', endReplySwipe, { passive: true });
}

initMobileSwipeToReply();

// ==================== کشیدن فوری و ۱:۱ پنجره‌ها (شیت iOS) همراه انگشت بدون هیچ دیلی ====================
function initMobileSheetDragToDismiss() {
    const sheetConfigs = [
        { overlay: settingsModalEl, close: (instant) => closeSettingsModal(instant) },
        { overlay: forwardModalEl, close: (instant) => closeForwardModal(instant) },
        { overlay: groupModalEl, close: (instant) => closeGroupModal(instant) },
        { overlay: groupInfoModalEl, close: (instant) => closeGroupInfoModal(instant) },
        { overlay: viewProfileModalEl, close: (instant) => closeViewProfileModal(instant) },
        { overlay: profileModalEl, close: (instant) => closeProfileModal(instant) },
        { overlay: editGroupModalEl, close: (instant) => closeEditGroupModal(instant) },
        { overlay: passcodeModalEl, close: (instant) => closePasscodeModal(instant) },
        { overlay: document.getElementById('new-chat-modal'), close: (instant) => closeNewChatModal(instant) }
    ];

    sheetConfigs.forEach(({ overlay, close }) => {
        if (!overlay) return;
        const box = overlay.querySelector('.modal-box');
        if (!box) return;

        let tracking = false;
        let dragging = false;
        let decided = false;
        let startY = 0;
        let startX = 0;
        let currentDy = 0;
        let lastY = 0;
        let lastTime = 0;
        let velocityY = 0;
        let settleTimer = null;

        function clearSheetDragStyles() {
            if (settleTimer) {
                clearTimeout(settleTimer);
                settleTimer = null;
            }
            box.classList.remove('sheet-dragging', 'sheet-settling');
            overlay.classList.remove('sheet-overlay-dragging', 'sheet-overlay-settling');
            box.style.transform = '';
            overlay.style.opacity = '';
        }

        function finishInstantClose() {
            const hadHistory = !isHandlingPopstate && overlayHistoryDepth > 0;
            clearSheetDragStyles();
            close(true);
            if (hadHistory) {
                ignoreNextPopstateCount += 1;
                try {
                    history.back();
                } catch (_) {
                    ignoreNextPopstateCount = Math.max(0, ignoreNextPopstateCount - 1);
                }
            }
        }

        box.addEventListener('touchstart', (e) => {
            if (window.innerWidth > 768 || e.touches.length !== 1) return;
            if (overlay.classList.contains('hidden') || overlay.classList.contains('is-closing')) return;
            if (e.target.closest('input, textarea, select, button.tg-switch')) return;

            const scrollable = e.target.closest('.tg-settings-scroll, .forward-list, .group-members-list, .shared-media-body');
            if (scrollable && scrollable.scrollTop > 2) return;
            if (box.scrollTop > 2) return;

            if (settleTimer) {
                clearTimeout(settleTimer);
                settleTimer = null;
            }

            tracking = true;
            dragging = false;
            decided = false;
            startY = e.touches[0].clientY;
            startX = e.touches[0].clientX;
            lastY = startY;
            lastTime = Date.now();
            currentDy = 0;
            velocityY = 0;
        }, { passive: true });

        box.addEventListener('touchmove', (e) => {
            if (!tracking || window.innerWidth > 768 || e.touches.length !== 1) return;
            const y = e.touches[0].clientY;
            const x = e.touches[0].clientX;
            const dy = y - startY;
            const dx = x - startX;

            if (!decided) {
                if (Math.abs(dy) < 4 && Math.abs(dx) < 4) return;
                decided = true;
                if (dy > 3 && dy >= Math.abs(dx)) {
                    dragging = true;
                    document.body.classList.add('nova-animating');
                    overlay.classList.remove('sheet-overlay-settling');
                    overlay.classList.add('sheet-overlay-dragging');
                    box.classList.remove('sheet-settling');
                    box.classList.add('sheet-dragging');
                } else {
                    tracking = false;
                    return;
                }
            }

            if (!dragging) return;
            if (e.cancelable) e.preventDefault();

            const now = Date.now();
            const dt = Math.max(1, now - lastTime);
            velocityY = (y - lastY) / dt;
            lastY = y;
            lastTime = now;

            currentDy = Math.max(0, dy);
            const sheetH = Math.max(240, box.offsetHeight || window.innerHeight * 0.7);
            const fade = Math.max(0.12, 1 - (currentDy / sheetH) * 0.85);

            box.style.transform = `translate3d(0, ${currentDy}px, 0)`;
            overlay.style.opacity = fade.toFixed(3);
        }, { passive: false });

        function endSheetDrag() {
            if (!tracking) return;
            tracking = false;

            if (!dragging) {
                return;
            }
            dragging = false;

            const sheetH = Math.max(240, box.offsetHeight || window.innerHeight * 0.7);
            const shouldClose = currentDy > Math.min(90, sheetH * 0.2) || (velocityY > 0.32 && currentDy > 22);

            if (shouldClose) {
                if (currentDy >= sheetH * 0.8) {
                    finishInstantClose();
                    document.body.classList.remove('nova-animating');
                    return;
                }
                overlay.classList.remove('sheet-overlay-dragging');
                overlay.classList.add('sheet-overlay-settling');
                box.classList.remove('sheet-dragging');
                box.classList.add('sheet-settling');
                box.style.transform = `translate3d(0, ${Math.ceil(sheetH + 24)}px, 0)`;
                overlay.style.opacity = '0';

                settleTimer = setTimeout(() => {
                    finishInstantClose();
                    document.body.classList.remove('nova-animating');
                }, 315);
            } else {
                overlay.classList.remove('sheet-overlay-dragging');
                overlay.classList.add('sheet-overlay-settling');
                box.classList.remove('sheet-dragging');
                box.classList.add('sheet-settling');
                box.style.transform = 'translate3d(0, 0, 0)';
                overlay.style.opacity = '1';

                settleTimer = setTimeout(() => {
                    clearSheetDragStyles();
                    document.body.classList.remove('nova-animating');
                }, 325);
            }
            currentDy = 0;
        }

        box.addEventListener('touchend', endSheetDrag, { passive: true });
        box.addEventListener('touchcancel', endSheetDrag, { passive: true });
    });
}

initMobileSheetDragToDismiss();

// ==================== زوم و جابه‌جایی نرم ۶۰ فریم در بزرگ‌نمایی تصاویر (Lightbox) ====================
function initLightboxZoom() {
    if (!lightboxEl || !lightboxImgEl) return;

    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let isPanning = false;
    let panStartX = 0;
    let panStartY = 0;
    let originX = 0;
    let originY = 0;
    let lastTapTime = 0;

    function getTouchDist(t1, t2) {
        return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
    }

    lightboxImgEl.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
            isPanning = false;
            pinchStartDist = getTouchDist(e.touches[0], e.touches[1]);
            pinchStartScale = lbScale;
            applyLightboxTransform(true);
        } else if (e.touches.length === 1) {
            const now = Date.now();
            if (now - lastTapTime < 280) {
                lastTapTime = 0;
                if (lbScale > 1.1) {
                    resetLightboxZoom();
                } else {
                    lbScale = 2.5;
                    lbX = 0;
                    lbY = 0;
                    applyLightboxTransform(false);
                }
                return;
            }
            lastTapTime = now;

            if (lbScale > 1) {
                isPanning = true;
                panStartX = e.touches[0].clientX;
                panStartY = e.touches[0].clientY;
                originX = lbX;
                originY = lbY;
                applyLightboxTransform(true);
            }
        }
    }, { passive: true });

    lightboxImgEl.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2 && pinchStartDist > 0) {
            if (e.cancelable) e.preventDefault();
            const dist = getTouchDist(e.touches[0], e.touches[1]);
            lbScale = Math.max(1, Math.min(4.5, pinchStartScale * (dist / pinchStartDist)));
            applyLightboxTransform(true);
        } else if (e.touches.length === 1 && isPanning && lbScale > 1) {
            if (e.cancelable) e.preventDefault();
            lbX = originX + (e.touches[0].clientX - panStartX);
            lbY = originY + (e.touches[0].clientY - panStartY);
            applyLightboxTransform(true);
        }
    }, { passive: false });

    function endTouch() {
        pinchStartDist = 0;
        isPanning = false;
        applyLightboxTransform(false);
    }

    lightboxImgEl.addEventListener('touchend', endTouch, { passive: true });
    lightboxImgEl.addEventListener('touchcancel', endTouch, { passive: true });

    // زوم و جابه‌جایی با ماوس در دسکتاپ (اسکرول چرخ ماوس + دابل‌کلیک + درگ)
    lightboxEl.addEventListener('wheel', (e) => {
        if (lightboxEl.classList.contains('hidden')) return;
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.16 : 0.86;
        lbScale = Math.max(1, Math.min(4.5, lbScale * factor));
        applyLightboxTransform(false);
    }, { passive: false });

    lightboxImgEl.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        if (lbScale > 1.1) {
            resetLightboxZoom();
        } else {
            lbScale = 2.5;
            lbX = 0;
            lbY = 0;
            applyLightboxTransform(false);
        }
    });

    lightboxImgEl.addEventListener('mousedown', (e) => {
        if (lbScale <= 1 || e.button !== 0) return;
        e.preventDefault();
        isPanning = true;
        panStartX = e.clientX;
        panStartY = e.clientY;
        originX = lbX;
        originY = lbY;
        applyLightboxTransform(true);
    });

    window.addEventListener('mousemove', (e) => {
        if (!isPanning) return;
        lbX = originX + (e.clientX - panStartX);
        lbY = originY + (e.clientY - panStartY);
        applyLightboxTransform(true);
    });

    window.addEventListener('mouseup', () => {
        if (!isPanning) return;
        isPanning = false;
        applyLightboxTransform(false);
    });
}

initLightboxZoom();

// ==================== بخش تنظیمات سبک تلگرام (پروفایل، ظاهر، اعلان و بلاک‌شده‌ها) ====================
const APP_THEMES = [
    'tg-night', 'tg-arctic', 'tg-emerald', 'tg-amethyst',
    'tg-rose', 'tg-amber', 'tg-oled', 'tg-day'
];
const LEGACY_THEME_MAP = {
    nova: 'tg-night',
    oled: 'tg-oled',
    forest: 'tg-emerald',
    crimson: 'tg-rose',
    daylight: 'tg-day',
    'aurora-live': 'tg-emerald',
    'nebula-live': 'tg-amethyst',
    'ocean-live': 'tg-arctic',
    'sunset-live': 'tg-rose',
    'cyber-live': 'tg-arctic'
};
const APP_THEME_META_COLORS = {
    'tg-night': '#0e1621',
    'tg-arctic': '#061320',
    'tg-emerald': '#051410',
    'tg-amethyst': '#0b0717',
    'tg-rose': '#13070f',
    'tg-amber': '#110d06',
    'tg-oled': '#000000',
    'tg-day': '#f8fafc'
};
const BUBBLE_THEMES = ['ocean', 'violet', 'emerald', 'sunset'];
const FONT_SIZES = ['small', 'normal', 'large'];

function normalizeAppThemeKey(raw) {
    if (APP_THEMES.includes(raw)) return raw;
    if (raw && LEGACY_THEME_MAP[raw]) return LEGACY_THEME_MAP[raw];
    return 'tg-night';
}

function applySavedAppearanceSettings() {
    let savedAppTheme = 'tg-night';
    let savedTheme = 'ocean';
    let savedFont = 'normal';
    try {
        savedAppTheme = normalizeAppThemeKey(localStorage.getItem('novaAppTheme'));
        const t = localStorage.getItem('novaBubbleTheme');
        if (BUBBLE_THEMES.includes(t)) savedTheme = t;
        const f = localStorage.getItem('novaFontSize');
        if (FONT_SIZES.includes(f)) savedFont = f;
    } catch (_) {}

    const allThemeClasses = [
        ...APP_THEMES, 'nova', 'oled', 'forest', 'crimson', 'daylight',
        'aurora-live', 'nebula-live', 'ocean-live', 'sunset-live', 'cyber-live'
    ];
    allThemeClasses.forEach((a) => document.body.classList.remove(`app-theme-${a}`));
    document.body.classList.add(`app-theme-${savedAppTheme}`);
    if (savedAppTheme === 'tg-day') {
        document.body.classList.add('app-theme-daylight');
    }
    document.documentElement.style.colorScheme = savedAppTheme === 'tg-day' ? 'light' : 'dark';

    const metaThemeEl = document.querySelector('meta[name="theme-color"]');
    if (metaThemeEl && APP_THEME_META_COLORS[savedAppTheme]) {
        metaThemeEl.setAttribute('content', APP_THEME_META_COLORS[savedAppTheme]);
    }

    BUBBLE_THEMES.forEach((t) => document.body.classList.remove(`theme-${t}`));
    if (savedTheme !== 'ocean') document.body.classList.add(`theme-${savedTheme}`);

    FONT_SIZES.forEach((f) => document.body.classList.remove(`font-${f}`));
    if (savedFont !== 'normal') document.body.classList.add(`font-${savedFont}`);

    document.querySelectorAll('#settings-app-themes .tg-app-theme-card').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.appTheme === savedAppTheme);
    });
    document.querySelectorAll('#settings-bubble-themes .tg-theme-dot').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.theme === savedTheme);
    });
    document.querySelectorAll('#settings-font-sizes .tg-font-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.size === savedFont);
    });
}

window.setAppTheme = function (theme) {
    const safeAppTheme = normalizeAppThemeKey(theme);
    try {
        localStorage.setItem('novaAppTheme', safeAppTheme);
    } catch (_) {}
    applySavedAppearanceSettings();
};

window.setBubbleTheme = function (theme) {
    const safeTheme = BUBBLE_THEMES.includes(theme) ? theme : 'ocean';
    try {
        localStorage.setItem('novaBubbleTheme', safeTheme);
    } catch (_) {}
    applySavedAppearanceSettings();
};

window.setMessageFontSize = function (size) {
    const safeSize = FONT_SIZES.includes(size) ? size : 'normal';
    try {
        localStorage.setItem('novaFontSize', safeSize);
    } catch (_) {}
    applySavedAppearanceSettings();
};

function updateSettingsPushStatus() {
    const statusEl = document.getElementById('settings-push-status');
    if (!statusEl) return;
    if (!('Notification' in window)) {
        statusEl.textContent = t('pushUnsupported');
        return;
    }
    const perm = Notification.permission;
    if (perm === 'granted') {
        statusEl.textContent = t('pushActive');
    } else if (perm === 'denied') {
        statusEl.textContent = t('pushDenied');
    } else {
        statusEl.textContent = t('pushPrompt');
    }
}

window.handleSettingsPushClick = async function () {
    if (!('Notification' in window)) {
        showChatNotice('مرورگر شما از نوتیفیکیشن پشتیبانی نمی‌کند.');
        return;
    }
    if (Notification.permission === 'denied') {
        showChatNotice('اعلان‌ها در تنظیمات مرورگر مسدود شده‌اند. از تنظیمات سایت اجازه دهید.');
        return;
    }
    await registerPushForCurrentUser();
    updateSettingsPushStatus();
    if (Notification.permission === 'granted') {
        showChatNotice('اعلان‌های پوش با موفقیت فعال شدند.', true, 2500);
    }
};

function renderSettingsBlockedList() {
    const countEl = document.getElementById('settings-blocked-count');
    const listEl = document.getElementById('settings-blocked-list');
    const blockedUids = Object.keys(blockedUsersMap || {}).filter((uid) => blockedUsersMap[uid] === true);

    if (countEl) {
        countEl.textContent = `${formatNum(blockedUids.length)}${t('userCountSuffix')}`;
    }
    if (!listEl) return;

    listEl.textContent = '';
    if (blockedUids.length === 0) {
        const empty = document.createElement('div');
        empty.style.cssText = 'font-size:12px;color:#64748b;text-align:center;padding:6px 0';
        empty.textContent = t('noBlockedUsers');
        listEl.appendChild(empty);
        return;
    }

    blockedUids.forEach((uid) => {
        const contact = Object.values(contactsMap).find((c) => c && c.uid === uid);
        const live = contact ? contactProfilesMap[contact.key] : null;
        const label = live ? getUserDisplayLabel(live) : (contact ? `@${contact.username}` : `کاربر (${uid.slice(0, 6)})`);

        const row = document.createElement('div');
        row.className = 'tg-blocked-row';

        const nameSpan = document.createElement('span');
        nameSpan.textContent = label;

        const unblockBtn = document.createElement('button');
        unblockBtn.type = 'button';
        unblockBtn.className = 'tg-unblock-btn';
        unblockBtn.textContent = t('unblock');
        unblockBtn.addEventListener('click', async () => {
            if (!currentUser || !firebaseReady) return;
            try {
                await fb.remove(fb.ref(db, `blocked/${currentUser.uid}/${uid}`));
                showChatNotice('کاربر از حالت بلاک خارج شد.', true, 2400);
                renderSettingsBlockedList();
            } catch (_) {
                showChatNotice('خطا در رفع بلاک کاربر!');
            }
        });

        row.append(nameSpan, unblockBtn);
        listEl.appendChild(row);
    });
}

window.toggleSettingsBlockedList = function () {
    const listEl = document.getElementById('settings-blocked-list');
    if (!listEl) return;
    renderSettingsBlockedList();
    listEl.classList.toggle('hidden');
};

function renderSettingsModalData() {
    if (!currentUser) return;
    const avatarEl = document.getElementById('settings-avatar');
    const nameEl = document.getElementById('settings-displayname');
    const userEl = document.getElementById('settings-username');
    const bioEl = document.getElementById('settings-bio');

    applyAvatarToElement(avatarEl, currentUser);
    if (nameEl) nameEl.textContent = getUserDisplayLabel(currentUser);
    if (userEl) userEl.textContent = `@${currentUser.username}`;
    if (bioEl) {
        const bioText = typeof currentUser.bio === 'string' ? currentUser.bio.trim() : '';
        bioEl.textContent = bioText || t('noBio');
        bioEl.style.opacity = bioText ? '1' : '0.6';
    }

    applySavedAppearanceSettings();
    updateSettingsPushStatus();
    updateSettingsPasscodeStatus();
    applySavedWallpaper();
    updateSoundHapticSwitchesUI();
    renderSettingsBlockedList();
}

window.openSettingsModal = function () {
    if (!currentUser || !settingsModalEl) return;
    const blockedListEl = document.getElementById('settings-blocked-list');
    if (blockedListEl) blockedListEl.classList.add('hidden');
    settingsModalEl.classList.remove('settings-under-submodal');
    const wasHidden = settingsModalEl.classList.contains('hidden');
    renderSettingsModalData();
    openAnimatedModal(settingsModalEl);
    if (wasHidden) pushOverlayHistory('settings');
};

window.closeSettingsModal = function (instant = false) {
    if (!settingsModalEl) return;
    const wasOpen = !settingsModalEl.classList.contains('hidden') && !settingsModalEl.classList.contains('is-closing');
    settingsModalEl.classList.remove('settings-under-submodal');
    closeAnimatedModal(settingsModalEl, instant);
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.openProfileFromSettings = function () {
    if (settingsModalEl) settingsModalEl.classList.add('settings-under-submodal');
    openProfileModal();
};

window.openNewChatFromSettings = function () {
    if (settingsModalEl) settingsModalEl.classList.add('settings-under-submodal');
    openNewChatModal();
};

window.openSavedFromSettings = function () {
    closeSettingsModal(true);
    overlayHistoryDepth = 0;
    selectRoom(getSavedRoomId(), null, true);
};

applySavedAppearanceSettings();

// ==================== موتور تغییر زبان زنده فارسی / انگلیسی (RTL <-> LTR مثل تلگرام) ====================
function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'fa';
    const en = isEnglish();

    document.documentElement.lang = en ? 'en' : 'fa';
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.body.classList.toggle('lang-en', en);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (key && I18N[currentLang][key]) {
            el.textContent = I18N[currentLang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (key && I18N[currentLang][key]) {
            el.setAttribute('placeholder', I18N[currentLang][key]);
        }
    });

    const authLangLabel = document.getElementById('auth-lang-label');
    if (authLangLabel) {
        authLangLabel.textContent = en ? 'فارسی' : 'English';
    }

    document.querySelectorAll('#settings-languages .tg-font-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    updateDocumentTitleUnread();

    if (currentUser) {
        renderUsersList(searchChatInput?.value || '');
        updateActiveHeaderStatus();
        updateBlockUI();
        renderPinnedBanner();
        syncChatDateSeparators();

        // به‌روزرسانی متن‌های داخل حباب‌های فعلی (مثل ویرایش‌شده و تیک‌ها)
        messageElements.forEach((msgEl, msgId) => {
            const msg = messagesData.get(msgId);
            if (msg) renderMessageContent(msgEl, msgId, msg, true);
        });

        if (settingsModalEl && !settingsModalEl.classList.contains('hidden')) {
            renderSettingsModalData();
        }
    }
}

window.setLanguage = function (lang) {
    const safeLang = lang === 'en' ? 'en' : 'fa';
    try {
        localStorage.setItem(LANG_STORAGE_KEY, safeLang);
    } catch (_) {}
    applyLanguage(safeLang);
};

window.toggleLanguage = function () {
    window.setLanguage(isEnglish() ? 'fa' : 'en');
};

applyLanguage(currentLang);


// ==================== قفل رمز ۴ رقمی اختیاری (Passcode Lock) ====================
const PASSCODE_STORAGE_KEY = 'novaPasscodeHash';
let passcodeModalFlow = 'set'; // 'set' | 'confirm' | 'verify-disable' | 'verify-change' | 'new-change' | 'confirm-change'
let passcodeModalBuffer = '';
let passcodeDraftFirst = '';
let lockScreenBuffer = '';

function hashPasscodeSync(pin) {
    let h = 2166136261;
    const salted = `nova_pin_v1::${String(pin || '')}::lock`;
    for (let i = 0; i < salted.length; i += 1) {
        h ^= salted.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return `h1_${(h >>> 0).toString(16)}`;
}

function getSavedPasscodeHash() {
    try {
        const val = localStorage.getItem(PASSCODE_STORAGE_KEY);
        return typeof val === 'string' && val.length > 0 ? val : '';
    } catch (_) {
        return '';
    }
}

function hasPasscodeLock() {
    return Boolean(getSavedPasscodeHash());
}

function savePasscodePin(pin) {
    try {
        localStorage.setItem(PASSCODE_STORAGE_KEY, hashPasscodeSync(pin));
    } catch (_) {}
}

function clearPasscodePin() {
    try {
        localStorage.removeItem(PASSCODE_STORAGE_KEY);
    } catch (_) {}
}

function verifyPasscodePin(pin) {
    const saved = getSavedPasscodeHash();
    return Boolean(saved && hashPasscodeSync(pin) === saved);
}

function updatePasscodeDots(containerId, length, shake = false) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.classList.remove('shake');
    const spans = el.querySelectorAll('span');
    spans.forEach((s, idx) => {
        s.classList.toggle('filled', idx < length);
    });
    if (shake) {
        void el.offsetWidth;
        el.classList.add('shake');
        setTimeout(() => {
            el.classList.remove('shake');
            spans.forEach((s) => s.classList.remove('filled'));
        }, 420);
    }
}

function updateSettingsPasscodeStatus() {
    const el = document.getElementById('settings-passcode-status');
    if (!el) return;
    el.textContent = hasPasscodeLock() ? t('passcodeEnabled') : t('passcodeDisabled');
}

function setPasscodeModalText(titleKey, subKey) {
    const titleEl = document.getElementById('passcode-modal-title');
    const subEl = document.getElementById('passcode-modal-subtitle');
    if (titleEl) titleEl.textContent = t(titleKey);
    if (subEl) subEl.textContent = t(subKey);
}

window.openPasscodeModal = function () {
    if (!currentUser || !passcodeModalEl) return;
    if (settingsModalEl && !settingsModalEl.classList.contains('hidden')) {
        settingsModalEl.classList.add('settings-under-submodal');
    }

    const manageView = document.getElementById('passcode-manage-view');
    const padView = document.getElementById('passcode-pad-view');
    const errEl = document.getElementById('passcode-modal-error');
    if (errEl) errEl.classList.add('hidden');

    passcodeModalBuffer = '';
    passcodeDraftFirst = '';

    if (hasPasscodeLock()) {
        setPasscodeModalText('passcodeLock', 'passcodeManageSub');
        if (manageView) manageView.classList.remove('hidden');
        if (padView) padView.classList.add('hidden');
    } else {
        passcodeModalFlow = 'set';
        setPasscodeModalText('passcodeSetTitle', 'passcodeSetSub');
        if (manageView) manageView.classList.add('hidden');
        if (padView) padView.classList.remove('hidden');
        updatePasscodeDots('passcode-modal-dots', 0);
    }

    const wasHidden = passcodeModalEl.classList.contains('hidden');
    openAnimatedModal(passcodeModalEl);
    if (wasHidden) pushOverlayHistory('passcode');
};

window.closePasscodeModal = function (instant = false) {
    if (!passcodeModalEl) return;
    const wasOpen = !passcodeModalEl.classList.contains('hidden') && !passcodeModalEl.classList.contains('is-closing');
    passcodeModalBuffer = '';
    passcodeDraftFirst = '';
    closeAnimatedModal(passcodeModalEl, instant);
    restoreSettingsFocusIfOpen();
    updateSettingsPasscodeStatus();
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.startPasscodeFlow = function (action) {
    const manageView = document.getElementById('passcode-manage-view');
    const padView = document.getElementById('passcode-pad-view');
    const errEl = document.getElementById('passcode-modal-error');
    if (errEl) errEl.classList.add('hidden');

    passcodeModalBuffer = '';
    passcodeDraftFirst = '';
    if (manageView) manageView.classList.add('hidden');
    if (padView) padView.classList.remove('hidden');
    updatePasscodeDots('passcode-modal-dots', 0);

    if (action === 'disable') {
        passcodeModalFlow = 'verify-disable';
        setPasscodeModalText('passcodeDisable', 'passcodeVerifyCurrentSub');
    } else if (action === 'change') {
        passcodeModalFlow = 'verify-change';
        setPasscodeModalText('passcodeChange', 'passcodeVerifyCurrentSub');
    }
};

function processCompletedModalPin(pin) {
    const errEl = document.getElementById('passcode-modal-error');
    if (errEl) errEl.classList.add('hidden');

    if (passcodeModalFlow === 'set') {
        passcodeDraftFirst = pin;
        passcodeModalBuffer = '';
        passcodeModalFlow = 'confirm';
        setPasscodeModalText('passcodeSetTitle', 'passcodeConfirmSub');
        setTimeout(() => updatePasscodeDots('passcode-modal-dots', 0), 120);
        return;
    }

    if (passcodeModalFlow === 'confirm') {
        if (pin !== passcodeDraftFirst) {
            passcodeModalBuffer = '';
            passcodeDraftFirst = '';
            passcodeModalFlow = 'set';
            setPasscodeModalText('passcodeSetTitle', 'passcodeSetSub');
            updatePasscodeDots('passcode-modal-dots', 4, true);
            if (errEl) {
                errEl.textContent = t('passcodeMismatch');
                errEl.classList.remove('hidden');
            }
            return;
        }
        savePasscodePin(pin);
        passcodeUnlockedThisSession = true;
        updateSettingsPasscodeStatus();
        closePasscodeModal();
        showChatNotice(t('passcodeSavedNotice'), true, 2600);
        return;
    }

    if (passcodeModalFlow === 'verify-disable') {
        if (!verifyPasscodePin(pin)) {
            passcodeModalBuffer = '';
            updatePasscodeDots('passcode-modal-dots', 4, true);
            if (errEl) {
                errEl.textContent = t('passcodeWrong');
                errEl.classList.remove('hidden');
            }
            return;
        }
        clearPasscodePin();
        passcodeUnlockedThisSession = true;
        updateSettingsPasscodeStatus();
        closePasscodeModal();
        showChatNotice(t('passcodeDisabledNotice'), true, 2600);
        return;
    }

    if (passcodeModalFlow === 'verify-change') {
        if (!verifyPasscodePin(pin)) {
            passcodeModalBuffer = '';
            updatePasscodeDots('passcode-modal-dots', 4, true);
            if (errEl) {
                errEl.textContent = t('passcodeWrong');
                errEl.classList.remove('hidden');
            }
            return;
        }
        passcodeModalBuffer = '';
        passcodeModalFlow = 'new-change';
        setPasscodeModalText('passcodeChange', 'passcodeNewSub');
        setTimeout(() => updatePasscodeDots('passcode-modal-dots', 0), 120);
        return;
    }

    if (passcodeModalFlow === 'new-change') {
        passcodeDraftFirst = pin;
        passcodeModalBuffer = '';
        passcodeModalFlow = 'confirm-change';
        setPasscodeModalText('passcodeChange', 'passcodeConfirmSub');
        setTimeout(() => updatePasscodeDots('passcode-modal-dots', 0), 120);
        return;
    }

    if (passcodeModalFlow === 'confirm-change') {
        if (pin !== passcodeDraftFirst) {
            passcodeModalBuffer = '';
            passcodeDraftFirst = '';
            passcodeModalFlow = 'new-change';
            setPasscodeModalText('passcodeChange', 'passcodeNewSub');
            updatePasscodeDots('passcode-modal-dots', 4, true);
            if (errEl) {
                errEl.textContent = t('passcodeMismatch');
                errEl.classList.remove('hidden');
            }
            return;
        }
        savePasscodePin(pin);
        passcodeUnlockedThisSession = true;
        updateSettingsPasscodeStatus();
        closePasscodeModal();
        showChatNotice(t('passcodeChangedNotice'), true, 2600);
    }
}

window.handlePasscodeModalKey = function (digit) {
    if (!passcodeModalEl || passcodeModalEl.classList.contains('hidden')) return;
    if (passcodeModalBuffer.length >= 4) return;
    const errEl = document.getElementById('passcode-modal-error');
    if (errEl) errEl.classList.add('hidden');

    passcodeModalBuffer += String(digit);
    updatePasscodeDots('passcode-modal-dots', passcodeModalBuffer.length);
    if (passcodeModalBuffer.length === 4) {
        const pin = passcodeModalBuffer;
        setTimeout(() => processCompletedModalPin(pin), 110);
    }
};

window.handlePasscodeModalBackspace = function () {
    if (!passcodeModalBuffer.length) return;
    passcodeModalBuffer = passcodeModalBuffer.slice(0, -1);
    updatePasscodeDots('passcode-modal-dots', passcodeModalBuffer.length);
};

function showPasscodeLockScreen() {
    if (!passcodeLockScreenEl || !hasPasscodeLock()) return;
    lockScreenBuffer = '';
    const errEl = document.getElementById('lock-screen-error');
    if (errEl) errEl.classList.add('hidden');
    updatePasscodeDots('lock-screen-dots', 0);
    passcodeLockScreenEl.classList.remove('hidden');
}

function hidePasscodeLockScreen() {
    if (!passcodeLockScreenEl) return;
    lockScreenBuffer = '';
    passcodeLockScreenEl.classList.add('hidden');
}

window.lockAppNow = function () {
    if (!hasPasscodeLock()) return;
    closePasscodeModal(true);
    closeSettingsModal(true);
    passcodeUnlockedThisSession = false;
    showPasscodeLockScreen();
};

window.handleLockScreenKey = function (digit) {
    if (!passcodeLockScreenEl || passcodeLockScreenEl.classList.contains('hidden')) return;
    if (lockScreenBuffer.length >= 4) return;
    const errEl = document.getElementById('lock-screen-error');
    if (errEl) errEl.classList.add('hidden');

    lockScreenBuffer += String(digit);
    updatePasscodeDots('lock-screen-dots', lockScreenBuffer.length);
    if (lockScreenBuffer.length === 4) {
        const pin = lockScreenBuffer;
        setTimeout(() => {
            if (verifyPasscodePin(pin)) {
                passcodeUnlockedThisSession = true;
                hidePasscodeLockScreen();
            } else {
                lockScreenBuffer = '';
                updatePasscodeDots('lock-screen-dots', 4, true);
                if (errEl) {
                    errEl.textContent = t('passcodeWrong');
                    errEl.classList.remove('hidden');
                }
            }
        }, 100);
    }
};

window.handleLockScreenBackspace = function () {
    if (!lockScreenBuffer.length) return;
    lockScreenBuffer = lockScreenBuffer.slice(0, -1);
    updatePasscodeDots('lock-screen-dots', lockScreenBuffer.length);
};

window.logoutFromLockScreen = function () {
    clearPasscodePin();
    passcodeUnlockedThisSession = true;
    hidePasscodeLockScreen();
    window.logout();
};

// پشتیبانی از کیبورد عددی دسکتاپ روی صفحه قفل و پنجره رمز
document.addEventListener('keydown', (e) => {
    const lockOpen = Boolean(passcodeLockScreenEl && !passcodeLockScreenEl.classList.contains('hidden'));
    const padViewEl = document.getElementById('passcode-pad-view');
    const modalPadOpen = Boolean(
        passcodeModalEl &&
        !passcodeModalEl.classList.contains('hidden') &&
        padViewEl &&
        !padViewEl.classList.contains('hidden')
    );

    if (!lockOpen && !modalPadOpen) return;

    if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        if (lockOpen) {
            window.handleLockScreenKey(e.key);
        } else {
            window.handlePasscodeModalKey(e.key);
        }
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        if (lockOpen) {
            window.handleLockScreenBackspace();
        } else {
            window.handlePasscodeModalBackspace();
        }
    }
});

// نمایش فوری صفحه قفل رمز در شروع برنامه (اگر کاربر فعالش کرده باشد و لاگین باشد)
if (hasPasscodeLock() && getCachedProfile() && !passcodeUnlockedThisSession) {
    showPasscodeLockScreen();
}
updateSettingsPasscodeStatus();


// ==================== ۱. منشن کردن اعضا در گروه (@Mention) ====================
function hideMentionPopup() {
    if (mentionPopupEl) {
        mentionPopupEl.classList.add('hidden');
        mentionPopupEl.textContent = '';
    }
}

function updateMentionPopup() {
    if (!mentionPopupEl || !messageInput || !currentUser || !isGroupRoom(activeRoomId)) {
        hideMentionPopup();
        return;
    }

    const cursorPos = typeof messageInput.selectionStart === 'number' ? messageInput.selectionStart : messageInput.value.length;
    const textBefore = messageInput.value.slice(0, cursorPos);
    const match = textBefore.match(/(?:^|\s)@([a-zA-Z0-9_]{0,20})$/);
    if (!match) {
        hideMentionPopup();
        return;
    }

    const query = match[1].toLowerCase();
    const group = groupDetailsMap[activeRoomId];
    const membersObj = group && typeof group.members === 'object' ? group.members : {};
    const matches = Object.values(membersObj)
        .filter((m) => {
            if (!m || !m.username || m.uid === currentUser.uid) return false;
            const live = m.key ? contactProfilesMap[m.key] || senderProfilesCache.get(m.key) : null;
            const hay = `${m.username} ${live?.displayName || ''}`.toLowerCase();
            return !query || hay.includes(query);
        })
        .slice(0, 6);

    if (matches.length === 0) {
        hideMentionPopup();
        return;
    }

    mentionPopupEl.textContent = '';
    matches.forEach((m) => {
        const live = m.key ? contactProfilesMap[m.key] || senderProfilesCache.get(m.key) : null;
        const displayLabel = live?.displayName?.trim() || m.username;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mention-item';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'mention-item-name';
        nameSpan.textContent = displayLabel;

        const userSpan = document.createElement('span');
        userSpan.className = 'mention-item-user';
        userSpan.setAttribute('dir', 'ltr');
        userSpan.textContent = `@${m.username}`;

        btn.append(nameSpan, userSpan);
        btn.addEventListener('mousedown', (e) => e.preventDefault());
        btn.addEventListener('click', () => {
            const beforeAt = textBefore.slice(0, textBefore.length - match[1].length - 1);
            const afterCursor = messageInput.value.slice(cursorPos);
            const insertion = `@${m.username} `;
            messageInput.value = beforeAt + insertion + afterCursor;
            const nextPos = beforeAt.length + insertion.length;
            messageInput.focus();
            try {
                messageInput.setSelectionRange(nextPos, nextPos);
            } catch (_) {}
            hideMentionPopup();
            handleMyTypingInput();
        });
        mentionPopupEl.appendChild(btn);
    });

    mentionPopupEl.classList.remove('hidden');
}

// ==================== ۲. بخش «رسانه‌ها و لینک‌های مشترک» ====================
window.switchSharedMediaTab = function (scope, tab) {
    const sectionId = scope === 'group' ? 'group-shared-media-section' : 'contact-shared-media-section';
    const sectionEl = document.getElementById(sectionId);
    if (sectionEl) {
        sectionEl.querySelectorAll('.shared-tab').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });
    }
    renderSharedMedia(scope, tab);
};

function renderSharedMedia(scope, tab = 'photos') {
    const bodyId = scope === 'group' ? 'group-shared-media-body' : 'contact-shared-media-body';
    const sectionId = scope === 'group' ? 'group-shared-media-section' : 'contact-shared-media-section';
    const bodyEl = document.getElementById(bodyId);
    const sectionEl = document.getElementById(sectionId);
    if (!bodyEl) return;

    if (sectionEl) {
        sectionEl.querySelectorAll('.shared-tab').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });
    }

    bodyEl.textContent = '';
    const allMsgs = Array.from(messagesData.values()).reverse();

    if (tab === 'photos') {
        const photos = allMsgs.filter((m) => m && isValidImageDataUrl(m.image));
        if (photos.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'shared-empty';
            empty.textContent = t('noSharedPhotos');
            bodyEl.appendChild(empty);
            return;
        }
        const grid = document.createElement('div');
        grid.className = 'shared-photos-grid';
        photos.slice(0, 30).forEach((m) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'shared-photo-thumb';
            const img = document.createElement('img');
            img.src = m.image;
            img.alt = t('photoLabel');
            img.loading = 'lazy';
            btn.appendChild(img);
            btn.addEventListener('click', () => openImageLightbox(m.image));
            grid.appendChild(btn);
        });
        bodyEl.appendChild(grid);
    } else {
        const links = [];
        const seen = new Set();
        allMsgs.forEach((m) => {
            if (!m || typeof m.text !== 'string') return;
            const found = m.text.match(URL_REGEX);
            if (!found) return;
            found.forEach((url) => {
                if (!seen.has(url)) {
                    seen.add(url);
                    links.push(url);
                }
            });
        });
        if (links.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'shared-empty';
            empty.textContent = t('noSharedLinks');
            bodyEl.appendChild(empty);
            return;
        }
        const list = document.createElement('div');
        list.className = 'shared-links-list';
        links.slice(0, 40).forEach((url) => {
            const a = document.createElement('a');
            a.className = 'shared-link-row';
            a.href = url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.textContent = url;
            list.appendChild(a);
        });
        bodyEl.appendChild(list);
    }
}

// ==================== ۳. انتخاب چند پیام هم‌زمان (Multi-Select) ====================

function updateMultiSelectBarUI() {
    if (!multiSelectBarEl || !multiSelectCountEl) return;
    const count = selectedMsgIds.size;
    multiSelectCountEl.textContent = `${formatNum(count)}${t('selectedCountSuffix')}`;

    if (multiForwardBtnEl) multiForwardBtnEl.disabled = count === 0;

    if (multiDeleteBtnEl) {
        let deletableCount = 0;
        selectedMsgIds.forEach((id) => {
            const msg = messagesData.get(id);
            if (canDeleteMessage(msg)) deletableCount += 1;
        });
        multiDeleteBtnEl.disabled = deletableCount === 0;
    }
}

function enterMultiSelectMode(initialMsgId = null) {
    multiSelectActive = true;
    selectedMsgIds.clear();
    if (chatMessages) chatMessages.classList.add('multi-select-mode');
    if (multiSelectBarEl) multiSelectBarEl.classList.remove('hidden');
    if (initialMsgId) {
        toggleMessageSelection(initialMsgId);
    } else {
        updateMultiSelectBarUI();
    }
    triggerHaptic(16);
}

function toggleMessageSelection(msgId) {
    if (!multiSelectActive || !msgId || !messageElements.has(msgId)) return;
    const el = messageElements.get(msgId);
    if (selectedMsgIds.has(msgId)) {
        selectedMsgIds.delete(msgId);
        el.classList.remove('is-selected');
    } else {
        selectedMsgIds.add(msgId);
        el.classList.add('is-selected');
        triggerHaptic(10);
    }
    if (selectedMsgIds.size === 0) {
        exitMultiSelectMode();
        return;
    }
    updateMultiSelectBarUI();
}

window.exitMultiSelectMode = function () {
    multiSelectActive = false;
    selectedMsgIds.forEach((id) => {
        const el = messageElements.get(id);
        if (el) el.classList.remove('is-selected');
    });
    selectedMsgIds.clear();
    if (chatMessages) chatMessages.classList.remove('multi-select-mode');
    if (multiSelectBarEl) multiSelectBarEl.classList.add('hidden');
};

window.forwardSelectedMessages = function () {
    if (!multiSelectActive || selectedMsgIds.size === 0) return;
    const orderedIds = Array.from(messagesData.keys()).filter((id) => selectedMsgIds.has(id));
    if (orderedIds.length === 0) return;
    forwardingBatchIds = orderedIds;
    forwardingMsgId = orderedIds[0];
    const searchEl = document.getElementById('forward-search-input');
    if (searchEl) searchEl.value = '';
    const wasHidden = forwardModalEl.classList.contains('hidden');
    markAppAnimating(420);
    renderForwardTargets();
    requestAnimationFrame(() => {
        openAnimatedModal(forwardModalEl);
        if (wasHidden) pushOverlayHistory('forward');
    });
};

window.deleteSelectedMessages = async function () {
    if (!multiSelectActive || selectedMsgIds.size === 0 || !currentUser || !firebaseReady) return;
    const roomAtDelete = activeRoomId;
    const targetAtDelete = activeTargetUser;
    const idsToDelete = Array.from(selectedMsgIds).filter((id) => canDeleteMessage(messagesData.get(id), roomAtDelete));
    if (idsToDelete.length === 0) return;

    if (multiDeleteBtnEl) multiDeleteBtnEl.disabled = true;
    try {
        await Promise.allSettled(
            idsToDelete.map((id) => fb.remove(fb.ref(db, `messages/${roomAtDelete}/${id}`)))
        );
        const lastDeletedId = idsToDelete[idsToDelete.length - 1];
        await syncRoomLastMessageAfterDelete(roomAtDelete, targetAtDelete, lastDeletedId);
        exitMultiSelectMode();
        showChatNotice(t('multiDeletedNotice'), true, 2400);
    } catch (err) {
        console.error(err);
        showChatNotice('خطا در حذف پیام‌های انتخاب‌شده!');
    } finally {
        if (multiDeleteBtnEl) multiDeleteBtnEl.disabled = false;
    }
};

// ==================== ۴. پخش خودکار ویس بعدی ====================
function playNextVoiceAfter(finishedMsgId) {
    if (!chatMessages || !finishedMsgId) return;
    const finishedEl = messageElements.get(finishedMsgId);
    if (!finishedEl) return;

    let sibling = finishedEl.nextElementSibling;
    while (sibling) {
        const nextPlayer = sibling.querySelector?.('.tg-voice-player');
        if (nextPlayer && typeof nextPlayer._playVoice === 'function') {
            setTimeout(() => nextPlayer._playVoice(), 220);
            return;
        }
        sibling = sibling.nextElementSibling;
    }
}

// ==================== ۵. پس‌زمینه دلخواه چت (Custom Wallpaper) ====================
const CHAT_WALLPAPERS = ['none', 'tg-silk', 'aurora-flow', 'starfield', 'ocean-pulse', 'neon-mesh', 'fireflies', 'custom'];
const LEGACY_WP_MAP = {
    dots: 'fireflies',
    grid: 'neon-mesh',
    aurora: 'aurora-flow',
    stars: 'starfield'
};

function applySavedWallpaper() {
    if (!chatMain) return;
    let savedWp = 'none';
    let customImg = '';
    let dimVal = 55;
    try {
        const rawW = localStorage.getItem('novaChatWallpaper');
        if (CHAT_WALLPAPERS.includes(rawW)) savedWp = rawW;
        else if (rawW && LEGACY_WP_MAP[rawW]) savedWp = LEGACY_WP_MAP[rawW];
        customImg = localStorage.getItem('novaCustomWallpaperImg') || '';
        const d = Number(localStorage.getItem('novaWallpaperDim'));
        if (Number.isFinite(d) && d >= 20 && d <= 85) dimVal = d;
    } catch (_) {}

    if (savedWp === 'custom' && !isValidImageDataUrl(customImg)) {
        savedWp = 'none';
    }

    [...CHAT_WALLPAPERS, 'dots', 'grid', 'aurora', 'stars'].forEach((w) => chatMain.classList.remove(`wp-${w}`));
    if (savedWp !== 'none') {
        chatMain.classList.add(`wp-${savedWp}`);
    }

    if (savedWp === 'custom' && customImg) {
        chatMain.style.setProperty('--nova-custom-wp', `url("${customImg}")`);
        chatMain.style.setProperty('--nova-wp-dim', String(dimVal / 100));
    } else {
        chatMain.style.removeProperty('--nova-custom-wp');
        chatMain.style.removeProperty('--nova-wp-dim');
    }

    document.querySelectorAll('#settings-wallpapers .tg-font-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.wp === savedWp);
    });

    const removeBtn = document.getElementById('remove-wallpaper-btn');
    const dimRow = document.getElementById('wallpaper-dim-row');
    const dimSlider = document.getElementById('wallpaper-dim-slider');
    const isCustom = savedWp === 'custom' && Boolean(customImg);
    if (removeBtn) removeBtn.classList.toggle('hidden', !isCustom);
    if (dimRow) dimRow.classList.toggle('hidden', !isCustom);
    if (dimSlider) dimSlider.value = String(dimVal);
}

window.setChatWallpaper = function (wp) {
    const safeWp = CHAT_WALLPAPERS.includes(wp) ? wp : 'none';
    try {
        localStorage.setItem('novaChatWallpaper', safeWp);
    } catch (_) {}
    applySavedWallpaper();
};

window.setWallpaperDim = function (val) {
    const num = Math.min(85, Math.max(20, Number(val) || 55));
    try {
        localStorage.setItem('novaWallpaperDim', String(num));
    } catch (_) {}
    applySavedWallpaper();
};

window.handleCustomWallpaperUpload = async function (event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !file.type.startsWith('image/')) return;

    try {
        const rawUrl = await readFileAsDataUrl(file);
        const img = await loadImageElement(rawUrl);
        let dataUrl = canvasToJpegDataUrl(img, 960, 0.72);
        if (dataUrl.length > 420000) {
            dataUrl = canvasToJpegDataUrl(img, 720, 0.56);
        }
        localStorage.setItem('novaCustomWallpaperImg', dataUrl);
        localStorage.setItem('novaChatWallpaper', 'custom');
        applySavedWallpaper();
        showChatNotice(t('wallpaperSavedNotice'), true, 2200);
    } catch (err) {
        console.error(err);
        showChatNotice('خطا در ذخیره عکس پس‌زمینه. عکس سبک‌تری انتخاب کنید.');
    }
};

window.clearCustomWallpaper = function () {
    try {
        localStorage.removeItem('novaCustomWallpaperImg');
        localStorage.setItem('novaChatWallpaper', 'none');
    } catch (_) {}
    applySavedWallpaper();
};

applySavedWallpaper();

// ==================== ۶. افکت صوتی ملایم (Web Audio) و ویبره لمسی ====================
let chatSoundsEnabled = true;
let hapticsEnabled = true;
try {
    if (localStorage.getItem('novaChatSounds') === '0') chatSoundsEnabled = false;
    if (localStorage.getItem('novaHaptics') === '0') hapticsEnabled = false;
} catch (_) {}

let novaAudioCtx = null;

function playChatSound(type = 'send') {
    if (!chatSoundsEnabled) return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!novaAudioCtx) novaAudioCtx = new AudioCtx();
        if (novaAudioCtx.state === 'suspended') {
            novaAudioCtx.resume().catch(() => {});
        }
        const now = novaAudioCtx.currentTime;
        const osc = novaAudioCtx.createOscillator();
        const gain = novaAudioCtx.createGain();
        osc.type = 'sine';
        if (type === 'send') {
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(760, now + 0.065);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.055, now + 0.012);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
            osc.connect(gain);
            gain.connect(novaAudioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.09);
        } else {
            osc.frequency.setValueAtTime(660, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.05, now + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
            osc.connect(gain);
            gain.connect(novaAudioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.14);
        }
    } catch (_) {}
}

function triggerHaptic(ms = 14) {
    if (!hapticsEnabled) return;
    try {
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
            navigator.vibrate(ms);
        }
    } catch (_) {}
}

function updateSoundHapticSwitchesUI() {
    const sBtn = document.getElementById('toggle-sounds-btn');
    const hBtn = document.getElementById('toggle-haptics-btn');
    if (sBtn) {
        sBtn.classList.toggle('on', chatSoundsEnabled);
        sBtn.setAttribute('aria-checked', String(chatSoundsEnabled));
    }
    if (hBtn) {
        hBtn.classList.toggle('on', hapticsEnabled);
        hBtn.setAttribute('aria-checked', String(hapticsEnabled));
    }
}

window.toggleChatSounds = function () {
    chatSoundsEnabled = !chatSoundsEnabled;
    try {
        localStorage.setItem('novaChatSounds', chatSoundsEnabled ? '1' : '0');
    } catch (_) {}
    updateSoundHapticSwitchesUI();
    if (chatSoundsEnabled) playChatSound('send');
};

window.toggleHaptics = function () {
    hapticsEnabled = !hapticsEnabled;
    try {
        localStorage.setItem('novaHaptics', hapticsEnabled ? '1' : '0');
    } catch (_) {}
    updateSoundHapticSwitchesUI();
    if (hapticsEnabled) triggerHaptic(18);
};

updateSoundHapticSwitchesUI();

// ==================== هاله نوری زیبا و لطیف بین چت‌ها هنگام لمس (سبک iOS) ====================
function initChatItemTouchGlow() {
    if (!chatListEl) return;
    let pressedItem = null;

    function clearPressGlow() {
        if (!pressedItem) return;
        const item = pressedItem;
        pressedItem = null;
        item.classList.remove('is-touch-glow');
    }

    chatListEl.addEventListener('pointerdown', (e) => {
        const item = e.target.closest('.chat-item');
        if (!item || e.target.closest('.chat-pin-btn')) return;
        const rect = item.getBoundingClientRect();
        const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
        const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
        item.style.setProperty('--glow-x', `${x.toFixed(0)}px`);
        item.style.setProperty('--glow-y', `${y.toFixed(0)}px`);
        if (pressedItem && pressedItem !== item) {
            pressedItem.classList.remove('is-touch-glow');
        }
        pressedItem = item;
        item.classList.add('is-touch-glow');
    }, { passive: true });

    chatListEl.addEventListener('pointerup', clearPressGlow, { passive: true });
    chatListEl.addEventListener('pointercancel', clearPressGlow, { passive: true });
    chatListEl.addEventListener('pointerleave', clearPressGlow, { passive: true });
    chatListEl.addEventListener('scroll', clearPressGlow, { passive: true });
}

initChatItemTouchGlow();

// ==================== حذف کامل لگ باز و بسته شدن کیبورد موبایل ====================
function initMobileKeyboardSmoothness() {
    let kbTimer = null;
    let wasNearBottomBeforeKb = false;

    function pauseForKeyboard(ms = 460) {
        if (window.innerWidth > 768) return;
        document.body.classList.add('nova-kb-opening');
        markAppAnimating(ms);
        if (kbTimer) clearTimeout(kbTimer);
        kbTimer = setTimeout(() => {
            kbTimer = null;
            document.body.classList.remove('nova-kb-opening');
        }, ms);
    }

    document.addEventListener('focusin', (e) => {
        if (window.innerWidth > 768) return;
        const target = e.target;
        if (!target || (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA')) return;
        if (target.type === 'file' || target.type === 'range' || target.type === 'checkbox') return;
        wasNearBottomBeforeKb = Boolean(chatMessages && isNearBottom());
        pauseForKeyboard(480);
    }, { passive: true });

    document.addEventListener('focusout', (e) => {
        if (window.innerWidth > 768) return;
        const target = e.target;
        if (!target || (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA')) return;
        pauseForKeyboard(420);
    }, { passive: true });

    if (window.visualViewport) {
        let vpRaf = null;
        window.visualViewport.addEventListener('resize', () => {
            if (window.innerWidth > 768) return;
            pauseForKeyboard(340);
            if (wasNearBottomBeforeKb && chatMessages && activeRoomId && chatScreen.classList.contains('mobile-chat-open')) {
                if (vpRaf) cancelAnimationFrame(vpRaf);
                vpRaf = requestAnimationFrame(() => {
                    vpRaf = null;
                    if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
                });
            }
        }, { passive: true });
    }
}

initMobileKeyboardSmoothness();
