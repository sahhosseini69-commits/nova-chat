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
const BASE_PAGE_TITLE = 'Mirori | میروری';
const LANG_STORAGE_KEY = 'novaLanguage';
let currentLang = 'fa';
try {
    const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
    if (savedLang === 'en' || savedLang === 'fa') currentLang = savedLang;
} catch (_) {}

const I18N = {
    fa: {
        pageTitle: 'Mirori | میروری',
        appName: 'Mirori',
        authWelcome: 'خوش آمدید',
        authSubtitle: 'برای ادامه، نام کاربری و رمز عبور خود را وارد کنید',
        usernameLabel: 'نام کاربری',
        passwordLabel: 'رمز عبور',
        authSubmit: 'ورود به میروری',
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
        passcodeEnterTitle: 'رمز میروری را وارد کنید',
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
        multiForwardedNotice: 'پیام‌های انتخاب‌شده فوروارد شدند.',
        downloadPhotoMenu: 'دانلود تصویر',
        photoDownloadedNotice: 'تصویر دانلود شد.',
        editCaptionMenu: 'ویرایش / افزودن کپشن',
        emojiTab: 'ایموجی',
        stickersTab: 'استیکر متحرک',
        spoilerImageToggle: 'ارسال تصویر به‌صورت مخفی (Spoiler)',
        spoilerHiddenPreview: '••• پیام مخفی',
        spoilerTapToReveal: 'برای نمایش لمس کنید',
        spoilerModeOn: 'حالت پیام مخفی فعال شد (پیام بعدی مخفی ارسال می‌شود)',
        stickerLabel: '✨ استیکر',
        myStory: 'استوری من',
        addStory: 'افزودن استوری',
        createStoryTitle: 'ساخت استوری',
        createStorySubtitle: 'استوری شما تا ۲۴ ساعت برای مخاطبین نمایش داده می‌شود',
        storyTextTab: 'استوری متنی',
        storyPhotoTab: 'استوری تصویری',
        storyTextPlaceholder: 'متن استوری خود را بنویسید...',
        chooseStoryPhoto: 'انتخاب عکس برای استوری',
        publishStoryBtn: 'انتشار استوری',
        storyReplyPlaceholder: 'پاسخ به این استوری...',
        storyPublishedNotice: 'استوری شما منتشر شد (تا ۲۴ ساعت فعال است).',
        storyDeletedNotice: 'استوری حذف شد.',
        storyViewsSuffix: ' بازدید',
        storyJustNow: 'لحظاتی پیش',
        storyReplySent: 'پاسخ شما به استوری ارسال شد.',
        storyPackReactions: 'واکنش',
        storyPackFun: 'فان',
        storyPackCute: 'کیوت',
        sendAsSpoilerTitle: 'ارسال به‌صورت محوشونده (مخفی)',
        sendAsSpoilerSub: 'متن با افکت مخفی ارسال می‌شود',
        sendNormalTitle: 'ارسال عادی',
        sendNormalSub: 'ارسال معمولی بدون افکت مخفی',
        scheduleMessageTitle: 'زمان‌بندی ارسال پیام',
        scheduleMessageSub: 'انتخاب تاریخ و ساعت ارسال خودکار',
        scheduleModalTitle: 'زمان‌بندی ارسال پیام',
        scheduleModalSubtitle: 'زمان ارسال پیام را انتخاب کنید',
        schedule5m: '۵ دقیقه دیگه',
        schedule15m: '۱۵ دقیقه دیگه',
        schedule1h: '۱ ساعت دیگه',
        scheduleTomorrow: 'فردا ۹ صبح',
        scheduleDateTimeLabel: 'تاریخ و ساعت دقیق ارسال',
        scheduleAsSpoilerToggle: 'ارسال به‌صورت مخفی (Spoiler)',
        scheduleConfirmBtn: 'ثبت زمان‌بندی',
        scheduledListTitle: 'پیام‌های زمان‌بندی‌شده',
        scheduledListSubtitle: 'این پیام‌ها سر زمان مشخص به‌صورت خودکار ارسال می‌شوند',
        scheduledBannerSuffix: ' پیام زمان‌بندی‌شده',
        scheduledBannerTapHint: 'برای مشاهده، ارسال فوری یا لغو لمس کنید',
        schedulePastError: 'لطفاً زمانی در آینده انتخاب کنید.',
        scheduleSavedNotice: 'پیام زمان‌بندی شد و سر ساعت مقرر ارسال می‌شود.',
        scheduledSentNotice: 'پیام زمان‌بندی‌شده ارسال شد.',
        scheduledSendNowBtn: 'ارسال الان',
        scheduledCancelBtn: 'لغو',
        noScheduledMsgs: 'هیچ پیام زمان‌بندی‌شده‌ای در این گفتگو نیست.',
        storyReplyHeader: 'پاسخ به استوری ',
        repliedToStoryShort: 'پاسخ به استوری',
        storyViewersTitle: 'بازدیدکنندگان استوری',
        noStoryViewsYet: 'هنوز کسی این استوری را ندیده است.',
        storyPausedBadge: 'متوقف شد',
        muteChat: 'بی‌صدا کردن (میوت)',
        unmuteChat: 'فعال کردن صدا',
        chatMutedNotice: 'صدای این گفتگو بی‌صدا (میوت) شد.',
        chatUnmutedNotice: 'صدای این گفتگو فعال شد.',
        peekNoSeenBadge: 'پیش‌نمایش بدون سین',
        peekOpenChat: 'باز کردن گفتگو',
        peekMarkAsRead: 'علامت‌گذاری خوانده‌شده',
        peekMarkedReadNotice: 'گفتگو به‌عنوان خوانده‌شده ثبت شد.',
        storiesCountSuffix: ' استوری',
        storyHeartSent: '❤️ به استوری واکنش نشان دادید.',
        selfDestructTitle: 'پیام خودتخریب‌شونده',
        selfDestructSub: 'حذف خودکار پس از مشاهده',
        selfDestructTimerLabel: 'تایمر خودتخریب:',
        ttlOff: 'خاموش',
        ttl5s: '۵ ثانیه',
        ttl10s: '۱۰ ثانیه',
        ttl30s: '۳۰ ثانیه',
        ttl60s: '۱ دقیقه',
        ttl5sShort: '۵ث',
        ttl10sShort: '۱۰ث',
        ttl30sShort: '۳۰ث',
        selfDestructPreview: '🔥 پیام خودتخریب‌شونده',
        selfDestructTapReveal: 'برای مشاهده لمس کنید',
        selfDestructWaitingSeen: 'حذف پس از مشاهده',
        selfDestructDestroyedNotice: 'پیام خودتخریب‌شونده محو شد.',
        videoNoteLabel: '🎥 پیام ویدیویی',
        videoNoteCameraError: 'دسترسی به دوربین یا میکروفون رد شد یا دوربین پیدا نشد.',
        videoNoteSending: 'در حال ارسال پیام ویدیویی...',
        videoNoteTooLarge: 'حجم ویدیو زیاد شد. لطفاً ویدیوی کوتاه‌تری ضبط کنید.',
        downloadVideoMenu: 'ذخیره (دانلود) ویدیو',
        videoDownloadedNotice: 'پیام ویدیویی ذخیره (دانلود) شد.',
        videoNoteNoSecondCam: 'دوربین دیگری روی این دستگاه پیدا نشد.',
        holdForVoiceHint: 'برای ضبط ویس نگه دارید • بزنید برای ویدیو',
        holdForVideoHint: 'برای ضبط ویدیو نگه دارید • بزنید برای ویس',
        voiceModeTitle: 'نگه داشتن: ضبط ویس • ضربه: تغییر به ویدیو',
        videoModeTitle: 'نگه داشتن: ضبط ویدیو • ضربه: تغییر به ویس',
        archivedChats: 'گفتگوهای بایگانی‌شده',
        archiveChat: 'بایگانی کردن',
        unarchiveChat: 'خارج کردن از بایگانی',
        chatArchivedNotice: 'گفتگو به بایگانی منتقل شد.',
        chatUnarchivedNotice: 'گفتگو از بایگانی خارج شد.',
        hideArchiveFolder: 'مخفی کردن از لیست اصلی',
        showArchiveFolder: 'نمایش ثابت در لیست اصلی',
        openArchiveFolder: 'باز کردن بایگانی',
        archiveHiddenNotice: 'بخش بایگانی مخفی شد. برای نمایش، دو بار پشت سر هم صفحه را به پایین بکشید.',
        archiveShownNotice: 'بخش بایگانی در لیست اصلی ثابت شد.',
        noArchivedChats: 'هیچ گفتگوی بایگانی‌شده‌ای وجود ندارد.',
        archivedBackLabel: 'بازگشت به گفتگوها',
        storyVideoTab: 'استوری ویدیویی',
        chooseStoryVideo: 'انتخاب ویدیو از گالری',
        recordStoryVideo: 'ضبط با دوربین (تا ۲۰ ثانیه)',
        changeStoryVideo: 'تغییر ویدیو',
        storyVideoCompressing: 'در حال آماده‌سازی و فشرده‌سازی ویدیو...',
        storyVideoTooLarge: 'حجم ویدیو زیاد است. لطفاً ویدیوی کوتاه‌تری (تا ۲۰ ثانیه) انتخاب یا ضبط کنید.',
        storyVideoLabel: '🎬 استوری ویدیویی',
        editProfileShort: 'ویرایش',
        myStoriesTotalLabel: 'کل استوری‌ها',
        myStoriesActiveLabel: 'فعال ۲۴ ساعته',
        myStoriesSectionTitle: 'استوری‌های من',
        addStoryBtn: '+ استوری جدید',
        storyActiveBadge: 'فعال',
        storyArchivedBadge: 'آرشیو',
        noMyStoriesYet: 'هنوز استوری منتشر نکرده‌اید. اولین استوری متنی، تصویری یا ویدیویی خود را بسازید!',
        updateAvailableTitle: 'آپدیت جدید آماده است!',
        updateAvailableSub: 'نسخه جدید میروری منتشر شده است. می‌خواهید همین الان به‌روزرسانی شود؟',
        updateNowBtn: 'آپدیت الان',
        updateLaterBtn: 'بعداً',
        updatingNotice: 'در حال اعمال نسخه جدید...'
    },
    en: {
        pageTitle: 'Mirori | Online Messenger',
        appName: 'Mirori',
        authWelcome: 'Welcome',
        authSubtitle: 'Enter your username and password to continue',
        usernameLabel: 'Username',
        passwordLabel: 'Password',
        authSubmit: 'Sign in to Mirori',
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
        passcodeEnterTitle: 'Enter Mirori Passcode',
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
        multiForwardedNotice: 'Selected messages forwarded.',
        downloadPhotoMenu: 'Download Photo',
        photoDownloadedNotice: 'Photo downloaded.',
        editCaptionMenu: 'Edit / Add Caption',
        emojiTab: 'Emoji',
        stickersTab: 'Stickers',
        spoilerImageToggle: 'Send photo as Spoiler (Hidden)',
        spoilerHiddenPreview: '••• Hidden message',
        spoilerTapToReveal: 'Tap to reveal',
        spoilerModeOn: 'Spoiler mode ON (next message will be hidden)',
        stickerLabel: '✨ Sticker',
        myStory: 'My Story',
        addStory: 'Add Story',
        createStoryTitle: 'Create Story',
        createStorySubtitle: 'Your story will be visible to contacts for 24 hours',
        storyTextTab: 'Text Story',
        storyPhotoTab: 'Photo Story',
        storyTextPlaceholder: 'Write your story...',
        chooseStoryPhoto: 'Choose photo for story',
        publishStoryBtn: 'Publish Story',
        storyReplyPlaceholder: 'Reply to this story...',
        storyPublishedNotice: 'Story published (active for 24 hours).',
        storyDeletedNotice: 'Story deleted.',
        storyViewsSuffix: ' views',
        storyJustNow: 'just now',
        storyReplySent: 'Story reply sent.',
        storyPackReactions: 'Reactions',
        storyPackFun: 'Fun',
        storyPackCute: 'Cute',
        sendAsSpoilerTitle: 'Send as Spoiler (Hidden)',
        sendAsSpoilerSub: 'Message appears blurred until tapped',
        sendNormalTitle: 'Send Normally',
        sendNormalSub: 'Standard message without spoiler',
        scheduleMessageTitle: 'Schedule Message',
        scheduleMessageSub: 'Pick exact date & time to auto-send',
        scheduleModalTitle: 'Schedule Message',
        scheduleModalSubtitle: 'Choose when to send this message',
        schedule5m: 'In 5 min',
        schedule15m: 'In 15 min',
        schedule1h: 'In 1 hour',
        scheduleTomorrow: 'Tomorrow 9 AM',
        scheduleDateTimeLabel: 'Exact Date & Time',
        scheduleAsSpoilerToggle: 'Send as Spoiler (Hidden)',
        scheduleConfirmBtn: 'Schedule',
        scheduledListTitle: 'Scheduled Messages',
        scheduledListSubtitle: 'These messages will be sent automatically on time',
        scheduledBannerSuffix: ' scheduled',
        scheduledBannerTapHint: 'Tap to view, send now, or cancel',
        schedulePastError: 'Please choose a time in the future.',
        scheduleSavedNotice: 'Message scheduled and will be sent automatically.',
        scheduledSentNotice: 'Scheduled message sent.',
        scheduledSendNowBtn: 'Send Now',
        scheduledCancelBtn: 'Cancel',
        noScheduledMsgs: 'No scheduled messages in this chat.',
        storyReplyHeader: 'Replied to story • ',
        repliedToStoryShort: 'Story reply',
        storyViewersTitle: 'Story Viewers',
        noStoryViewsYet: 'No one has viewed this story yet.',
        storyPausedBadge: 'Paused',
        muteChat: 'Mute Notifications',
        unmuteChat: 'Unmute Notifications',
        chatMutedNotice: 'Chat muted.',
        chatUnmutedNotice: 'Chat unmuted.',
        peekNoSeenBadge: 'Preview • No Read Receipt',
        peekOpenChat: 'Open Chat',
        peekMarkAsRead: 'Mark as Read',
        peekMarkedReadNotice: 'Marked as read.',
        storiesCountSuffix: ' Stories',
        storyHeartSent: '❤️ Reacted to story.',
        selfDestructTitle: 'Self-Destructing Message',
        selfDestructSub: 'Auto-deletes after being viewed',
        selfDestructTimerLabel: 'Self-destruct timer:',
        ttlOff: 'Off',
        ttl5s: '5 sec',
        ttl10s: '10 sec',
        ttl30s: '30 sec',
        ttl60s: '1 min',
        ttl5sShort: '5s',
        ttl10sShort: '10s',
        ttl30sShort: '30s',
        selfDestructPreview: '🔥 Self-destructing message',
        selfDestructTapReveal: 'Tap to view',
        selfDestructWaitingSeen: 'Deletes after viewing',
        selfDestructDestroyedNotice: 'Self-destructing message vanished.',
        videoNoteLabel: '🎥 Video message',
        videoNoteCameraError: 'Camera or microphone access was denied or unavailable.',
        videoNoteSending: 'Sending video message...',
        videoNoteTooLarge: 'Video note is too large. Please record a shorter clip.',
        downloadVideoMenu: 'Save Video',
        videoDownloadedNotice: 'Video message saved.',
        videoNoteNoSecondCam: 'No other camera found on this device.',
        holdForVoiceHint: 'Hold to record voice • Tap for video',
        holdForVideoHint: 'Hold to record video • Tap for voice',
        voiceModeTitle: 'Hold: record voice • Tap: switch to video',
        videoModeTitle: 'Hold: record video • Tap: switch to voice',
        archivedChats: 'Archived Chats',
        archiveChat: 'Archive',
        unarchiveChat: 'Unarchive',
        chatArchivedNotice: 'Chat moved to Archived.',
        chatUnarchivedNotice: 'Chat removed from Archived.',
        hideArchiveFolder: 'Hide from chat list',
        showArchiveFolder: 'Pin to chat list',
        openArchiveFolder: 'Open Archived Chats',
        archiveHiddenNotice: 'Archived chats hidden. Pull down twice in a row to reveal.',
        archiveShownNotice: 'Archived chats pinned to chat list.',
        noArchivedChats: 'No archived chats.',
        archivedBackLabel: 'Back to Chats',
        storyVideoTab: 'Video Story',
        chooseStoryVideo: 'Pick Video from Gallery',
        recordStoryVideo: 'Record Camera (up to 20s)',
        changeStoryVideo: 'Change Video',
        storyVideoCompressing: 'Optimizing & compressing video...',
        storyVideoTooLarge: 'Video is too large. Please pick or record a shorter clip (up to 20s).',
        storyVideoLabel: '🎬 Video Story',
        editProfileShort: 'Edit',
        myStoriesTotalLabel: 'Total Stories',
        myStoriesActiveLabel: 'Active 24h',
        myStoriesSectionTitle: 'My Stories',
        addStoryBtn: '+ New Story',
        storyActiveBadge: 'Live',
        storyArchivedBadge: 'Archived',
        noMyStoriesYet: 'You haven\'t posted any stories yet. Share your first text, photo, or video story!',
        updateAvailableTitle: 'New Update Available!',
        updateAvailableSub: 'A new version of Mirori is ready. Would you like to update now?',
        updateNowBtn: 'Update Now',
        updateLaterBtn: 'Later',
        updatingNotice: 'Applying new version...'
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
let messageInput = document.getElementById('message-input');
if (messageInput && messageInput.tagName !== 'TEXTAREA') {
    const upgradedTa = document.createElement('textarea');
    upgradedTa.id = messageInput.id;
    upgradedTa.rows = 1;
    upgradedTa.placeholder = messageInput.placeholder || '';
    upgradedTa.autocomplete = 'off';
    const phKey = messageInput.getAttribute('data-i18n-placeholder');
    if (phKey) upgradedTa.setAttribute('data-i18n-placeholder', phKey);
    const ariaLbl = messageInput.getAttribute('aria-label');
    if (ariaLbl) upgradedTa.setAttribute('aria-label', ariaLbl);
    messageInput.replaceWith(upgradedTa);
    messageInput = upgradedTa;
}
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

const MUTED_CHATS_STORAGE_KEY = 'novaMutedChats';
let mutedChatIds = new Set();
try {
    const rawMuted = JSON.parse(localStorage.getItem(MUTED_CHATS_STORAGE_KEY) || '[]');
    if (Array.isArray(rawMuted)) mutedChatIds = new Set(rawMuted.filter((id) => typeof id === 'string'));
} catch (_) {}

function saveMutedChats() {
    try {
        localStorage.setItem(MUTED_CHATS_STORAGE_KEY, JSON.stringify(Array.from(mutedChatIds)));
    } catch (_) {}
}

function isChatMuted(roomId) {
    return Boolean(roomId && mutedChatIds.has(roomId));
}

function toggleMuteChat(roomId) {
    if (!roomId) return false;
    const nowMuted = !mutedChatIds.has(roomId);
    if (nowMuted) {
        mutedChatIds.add(roomId);
    } else {
        mutedChatIds.delete(roomId);
    }
    saveMutedChats();
    renderUsersList(searchChatInput?.value || '');
    showChatNotice(nowMuted ? t('chatMutedNotice') : t('chatUnmutedNotice'), true, 2200);
    return nowMuted;
}

const ARCHIVED_CHATS_STORAGE_KEY = 'novaArchivedChats';
const ARCHIVE_HIDDEN_STORAGE_KEY = 'novaArchiveHidden';
let archivedChatIds = new Set();
let archiveFolderHidden = false;
let archiveFolderPulledVisible = false;
let archivedViewOpen = false;
let archiveFolderMenuEl = null;
let archiveFolderMenuCloseTimer = null;

try {
    const rawArchived = JSON.parse(localStorage.getItem(ARCHIVED_CHATS_STORAGE_KEY) || '[]');
    if (Array.isArray(rawArchived)) {
        archivedChatIds = new Set(rawArchived.filter((id) => typeof id === 'string' && !id.startsWith('saved_')));
    }
    archiveFolderHidden = localStorage.getItem(ARCHIVE_HIDDEN_STORAGE_KEY) === '1';
} catch (_) {}

function saveArchivedChats() {
    try {
        localStorage.setItem(ARCHIVED_CHATS_STORAGE_KEY, JSON.stringify(Array.from(archivedChatIds)));
    } catch (_) {}
}

function isChatArchived(roomId) {
    return Boolean(roomId && !isSavedRoom(roomId) && archivedChatIds.has(roomId));
}

function hasAnyArchivedChats() {
    if (!currentUser || archivedChatIds.size === 0) return false;
    for (const gid of Object.keys(userGroupsMap || {})) {
        if (groupDetailsMap[gid] && archivedChatIds.has(gid)) return true;
    }
    for (const c of Object.values(contactsMap || {})) {
        if (c && c.uid && c.uid !== currentUser.uid) {
            const rid = getPrivateRoomId(currentUser.uid, c.uid);
            if (archivedChatIds.has(rid)) return true;
        }
    }
    return false;
}

let sidebarPrimaryLayerEl = null;
let archivedViewPanelEl = null;
let archivedViewScrimEl = null;
let archivedListEl = null;
let archiveAnimTimer = null;
let archiveRevealTimer = null;

function markArchiveAnimating(durationMs = 400) {
    markAppAnimating(durationMs);
    document.body.classList.add('archive-animating');
    if (archiveAnimTimer) clearTimeout(archiveAnimTimer);
    archiveAnimTimer = setTimeout(() => {
        archiveAnimTimer = null;
        document.body.classList.remove('archive-animating');
    }, durationMs);
}

function getSortedArchivedEntries() {
    if (!currentUser) return { groups: [], contacts: [] };
    const groups = Object.keys(userGroupsMap)
        .map((gid) => groupDetailsMap[gid])
        .filter((g) => g && g.id && g.name && isChatArchived(g.id))
        .sort((a, b) => {
            const pinDiff = Number(isChatPinned(b.id)) - Number(isChatPinned(a.id));
            if (pinDiff !== 0) return pinDiff;
            return (Number(b.updatedAt) || 0) - (Number(a.updatedAt) || 0);
        });

    const contacts = Object.values(contactsMap)
        .filter((c) => c && c.uid && c.key && c.username && c.uid !== currentUser.uid && isChatArchived(getPrivateRoomId(currentUser.uid, c.uid)))
        .map((c) => {
            const live = contactProfilesMap[c.key];
            return {
                ...c,
                username: live?.username || c.username,
                displayName: live?.displayName || '',
                bio: live?.bio || '',
                avatar: live?.avatar || '',
                avatarColor: live?.avatarColor || 'default',
                online: live?.online === true,
                lastSeen: live?.lastSeen ?? null,
                updatedAt: typeof c.updatedAt === 'number' ? c.updatedAt : 0,
                unreadCount: typeof c.unreadCount === 'number' ? c.unreadCount : 0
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

    return { groups, contacts };
}

function attachArchivedPanelSwipeBack(panelEl, sidebarEl) {
    if (!panelEl || !sidebarEl) return;
    let tracking = false;
    let decided = false;
    let isSwiping = false;
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let currentDx = 0;

    panelEl.addEventListener('touchstart', (e) => {
        if (!archivedViewOpen || e.touches.length !== 1) return;
        if (chatScreen && chatScreen.classList.contains('mobile-chat-open')) return;
        const touch = e.touches[0];
        const ltr = isEnglish();
        const w = panelEl.offsetWidth || window.innerWidth;
        if (ltr ? touch.clientX > w * 0.48 : touch.clientX < w * 0.52) return;
        tracking = true;
        decided = false;
        isSwiping = false;
        startX = touch.clientX;
        startY = touch.clientY;
        startTime = Date.now();
        currentDx = 0;
    }, { passive: true });

    panelEl.addEventListener('touchmove', (e) => {
        if (!tracking || e.touches.length !== 1) return;
        const touch = e.touches[0];
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;

        if (!decided) {
            if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
            decided = true;
            const ltr = isEnglish();
            const validDir = ltr ? dx > 6 : dx < -6;
            if (validDir && Math.abs(dx) > Math.abs(dy) * 1.15) {
                isSwiping = true;
                sidebarEl.classList.add('archive-swiping');
                document.body.classList.add('archive-animating');
            } else {
                tracking = false;
                return;
            }
        }

        if (!isSwiping) return;
        if (e.cancelable) e.preventDefault();

        const ltr = isEnglish();
        const width = Math.max(1, panelEl.offsetWidth || window.innerWidth);
        currentDx = ltr ? Math.min(width, Math.max(0, dx)) : Math.max(-width, Math.min(0, dx));
        const progress = Math.abs(currentDx) / width;
        const primaryScale = 0.97 + progress * 0.03;

        panelEl.style.transform = `translate3d(${currentDx}px, 0, 0)`;
        if (sidebarPrimaryLayerEl) {
            sidebarPrimaryLayerEl.style.transform = `translate3d(${(ltr ? -1 : 1) * (1 - progress) * 22}%, 0, 0) scale(${primaryScale.toFixed(4)})`;
        }
        if (archivedViewScrimEl) {
            archivedViewScrimEl.style.opacity = String(Math.max(0, 1 - progress));
        }
    }, { passive: false });

    const finishSwipe = () => {
        if (!tracking) return;
        tracking = false;
        if (!isSwiping) return;
        isSwiping = false;

        const width = Math.max(1, panelEl.offsetWidth || window.innerWidth);
        const progress = Math.abs(currentDx) / width;
        const elapsed = Math.max(1, Date.now() - startTime);
        const velocity = Math.abs(currentDx) / elapsed;

        sidebarEl.classList.remove('archive-swiping');
        panelEl.style.transform = '';
        if (sidebarPrimaryLayerEl) sidebarPrimaryLayerEl.style.transform = '';
        if (archivedViewScrimEl) archivedViewScrimEl.style.opacity = '';

        if (progress > 0.28 || (progress > 0.12 && velocity > 0.42)) {
            closeArchivedChatsView();
        } else {
            markArchiveAnimating(300);
        }
    };

    panelEl.addEventListener('touchend', finishSwipe, { passive: true });
    panelEl.addEventListener('touchcancel', finishSwipe, { passive: true });
}

function ensureArchivedViewPanel() {
    const sidebarEl = document.getElementById('sidebar');
    if (!sidebarEl) return null;
    if (archivedViewPanelEl && archivedViewPanelEl.isConnected) return archivedViewPanelEl;

    // یکپارچه‌سازی تمام بخش‌های لیست اصلی (هدر، استوری، عنوان و چت‌ها) در یک لایه GPU واحد
    // تا هنگام ورود به آرشیو همه همزمان و دقیقاً مثل ورود به صفحه چت حرکت کنند
    if (!sidebarPrimaryLayerEl || !sidebarPrimaryLayerEl.isConnected) {
        const primaryLayer = document.createElement('div');
        primaryLayer.className = 'sidebar-primary-layer';
        const existingChildren = Array.from(sidebarEl.childNodes);
        existingChildren.forEach((node) => {
            if (node === archivedViewPanelEl || node === archivedViewScrimEl) return;
            primaryLayer.appendChild(node);
        });
        sidebarEl.appendChild(primaryLayer);
        sidebarPrimaryLayerEl = primaryLayer;
    }

    const scrim = document.createElement('div');
    scrim.className = 'archived-view-scrim';
    scrim.setAttribute('aria-hidden', 'true');
    sidebarEl.appendChild(scrim);
    archivedViewScrimEl = scrim;

    const panel = document.createElement('div');
    panel.id = 'archived-view-panel';
    panel.className = 'archived-view-panel';

    const header = document.createElement('div');
    header.className = 'archived-panel-header';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'icon-btn archived-view-back-btn';
    backBtn.id = 'archived-view-back-btn';
    backBtn.title = t('archivedBackLabel');
    backBtn.setAttribute('aria-label', t('archivedBackLabel'));
    backBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';
    backBtn.addEventListener('click', () => closeArchivedChatsView());

    const titleWrap = document.createElement('div');
    titleWrap.className = 'archived-view-title-wrap';
    const titleEl = document.createElement('span');
    titleEl.className = 'archived-view-title';
    titleEl.id = 'archived-view-title';
    titleEl.textContent = t('archivedChats');
    const countEl = document.createElement('span');
    countEl.className = 'archived-view-count';
    countEl.id = 'archived-view-count';
    titleWrap.append(titleEl, countEl);

    header.append(backBtn, titleWrap);

    const listEl = document.createElement('div');
    listEl.id = 'archived-chat-list';
    listEl.className = 'chat-list archived-panel-list';

    panel.append(header, listEl);
    sidebarEl.appendChild(panel);

    archivedViewPanelEl = panel;
    archivedListEl = listEl;

    if (typeof attachPeekGestureToList === 'function') attachPeekGestureToList(listEl);
    if (typeof attachTouchGlowToList === 'function') attachTouchGlowToList(listEl);
    attachArchivedPanelSwipeBack(panel, sidebarEl);

    return panel;
}

function renderArchivedViewList() {
    if (!currentUser) return;
    ensureArchivedViewPanel();
    if (!archivedListEl) return;

    const { groups, contacts } = getSortedArchivedEntries();
    const total = groups.length + contacts.length;

    const titleEl = document.getElementById('archived-view-title');
    const countEl = document.getElementById('archived-view-count');
    const backBtn = document.getElementById('archived-view-back-btn');
    if (titleEl) titleEl.textContent = t('archivedChats');
    if (countEl) countEl.textContent = formatNum(total);
    if (backBtn) {
        backBtn.title = t('archivedBackLabel');
        backBtn.setAttribute('aria-label', t('archivedBackLabel'));
    }

    const frag = document.createDocumentFragment();
    if (total === 0) {
        frag.appendChild(createSearchHintElement(t('noArchivedChats')));
    } else {
        groups.forEach((group) => frag.appendChild(createGroupChatListItem(group)));
        contacts.forEach((user) => frag.appendChild(createContactChatListItem(user)));
    }
    archivedListEl.replaceChildren(frag);
}

function toggleArchiveChat(roomId) {
    if (!roomId || isSavedRoom(roomId)) return false;
    const nowArchived = !archivedChatIds.has(roomId);
    if (nowArchived) {
        archivedChatIds.add(roomId);
    } else {
        archivedChatIds.delete(roomId);
    }
    saveArchivedChats();
    renderUsersList(searchChatInput?.value || '');
    if (!nowArchived && archivedViewOpen && !hasAnyArchivedChats()) {
        closeArchivedChatsView();
    } else if (archivedViewOpen) {
        renderArchivedViewList();
    }
    showChatNotice(nowArchived ? t('chatArchivedNotice') : t('chatUnarchivedNotice'), true, 2400);
    return nowArchived;
}

function setArchiveFolderHidden(hidden) {
    archiveFolderHidden = Boolean(hidden);
    archiveFolderPulledVisible = false;
    try {
        localStorage.setItem(ARCHIVE_HIDDEN_STORAGE_KEY, archiveFolderHidden ? '1' : '0');
    } catch (_) {}
    renderUsersList(searchChatInput?.value || '');
    showChatNotice(archiveFolderHidden ? t('archiveHiddenNotice') : t('archiveShownNotice'), true, 3000);
}

function setArchiveFolderPulledVisible(visible) {
    const next = Boolean(visible);
    if (archiveFolderPulledVisible === next) return;
    archiveFolderPulledVisible = next;
    const row = chatListEl?.querySelector('.archive-folder-item');
    if (!row || !archiveFolderHidden) {
        renderUsersList(searchChatInput?.value || '');
        return;
    }

    if (archiveRevealTimer) {
        clearTimeout(archiveRevealTimer);
        archiveRevealTimer = null;
    }
    chatListEl.classList.remove('archive-reveal-prep', 'archive-reveal-run');

    if (next) {
        // انیمیشن خالص GPU (FLIP) بدون هیچ Reflow فریم‌به‌فریم => صفر لگ هنگام بیرون آمدن بایگانی
        markArchiveAnimating(360);
        const anchorItem = row.nextElementSibling;
        const firstTop = anchorItem ? anchorItem.getBoundingClientRect().top : 0;

        row.classList.remove('is-hidden-archive');
        row.classList.add('is-pulled-open');

        const lastTop = anchorItem ? anchorItem.getBoundingClientRect().top : 0;
        const dy = Math.round(firstTop - lastTop);

        if (anchorItem && Math.abs(dy) > 2) {
            chatListEl.style.setProperty('--arch-dy', `${dy}px`);
            chatListEl.classList.add('archive-reveal-prep');
            void chatListEl.offsetHeight;
            requestAnimationFrame(() => {
                chatListEl.classList.remove('archive-reveal-prep');
                chatListEl.classList.add('archive-reveal-run');
                archiveRevealTimer = setTimeout(() => {
                    archiveRevealTimer = null;
                    chatListEl.classList.remove('archive-reveal-run');
                    chatListEl.style.removeProperty('--arch-dy');
                }, 310);
            });
        }
    } else {
        row.classList.add('is-hidden-archive');
        row.classList.remove('is-pulled-open');
    }
}

function openArchivedChatsView() {
    if (archivedViewOpen || !currentUser) return;
    const sidebarEl = document.getElementById('sidebar');
    if (!sidebarEl) return;

    ensureArchivedViewPanel();
    renderArchivedViewList();
    if (archivedListEl) archivedListEl.scrollTop = 0;

    archivedViewOpen = true;
    markArchiveAnimating(420);
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            if (!archivedViewOpen || !currentUser) return;
            sidebarEl.classList.add('is-archived-open');
        });
    });

    // مخفی کردن مجدد ردیف آرشیو پس از پایان کامل اسلاید تا لیست زیرین هیچ پرشی نداشته باشد
    if (archiveFolderHidden && archiveFolderPulledVisible) {
        setTimeout(() => {
            if (!archivedViewOpen) return;
            archiveFolderPulledVisible = false;
            const row = chatListEl?.querySelector('.archive-folder-item');
            if (row) {
                row.classList.add('is-hidden-archive');
                row.classList.remove('is-pulled-open');
            }
        }, 380);
    }

    pushOverlayHistory('archived-view');
}

function closeArchivedChatsView(instant = false) {
    const sidebarEl = document.getElementById('sidebar');
    const wasOpen = archivedViewOpen || Boolean(sidebarEl && sidebarEl.classList.contains('is-archived-open'));
    archivedViewOpen = false;
    if (!sidebarEl || !wasOpen) return;

    if (instant) {
        sidebarEl.classList.add('no-archive-transition');
        sidebarEl.classList.remove('is-archived-open');
        void sidebarEl.offsetHeight;
        sidebarEl.classList.remove('no-archive-transition');
    } else {
        markArchiveAnimating(400);
        sidebarEl.classList.remove('is-archived-open');
    }

    popOverlayHistoryIfManual(instant);
}

function createArchiveIconSvg(size = 18) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<polyline points="21 8 21 21 3 21 3 8"></polyline><rect x="1" y="3" width="22" height="5" rx="1"></rect><line x1="10" y1="12" x2="14" y2="12"></line>';
    return svg;
}

function ensureArchiveFolderMenuOverlay() {
    if (archiveFolderMenuEl && archiveFolderMenuEl.isConnected) return archiveFolderMenuEl;
    const overlay = document.createElement('div');
    overlay.id = 'archive-options-overlay';
    overlay.className = 'archive-options-overlay hidden';
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeArchiveFolderMenu();
    });

    const card = document.createElement('div');
    card.className = 'archive-options-card';
    card.id = 'archive-options-card';
    card.addEventListener('click', (e) => e.stopPropagation());

    overlay.appendChild(card);
    document.body.appendChild(overlay);
    archiveFolderMenuEl = overlay;
    return overlay;
}

function openArchiveFolderMenu() {
    if (!currentUser || !hasAnyArchivedChats()) return;
    const overlay = ensureArchiveFolderMenuOverlay();
    const card = document.getElementById('archive-options-card');
    if (!overlay || !card) return;

    if (archiveFolderMenuCloseTimer) {
        clearTimeout(archiveFolderMenuCloseTimer);
        archiveFolderMenuCloseTimer = null;
    }

    card.textContent = '';

    const head = document.createElement('div');
    head.className = 'archive-options-head';
    const av = document.createElement('div');
    av.className = 'avatar archive-folder-avatar';
    av.appendChild(createArchiveIconSvg(19));
    const title = document.createElement('span');
    title.className = 'archive-options-title';
    title.textContent = t('archivedChats');
    head.append(av, title);
    card.appendChild(head);

    const addOption = (iconType, label, onClick) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chat-peek-action';
        const txt = document.createElement('span');
        txt.textContent = label;
        btn.append(createPeekActionIcon(iconType), txt);
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            onClick();
        });
        card.appendChild(btn);
    };

    addOption('open', t('openArchiveFolder'), () => {
        closeArchiveFolderMenu(true);
        openArchivedChatsView();
    });

    addOption(archiveFolderHidden ? 'eye' : 'eye-off', archiveFolderHidden ? t('showArchiveFolder') : t('hideArchiveFolder'), () => {
        closeArchiveFolderMenu(true);
        setArchiveFolderHidden(!archiveFolderHidden);
    });

    const wasHidden = overlay.classList.contains('hidden');
    overlay.classList.remove('is-closing');
    markAppAnimating(300);
    overlay.classList.remove('hidden');
    if (wasHidden) pushOverlayHistory('archive-menu');
}

function closeArchiveFolderMenu(instant = false) {
    if (!archiveFolderMenuEl) return;
    const wasOpen = !archiveFolderMenuEl.classList.contains('hidden') && !archiveFolderMenuEl.classList.contains('is-closing');
    if (!wasOpen && !instant) return;

    if (archiveFolderMenuCloseTimer) {
        clearTimeout(archiveFolderMenuCloseTimer);
        archiveFolderMenuCloseTimer = null;
    }

    if (instant) {
        archiveFolderMenuEl.classList.remove('is-closing');
        archiveFolderMenuEl.classList.add('hidden');
    } else {
        archiveFolderMenuEl.classList.add('is-closing');
        archiveFolderMenuCloseTimer = setTimeout(() => {
            archiveFolderMenuCloseTimer = null;
            archiveFolderMenuEl.classList.add('hidden');
            archiveFolderMenuEl.classList.remove('is-closing');
        }, 200);
    }

    if (wasOpen) popOverlayHistoryIfManual(instant);
}

function createMuteIconSvg(size = 13) {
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
    svg.setAttribute('class', 'chat-muted-icon');
    svg.setAttribute('aria-hidden', 'true');
    const p1 = document.createElementNS(svgNS, 'path');
    p1.setAttribute('d', 'M13.73 21a2 2 0 0 1-3.46 0');
    const p2 = document.createElementNS(svgNS, 'path');
    p2.setAttribute('d', 'M18.63 13A17.89 17.89 0 0 1 18 8');
    const p3 = document.createElementNS(svgNS, 'path');
    p3.setAttribute('d', 'M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14');
    const p4 = document.createElementNS(svgNS, 'path');
    p4.setAttribute('d', 'M18 8a6 6 0 0 0-9.33-5');
    const l1 = document.createElementNS(svgNS, 'line');
    l1.setAttribute('x1', '1');
    l1.setAttribute('y1', '1');
    l1.setAttribute('x2', '23');
    l1.setAttribute('y2', '23');
    svg.append(p1, p2, p3, p4, l1);
    return svg;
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
let unsubscribeServerOffset = null;
let serverTimeOffsetMs = 0;
function getServerNow() { return Date.now() + (Number(serverTimeOffsetMs) || 0); }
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
let groupReadStatusMap = {};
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
    const isSilkySheet = el.id === 'settings-modal' || el.id === 'story-create-modal' || el.id === 'my-profile-view-modal';
    const openMs = isSilkySheet ? 490 : 380;
    markAppAnimating(openMs);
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
    const isSilkySheet = el.id === 'settings-modal' || el.id === 'story-create-modal' || el.id === 'my-profile-view-modal';
    const closeMs = isSilkySheet ? 580 : 320;
    markAppAnimating(closeMs + 40);
    el.classList.add('is-closing');
    const timer = setTimeout(() => {
        el.classList.add('hidden');
        el.classList.remove('is-closing');
        modalCloseTimers.delete(el);
        if (onDone) onDone();
    }, closeMs);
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
        name.textContent = t('savedMessages');
        const sub = document.createElement('span');
        sub.className = 'forward-item-sub';
        sub.textContent = t('savedMessagesSub');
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
        sub.textContent = t('privateGroup');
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


// ==================== موتور ضبط صدای شفاف استودیویی (مشابه تلگرام — بدون افت کیفیت حالت تماس) ====================
const TELEGRAM_CLEAN_AUDIO_CONSTRAINTS = {
    echoCancellation: false,
    noiseSuppression: false,
    autoGainControl: false,
    sampleRate: { ideal: 48000 },
    sampleSize: { ideal: 16 },
    channelCount: { ideal: 1 }
};

function createStudioProcessedAudioPipeline(rawStream) {
    if (!rawStream || rawStream.getAudioTracks().length === 0) return null;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;

        const ctx = new AudioCtx({ sampleRate: 48000 });
        if (ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
        }

        const source = ctx.createMediaStreamSource(rawStream);

        // حذف نویز بم، باد و لرزش دست زیر ۷۵ هرتز بدون آسیب به گرمای صدا
        const highPass = ctx.createBiquadFilter();
        highPass.type = 'highpass';
        highPass.frequency.value = 75;
        highPass.Q.value = 0.7;

        // شفاف‌سازی ملایم فرکانس گفتار انسان (حس شفافیت ویس‌های تلگرام)
        const presence = ctx.createBiquadFilter();
        presence.type = 'peaking';
        presence.frequency.value = 3200;
        presence.Q.value = 0.9;
        presence.gain.value = 2.4;

        // کمپرسور نرم برای یکدست شدن بلندی صدا بدون دیستورشن یا پمپاژ
        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.value = -18;
        compressor.knee.value = 18;
        compressor.ratio.value = 3.2;
        compressor.attack.value = 0.008;
        compressor.release.value = 0.16;

        // تقویت ملایم خروجی برای صدای پرحجم و واضح
        const gainNode = ctx.createGain();
        gainNode.gain.value = 1.32;

        const destination = ctx.createMediaStreamDestination();

        source.connect(highPass);
        highPass.connect(presence);
        presence.connect(compressor);
        compressor.connect(gainNode);
        gainNode.connect(destination);

        return {
            stream: destination.stream,
            cleanup() {
                try { source.disconnect(); } catch (_) {}
                try { highPass.disconnect(); } catch (_) {}
                try { presence.disconnect(); } catch (_) {}
                try { compressor.disconnect(); } catch (_) {}
                try { gainNode.disconnect(); } catch (_) {}
                try { ctx.close(); } catch (_) {}
            }
        };
    } catch (_) {
        return null;
    }
}

let voiceAudioPipeline = null;
let videoNoteAudioPipeline = null;

function stopVoiceStreamTracks() {
    if (voiceTimerInterval) {
        clearInterval(voiceTimerInterval);
        voiceTimerInterval = null;
    }
    if (voiceAudioPipeline) {
        voiceAudioPipeline.cleanup();
        voiceAudioPipeline = null;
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
        try {
            voiceStream = await navigator.mediaDevices.getUserMedia({
                audio: TELEGRAM_CLEAN_AUDIO_CONSTRAINTS
            });
        } catch (_) {
            voiceStream = await navigator.mediaDevices.getUserMedia({
                audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
            });
        }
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

    voiceAudioPipeline = createStudioProcessedAudioPipeline(voiceStream);
    const streamToRecord = voiceAudioPipeline?.stream || voiceStream;

    const mimeType = getSupportedAudioMimeType();
    try {
        const options = mimeType
            ? { mimeType, audioBitsPerSecond: 128000 }
            : { audioBitsPerSecond: 128000 };
        mediaRecorder = new MediaRecorder(streamToRecord, options);
    } catch (_) {
        try {
            mediaRecorder = new MediaRecorder(streamToRecord);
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
                    if (activeRoomId === groupId) {
                        updateActiveHeaderStatus();
                        renderPinnedBanner();
                        updateSentMessagesReadState();
                    }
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
        sendPushToUids(memberUids, group.name || 'گروه میروری', `${senderLabel}: ${cleanPreview}`, groupId);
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
    closeStoryCreateModal(true);
    closeStoryViewer(true);
    closeSendOptionsMenu(true);
    closeScheduleModal(true);
    closeScheduledListModal(true);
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

function downloadImageDataUrl(dataUrl, prefix = 'nova-photo') {
    if (!isValidImageDataUrl(dataUrl)) return;
    try {
        const mimeMatch = dataUrl.match(/^data:(image\/[a-z0-9.+-]+);base64,/i);
        const mime = mimeMatch ? mimeMatch[1].toLowerCase() : 'image/jpeg';
        let ext = mime.split('/')[1] || 'jpg';
        if (ext === 'jpeg') ext = 'jpg';

        const base64Data = dataUrl.split(',')[1] || '';
        const binaryStr = atob(base64Data);
        const bytes = new Uint8Array(binaryStr.length);
        for (let i = 0; i < binaryStr.length; i += 1) {
            bytes[i] = binaryStr.charCodeAt(i);
        }

        const blob = new Blob([bytes], { type: mime });
        const blobUrl = URL.createObjectURL(blob);
        const now = new Date();
        const stamp = [
            now.getFullYear(),
            String(now.getMonth() + 1).padStart(2, '0'),
            String(now.getDate()).padStart(2, '0'),
            '-',
            String(now.getHours()).padStart(2, '0'),
            String(now.getMinutes()).padStart(2, '0'),
            String(now.getSeconds()).padStart(2, '0')
        ].join('');

        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `${prefix}-${stamp}.${ext}`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
        showChatNotice(t('photoDownloadedNotice'), true, 2200);
    } catch (err) {
        console.error('Download photo error:', err);
        showChatNotice('خطا در دانلود تصویر.');
    }
}

function ensureLightboxDownloadButton() {
    if (!lightboxEl) return null;
    let dlBtn = lightboxEl.querySelector('.lightbox-download');
    if (!dlBtn) {
        dlBtn = document.createElement('button');
        dlBtn.type = 'button';
        dlBtn.className = 'lightbox-download';
        dlBtn.setAttribute('aria-label', t('downloadPhotoMenu'));
        dlBtn.title = t('downloadPhotoMenu');
        dlBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>';
        dlBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (lightboxImgEl?.src && isValidImageDataUrl(lightboxImgEl.src)) {
                downloadImageDataUrl(lightboxImgEl.src);
            }
        });
        lightboxEl.appendChild(dlBtn);
    } else {
        dlBtn.title = t('downloadPhotoMenu');
        dlBtn.setAttribute('aria-label', t('downloadPhotoMenu'));
    }
    return dlBtn;
}

function openImageLightbox(src) {
    if (!lightboxEl || !lightboxImgEl || !isValidImageDataUrl(src)) return;
    const wasHidden = lightboxEl.classList.contains('hidden');
    resetLightboxZoom();
    ensureLightboxDownloadButton();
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
    } else if (type === 'download') {
        const p1 = document.createElementNS(svgNS, 'path');
        p1.setAttribute('d', 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4');
        const p2 = document.createElementNS(svgNS, 'polyline');
        p2.setAttribute('points', '7 10 12 15 17 10');
        const l1 = document.createElementNS(svgNS, 'line');
        l1.setAttribute('x1', '12');
        l1.setAttribute('y1', '15');
        l1.setAttribute('x2', '12');
        l1.setAttribute('y2', '3');
        svg.append(p1, p2, l1);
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
    const hasImage = isValidImageDataUrl(msg.image);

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

    const isSelfDestructMsg = extractMessageTtl(msg.text) > 0;
    const isVideoNoteMsg = isVideoNoteMessage(msg);
    const cleanHasText = Boolean(hasText && stripSpoilerImageMarker(msg.text).trim().length > 0 && !isVideoNoteMsg);

    // گزینه‌های منو
    if (hasImage && !isSelfDestructMsg) {
        menu.appendChild(createMenuOptionButton('download', t('downloadPhotoMenu'), () => downloadImageDataUrl(msg.image)));
    }
    if (isVideoNoteMsg && !isSelfDestructMsg) {
        const vnMeta = parseVideoNoteMeta(msg);
        menu.appendChild(createMenuOptionButton('download', t('downloadVideoMenu'), () => downloadVideoNoteDataUrl(msg.audio, vnMeta?.mime)));
    }
    menu.appendChild(createMenuOptionButton('reply', t('replyMenu'), () => startReplyMessage(msgId)));
    if (cleanHasText && !hasImage && !isSelfDestructMsg) {
        menu.appendChild(createMenuOptionButton('copy', t('copyMenu'), () => copyMessageText(msgId)));
    }
    if (!isSelfDestructMsg) {
        menu.appendChild(createMenuOptionButton('forward', t('forwardMenu'), () => openForwardModal(msgId)));
    }

    if (canPinInCurrentRoom() && !isSelfDestructMsg) {
        menu.appendChild(createMenuOptionButton('pin', t('pinMenu'), () => pinMessage(msgId)));
    }

    menu.appendChild(createMenuOptionButton('select', t('selectMenu'), () => enterMultiSelectMode(msgId)));

    if (isMine && !isSelfDestructMsg && !isVideoNoteMsg && (cleanHasText || hasImage)) {
        const editLabel = hasImage && !cleanHasText ? t('editCaptionMenu') : t('editMenu');
        menu.appendChild(createMenuOptionButton('edit', editLabel, () => startEditMessage(msgId)));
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
    if (!currentUser || !firebaseReady) return;
    if (document.visibilityState !== 'visible') return;
    if (isPrivateRoom(activeRoomId) && activeTargetUser) {
        fb.set(fb.ref(db, `readStatus/${activeRoomId}/${currentUser.uid}`), fb.serverTimestamp()).catch(() => {});
        clearUnreadCountForContact(activeTargetUser.key);
    } else if (isGroupRoom(activeRoomId)) {
        const roomId = activeRoomId;
        fb.set(fb.ref(db, `readStatus/${roomId}/${currentUser.uid}`), fb.serverTimestamp()).catch(() => {});
        fb.update(fb.ref(db, `groups/${roomId}/members/${currentUser.uid}`), {
            lastRead: fb.serverTimestamp()
        }).catch(() => {});
    }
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

function getGroupMessageSeenUids(msg) {
    if (!currentUser || !isGroupRoom(activeRoomId) || !msg || typeof msg.timestamp !== 'number') return [];
    const seenSet = new Set();
    const msgTs = msg.timestamp - 1500;

    Object.entries(groupReadStatusMap || {}).forEach(([uid, ts]) => {
        if (uid && uid !== currentUser.uid && typeof ts === 'number' && ts >= msgTs) {
            seenSet.add(uid);
        }
    });

    const membersObj = groupDetailsMap[activeRoomId]?.members;
    if (membersObj && typeof membersObj === 'object') {
        Object.entries(membersObj).forEach(([uid, member]) => {
            const ts = member && typeof member.lastRead === 'number' ? member.lastRead : 0;
            if (uid && uid !== currentUser.uid && ts >= msgTs) {
                seenSet.add(uid);
            }
        });
    }

    return Array.from(seenSet);
}

function getGroupMessageSeenNames(seenUids) {
    const membersObj = groupDetailsMap[activeRoomId]?.members || {};
    return seenUids.map((uid) => {
        const m = membersObj[uid];
        if (m && m.key) {
            const prof = contactProfilesMap[m.key] || senderProfilesCache.get(m.key);
            if (prof) return getUserDisplayLabel(prof);
        }
        if (m && m.username) return `@${m.username}`;
        return isEnglish() ? 'Member' : 'عضو گروه';
    });
}

function applyCheckmarkState(checkEl, msg) {
    if (!checkEl) return;
    checkEl.classList.remove('seen', 'pending', 'failed', 'group-seen');
    checkEl.onclick = null;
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

    if (isGroupRoom(activeRoomId)) {
        const seenUids = getGroupMessageSeenUids(msg);
        const seenCount = seenUids.length;
        if (seenCount > 0) {
            const names = getGroupMessageSeenNames(seenUids);
            const label = isEnglish()
                ? `Seen by ${seenCount}: ${names.join(', ')}`
                : `دیده شده توسط ${formatNum(seenCount)} نفر: ${names.join('، ')}`;
            checkEl.textContent = `✓✓ ${formatNum(seenCount)}`;
            checkEl.classList.add('seen', 'group-seen');
            checkEl.title = label;
            checkEl.onclick = (e) => {
                e.stopPropagation();
                showChatNotice(label, true, 3200);
            };
        } else {
            checkEl.textContent = '✓';
            checkEl.title = t('sent');
        }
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
        const ttl = extractMessageTtl(msg.text);
        if (ttl > 0 && !isSavedRoom(activeRoomId)) {
            maybeStartSenderSelfDestructCountdown(msgId, msg, ttl);
        }
    });
}

function startEditMessage(msgId) {
    const msg = messagesData.get(msgId);
    const hasEditableContent = msg && (typeof msg.text === 'string' || isValidImageDataUrl(msg.image));
    if (!hasEditableContent || !currentUser || msg.senderUid !== currentUser.uid) return;

    if (replyingToMessage) {
        cancelReplyMessage();
    }

    if (editingMessageId && messageElements.has(editingMessageId)) {
        messageElements.get(editingMessageId).classList.remove('editing-active');
    }

    editingMessageId = msgId;
    const msgEl = messageElements.get(msgId);
    if (msgEl) msgEl.classList.add('editing-active');

    const currentText = typeof msg.text === 'string' ? stripSpoilerImageMarker(msg.text) : '';
    if (editBannerPreviewEl) editBannerPreviewEl.textContent = currentText || t('photoLabel');
    if (editBannerEl) editBannerEl.classList.remove('hidden');
    updateComposerActionButton();

    messageInput.value = currentText;
    autoResizeMessageInput();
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
    updateComposerActionButton();

    messageInput.value = '';
    autoResizeMessageInput();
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
    const deletedMsg = messagesData.get(msgId);
    const wasUnreadByTarget = Boolean(
        isPrivateRoom(roomAtDelete) &&
        targetAtDelete &&
        deletedMsg &&
        deletedMsg.senderUid === currentUser.uid &&
        (typeof deletedMsg.timestamp !== 'number' || deletedMsg.timestamp > targetLastReadTs)
    );
    const latestEntry = getLatestMessageEntry();
    const isDeletingLatest = Boolean(latestEntry && latestEntry[0] === msgId);
    if (confirmDeleteBtnEl) confirmDeleteBtnEl.disabled = true;

    try {
        await fb.remove(fb.ref(db, `messages/${roomAtDelete}/${msgId}`));
        if (wasUnreadByTarget) {
            await decrementTargetUnreadCount(targetAtDelete, 1);
        }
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

let lastConnectionOnline = false;

function setMyConnectionIndicator(isOnline) {
    lastConnectionOnline = Boolean(isOnline);
    if (!myStatusEl) return;
    myStatusEl.textContent = lastConnectionOnline ? t('onlineDot') : t('connectingDot');
    myStatusEl.style.color = lastConnectionOnline ? '#10b981' : '#f59e0b';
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
    stopActiveVideoNotePlayback();
    clearAllSelfDestructTimers();
    closeOpenMessageMenu();
    messageElements.clear();
    messagesData.clear();
    roomReactionsMap = {};
    targetLastReadTs = 0;
    groupReadStatusMap = {};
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
    if (unsubscribeServerOffset) {
        unsubscribeServerOffset();
        unsubscribeServerOffset = null;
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
    clearStoriesListeners();
    stopScheduledMessagesTicker();
    activeRoomToken += 1;
    searchRequestToken += 1;
}

function resetToAuthScreen() {
    stopMyTypingStatus();
    cancelVoiceRecording();
    cancelVideoNoteRecording();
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
    if (typeof closeMyProfileModal === 'function') closeMyProfileModal(true);
    closeSettingsModal(true);
    closeViewProfileModal();
    closeGroupModal();
    closeGroupInfoModal();
    closeEditGroupModal();
    if (typeof closeChatPeek === 'function') closeChatPeek(true);
    closeArchiveFolderMenu(true);
    closeArchivedChatsView(true);
    archiveFolderPulledVisible = false;
    if (typeof closeStoryViewersSheet === 'function') closeStoryViewersSheet(true);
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
    updateComposerActionButton();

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
    unsubscribeServerOffset = fb.onValue(
        fb.ref(db, '.info/serverTimeOffset'),
        (snap) => {
            const offset = snap.val();
            if (typeof offset === 'number' && Number.isFinite(offset)) {
                serverTimeOffsetMs = offset;
            }
        },
        () => {}
    );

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
            syncStoriesListeners();
            renderUsersList(searchChatInput?.value || '');
            updateActiveHeaderStatus();
            updateDocumentTitleUnread();
        },
        (err) => {
            console.error(err);
            showChatNotice('خطا در دریافت لیست مخاطبین! Rules جدید دیتابیس را در کنسول Firebase ثبت کنید.');
        }
    );

    syncStoriesListeners();
    renderStoriesStrip();
    startScheduledMessagesTicker();
    setTimeout(() => { try { ensureChatPeekOverlay(); ensureArchivedViewPanel(); } catch (_) {} }, 450);
    selectRoom(getSavedRoomId(), null, false);
    applyLanguage(currentLang);
}

window.logout = async function () {
    const userToOffline = currentUser;
    clearCachedProfile();
    stopMyTypingStatus();
    cancelVoiceRecording();
    cancelVideoNoteRecording();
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

const MOBILE_SLIDE_MS = 420;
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
    if (typeof activeSilentVideoNotes !== 'undefined' && activeSilentVideoNotes.size > 0) {
        activeSilentVideoNotes.forEach((c) => {
            try { c.stopSilentPreview(); } catch (_) {}
        });
    }
    stopActiveVideoNotePlayback();
    stopMyTypingStatus();
    cancelVoiceRecording();
    cancelVideoNoteRecording();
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
    if (videoNoteOverlayEl && !videoNoteOverlayEl.classList.contains('hidden')) {
        cancelVideoNoteRecording();
        return true;
    }
    if (openMessageMenuMsgId) {
        closeOpenMessageMenu();
        return true;
    }
    if (scheduledListModalEl && !scheduledListModalEl.classList.contains('hidden')) {
        closeScheduledListModal();
        return true;
    }
    if (scheduleModalEl && !scheduleModalEl.classList.contains('hidden')) {
        closeScheduleModal();
        return true;
    }
    if (sendOptionsOverlayEl && !sendOptionsOverlayEl.classList.contains('hidden')) {
        closeSendOptionsMenu();
        return true;
    }
    if (archiveFolderMenuEl && !archiveFolderMenuEl.classList.contains('hidden')) {
        closeArchiveFolderMenu();
        return true;
    }
    if (chatPeekOverlayEl && chatPeekOverlayEl.classList.contains('is-open')) {
        closeChatPeek();
        return true;
    }
    if (storyViewersSheetEl && !storyViewersSheetEl.classList.contains('hidden')) {
        closeStoryViewersSheet();
        return true;
    }
    if (storyViewerOverlayEl && !storyViewerOverlayEl.classList.contains('hidden')) {
        closeStoryViewer();
        return true;
    }
    if (storyCreateModalEl && !storyCreateModalEl.classList.contains('hidden')) {
        closeStoryCreateModal();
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
    if (typeof myProfileViewModalEl !== 'undefined' && myProfileViewModalEl && !myProfileViewModalEl.classList.contains('hidden')) {
        closeMyProfileModal();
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
    if (archivedViewOpen && !chatScreen.classList.contains('mobile-chat-open')) {
        closeArchivedChatsView();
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

function createGroupChatListItem(group) {
    const membersCount = group.members && typeof group.members === 'object'
        ? Object.keys(group.members).length
        : 1;

    const groupPinned = isChatPinned(group.id);
    const groupTypers = getRoomActiveTypers(group.id);

    const item = document.createElement('div');
    item.className = `chat-item ${activeRoomId === group.id ? 'active' : ''}${groupPinned ? ' pinned' : ''}`;
    item.dataset.roomId = group.id;
    item.addEventListener('click', () => { if (Date.now() < suppressChatItemClickUntil) return; selectRoom(group.id, null, true); });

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
    const nameWrap = document.createElement('span');
    nameWrap.className = 'chat-item-name-wrap';
    const nameEl = document.createElement('span');
    nameEl.className = 'chat-item-name';
    nameEl.setAttribute('dir', 'auto');
    nameEl.textContent = group.name;
    nameWrap.appendChild(nameEl);
    if (isChatMuted(group.id)) nameWrap.appendChild(createMuteIconSvg(13));
    top.appendChild(nameWrap);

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
    return item;
}

function createContactChatListItem(user) {
    const roomId = getPrivateRoomId(currentUser.uid, user.uid);
    const isOnline = user.online === true;
    const isBlocked = Boolean(blockedUsersMap[user.uid]);
    const isPinned = isChatPinned(roomId);
    const roomTypers = !isBlocked ? getRoomActiveTypers(roomId) : [];

    const item = document.createElement('div');
    item.className = `chat-item ${activeRoomId === roomId ? 'active' : ''}${isPinned ? ' pinned' : ''}`;
    item.dataset.roomId = roomId;
    item.addEventListener('click', () => { if (Date.now() < suppressChatItemClickUntil) return; selectRoom(roomId, user, true); });

    const avatarWrapper = document.createElement('div');
    avatarWrapper.className = 'avatar-wrapper';
    const dot = document.createElement('span');
    dot.className = `status-dot ${isOnline && !isBlocked ? 'online' : 'offline'}`;
    avatarWrapper.append(createAvatarElement(user), dot);

    const info = document.createElement('div');
    info.className = 'chat-item-info';

    const top = document.createElement('div');
    top.className = 'chat-item-top';
    const nameWrap = document.createElement('span');
    nameWrap.className = 'chat-item-name-wrap';
    const nameEl = document.createElement('span');
    nameEl.className = 'chat-item-name';
    nameEl.setAttribute('dir', user.displayName ? 'auto' : 'ltr');
    nameEl.textContent = getUserDisplayLabel(user);
    nameWrap.appendChild(nameEl);
    if (isChatMuted(roomId)) nameWrap.appendChild(createMuteIconSvg(13));
    top.appendChild(nameWrap);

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
    return item;
}

function renderUsersList(filterText = '') {
    if (!currentUser) return;
    chatListEl.textContent = '';

    const normalizedFilter = normalizeUsername(filterText).toLowerCase();
    const savedRoomId = getSavedRoomId();

    const allJoinedGroups = Object.keys(userGroupsMap)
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

    const allContacts = Object.values(contactsMap)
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

    const archivedGroups = allJoinedGroups.filter((g) => isChatArchived(g.id));
    const archivedContacts = allContacts.filter((u) => isChatArchived(getPrivateRoomId(currentUser.uid, u.uid)));
    const archivedTotal = archivedGroups.length + archivedContacts.length;

    // همگام‌سازی پنل اختصاصی آرشیو در صورت باز بودن (بدون پاک کردن لیست اصلی)
    if (archivedViewOpen && !normalizedFilter) {
        renderArchivedViewList();
    }

    const activeGroups = normalizedFilter ? allJoinedGroups : allJoinedGroups.filter((g) => !isChatArchived(g.id));
    const activeContacts = normalizedFilter ? allContacts : allContacts.filter((u) => !isChatArchived(getPrivateRoomId(currentUser.uid, u.uid)));

    // ۰. بخش «گفتگوهای بایگانی‌شده» دقیقاً بالای سیو مسیج (مثل تلگرام)
    if (!normalizedFilter && archivedTotal > 0) {
        const archiveRow = document.createElement('div');
        const isCollapsedHidden = archiveFolderHidden && !archiveFolderPulledVisible;
        archiveRow.className = `chat-item archive-folder-item${isCollapsedHidden ? ' is-hidden-archive' : ''}${archiveFolderHidden && archiveFolderPulledVisible ? ' is-pulled-open' : ''}`;
        archiveRow.dataset.archiveFolder = 'true';
        archiveRow.addEventListener('click', () => {
            if (Date.now() < suppressChatItemClickUntil) return;
            openArchivedChatsView();
        });

        const av = document.createElement('div');
        av.className = 'avatar archive-folder-avatar';
        av.appendChild(createArchiveIconSvg(20));

        const info = document.createElement('div');
        info.className = 'chat-item-info';

        const top = document.createElement('div');
        top.className = 'chat-item-top';
        const nameEl = document.createElement('span');
        nameEl.className = 'chat-item-name';
        nameEl.textContent = t('archivedChats');
        top.appendChild(nameEl);

        const bottom = document.createElement('div');
        bottom.className = 'chat-item-bottom';

        const namesPreview = [
            ...archivedGroups.map((g) => g.name),
            ...archivedContacts.map((u) => getUserDisplayLabel(u))
        ].slice(0, 4).join(isEnglish() ? ', ' : '، ');

        const preview = document.createElement('div');
        preview.className = 'chat-item-preview';
        preview.textContent = namesPreview;

        let archivedUnread = 0;
        archivedContacts.forEach((u) => {
            if (!blockedUsersMap[u.uid] && u.unreadCount > 0) archivedUnread += u.unreadCount;
        });

        const badge = document.createElement('span');
        badge.className = archivedUnread > 0 ? 'unread-badge archive-unread-badge' : 'archive-count-pill';
        badge.textContent = archivedUnread > 0
            ? (archivedUnread > 99 ? (isEnglish() ? '99+' : '+۹۹') : formatNum(archivedUnread))
            : formatNum(archivedTotal);

        bottom.append(preview, badge);
        info.append(top, bottom);
        archiveRow.append(av, info);
        chatListEl.appendChild(archiveRow);
    }

    // ۱. پیام‌های ذخیره‌شده (Saved Messages)
    if (!normalizedFilter || 'پیام‌های ذخیره‌شده سیو مسیج saved messages'.includes(normalizedFilter)) {
        const savedItem = document.createElement('div');
        savedItem.className = `chat-item ${activeRoomId === savedRoomId ? 'active' : ''}`;
        savedItem.dataset.roomId = savedRoomId;
        savedItem.addEventListener('click', () => { if (Date.now() < suppressChatItemClickUntil) return; selectRoom(savedRoomId, null, true); });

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
    activeGroups.forEach((group) => chatListEl.appendChild(createGroupChatListItem(group)));

    // ۳. مخاطبین خصوصی
    activeContacts.forEach((user) => chatListEl.appendChild(createContactChatListItem(user)));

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
            } else if (remoteSearchState.query === normalizedFilter && remoteSearchState.status === 'not_found' && activeGroups.length === 0) {
                chatListEl.appendChild(createSearchHintElement(`کاربری با یوزرنیم @${normalizedFilter} پیدا نشد.`));
            } else if (remoteSearchState.query === normalizedFilter && remoteSearchState.status === 'error') {
                chatListEl.appendChild(createSearchHintElement('خطا در جستجوی کاربر. اتصال اینترنت را بررسی کنید.', true));
            }
        }
    } else if (activeContacts.length === 0 && activeGroups.length === 0 && archivedTotal === 0) {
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

function renderPlainSegmentWithLinks(container, segment) {
    const parts = segment.split(URL_REGEX);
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

function renderTextWithLinks(container, text) {
    const cleanText = stripSpoilerImageMarker(text);
    const spoilerParts = cleanText.split(/(\|\|[\s\S]+?\|\|)/g);
    spoilerParts.forEach((chunk) => {
        if (!chunk) return;
        if (chunk.length > 4 && chunk.startsWith('||') && chunk.endsWith('||')) {
            const inner = chunk.slice(2, -2);
            const sp = document.createElement('span');
            sp.className = 'msg-spoiler';
            sp.setAttribute('role', 'button');
            sp.setAttribute('tabindex', '0');
            sp.title = t('spoilerTapToReveal');
            const innerSpan = document.createElement('span');
            innerSpan.className = 'msg-spoiler-inner';
            renderPlainSegmentWithLinks(innerSpan, inner);
            sp.appendChild(innerSpan);
            const reveal = (e) => {
                if (!sp.classList.contains('revealed')) {
                    e.preventDefault();
                    e.stopPropagation();
                    sp.classList.add('revealed');
                    triggerHaptic(12);
                }
            };
            sp.addEventListener('click', reveal);
            sp.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') reveal(e);
            });
            container.appendChild(sp);
        } else {
            renderPlainSegmentWithLinks(container, chunk);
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
        quoteText.dataset.replyTargetId = msg.replyTo.id;
        const liveQuotedMsg = messagesData.get(msg.replyTo.id);
        quoteText.textContent = liveQuotedMsg ? (getMessagePreviewText(liveQuotedMsg) || msg.replyTo.preview || '') : (msg.replyTo.preview || '');

        quoteEl.append(quoteSender, quoteText);
        msgDiv.appendChild(quoteEl);
    }

    if (msg.storyReply && typeof msg.storyReply === 'object') {
        const storyCard = createStoryReplyCardElement(msg.storyReply);
        if (storyCard) msgDiv.appendChild(storyCard);
    }

    const videoNoteMeta = parseVideoNoteMeta(msg);
    const isVideoNote = Boolean(videoNoteMeta);
    const ttlSeconds = extractMessageTtl(msg.text);
    const isSelfDestruct = ttlSeconds > 0;
    const isRevealed = !isSelfDestruct || selfDestructRevealedIds.has(msgId);
    const needsReceiverVeil = isSelfDestruct && (!isMine || isSavedRoom(activeRoomId)) && !isRevealed;

    const stickerObj = !isVideoNote && typeof msg.text === 'string' ? parseStickerToken(stripSpoilerImageMarker(msg.text)) : null;
    msgDiv.classList.toggle('is-sticker', Boolean(stickerObj));
    msgDiv.classList.toggle('is-video-note', isVideoNote);
    msgDiv.classList.toggle('is-self-destruct', isSelfDestruct);

    if (isSelfDestruct) {
        const ttlHeader = document.createElement('div');
        ttlHeader.className = 'msg-ttl-pill';
        ttlHeader.dataset.ttlMsgId = msgId;
        const activeTimer = selfDestructTimers.get(msgId);
        if (activeTimer) {
            const rem = Math.max(0, Math.ceil((activeTimer.expiresAt - Date.now()) / 1000));
            ttlHeader.textContent = `🔥 ${formatVoiceDuration(rem)}`;
            if (rem <= 3) ttlHeader.classList.add('urgent');
        } else if (isMine && !isSavedRoom(activeRoomId)) {
            ttlHeader.textContent = `🔥 ${formatTtlLabel(ttlSeconds)} • ${t('selfDestructWaitingSeen')}`;
        } else {
            ttlHeader.textContent = `🔥 ${formatTtlLabel(ttlSeconds)}`;
        }
        msgDiv.appendChild(ttlHeader);
    }

    const hasImage = isValidImageDataUrl(msg.image);
    const hasSpoilerImg = hasImage && isSpoilerImageText(msg.text);
    const visibleText = typeof msg.text === 'string' ? stripSpoilerImageMarker(msg.text) : '';
    const hasCaptionText = !stickerObj && visibleText.length > 0;
    const hasAudio = isValidAudioDataUrl(msg.audio);
    const hasTopMeta = Boolean(
        (!isMine && (msg.senderName || msg.senderKey)) ||
        (typeof msg.forwardedFrom === 'string' && msg.forwardedFrom.trim().length > 0) ||
        (msg.replyTo && typeof msg.replyTo.id === 'string') ||
        (msg.storyReply && typeof msg.storyReply === 'object') ||
        isSelfDestruct
    );
    const isPhotoFrameless = hasImage && !needsReceiverVeil && !isVideoNote && !hasCaptionText && !hasTopMeta && !hasAudio;
    const isPhotoBubble = hasImage && !needsReceiverVeil && !isVideoNote && !isPhotoFrameless;
    msgDiv.classList.toggle('is-photo-only', isPhotoFrameless);
    msgDiv.classList.toggle('is-photo-bubble', isPhotoBubble);

    let photoOverlayHost = null;

    if (needsReceiverVeil) {
        const veilBtn = document.createElement('button');
        veilBtn.type = 'button';
        veilBtn.className = 'msg-ttl-veil';
        const flame = document.createElement('span');
        flame.className = 'msg-ttl-veil-icon';
        flame.textContent = '🔥';
        const veilText = document.createElement('span');
        veilText.className = 'msg-ttl-veil-text';
        veilText.textContent = `${t('selfDestructTapReveal')} (${formatTtlLabel(ttlSeconds)})`;
        veilBtn.append(flame, veilText);
        veilBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            revealSelfDestructMessage(msgId, ttlSeconds);
        });
        msgDiv.appendChild(veilBtn);
    } else if (isVideoNote) {
        msgDiv.appendChild(createTelegramVideoNotePlayer(msgId, msg, videoNoteMeta));
    } else {
        if (hasImage) {
            const shouldFollow = isInitial || isMine || isNearBottom();
            const photoWrap = document.createElement('div');
            photoWrap.className = 'tg-photo-media-wrap';

            const imgEl = document.createElement('img');
            imgEl.src = msg.image;
            imgEl.alt = 'تصویر ارسالی';
            imgEl.title = 'برای بزرگ‌نمایی کلیک کنید';
            imgEl.loading = 'lazy';
            imgEl.decoding = 'async';
            imgEl.addEventListener(
                'load',
                () => {
                    if (shouldFollow) scrollToBottom(false);
                },
                { once: true }
            );

            if (hasSpoilerImg && !isSelfDestruct) {
                const wrap = document.createElement('div');
                wrap.className = 'msg-spoiler-img-wrap';
                const veil = document.createElement('div');
                veil.className = 'msg-spoiler-img-veil';
                const badge = document.createElement('span');
                badge.className = 'msg-spoiler-img-badge';
                badge.textContent = t('spoilerTapToReveal');
                veil.appendChild(badge);
                wrap.append(imgEl, veil);
                wrap.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (!wrap.classList.contains('revealed')) {
                        wrap.classList.add('revealed');
                        triggerHaptic(14);
                    } else {
                        openImageLightbox(msg.image);
                    }
                });
                photoWrap.appendChild(wrap);
            } else {
                imgEl.addEventListener('click', () => openImageLightbox(msg.image));
                photoWrap.appendChild(imgEl);
            }

            msgDiv.appendChild(photoWrap);
            if (!hasCaptionText && !hasAudio) {
                photoOverlayHost = photoWrap;
            }
        }

        if (stickerObj) {
            msgDiv.appendChild(createAnimatedStickerElement(stickerObj));
        } else if (hasCaptionText) {
            const textEl = document.createElement('p');
            renderTextWithLinks(textEl, msg.text);
            msgDiv.appendChild(textEl);

            const firstUrl = extractFirstNonSpoilerUrl(visibleText);
            if (firstUrl && !hasImage) {
                const previewCard = createLinkPreviewCard(firstUrl);
                if (previewCard) msgDiv.appendChild(previewCard);
            }
        }

        if (hasAudio) {
            msgDiv.appendChild(createTelegramVoicePlayer(msgId, msg));
        }
    }

    if (isSelfDestruct && isMine && !isSavedRoom(activeRoomId)) {
        maybeStartSenderSelfDestructCountdown(msgId, msg, ttlSeconds);
    }

    const footerEl = document.createElement('div');
    footerEl.className = `msg-footer${photoOverlayHost ? ' tg-photo-footer-overlay' : ''}`;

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
    if (photoOverlayHost) {
        photoOverlayHost.appendChild(footerEl);
    } else {
        msgDiv.appendChild(footerEl);
    }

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
    [chatListEl, archivedListEl].forEach((container) => {
        if (!container) return;
        container.querySelectorAll('.chat-item[data-room-id]').forEach((el) => {
            const isTarget = el.dataset.roomId === roomId;
            el.classList.toggle('active', isTarget);
            if (isTarget) {
                const badge = el.querySelector('.unread-badge');
                if (badge) badge.remove();
            }
        });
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
        ([msgId, msg]) => msg && !isMessageLocallyDestroyed(msgId) && !(isGroupRoom(roomId) && blockedUsersMap[msg.senderUid])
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
        if ((isPrivateRoom(roomId) && activeTargetUser) || isGroupRoom(roomId)) {
            markCurrentRoomAsRead();
        }
        updateActiveChatItemHighlight(roomId);
        return;
    }

    stopMyTypingStatus();
    cancelVoiceRecording();
    cancelVideoNoteRecording();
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
    renderScheduledBanner();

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
        const fastSlice = (openMobileView && window.innerWidth <= 768 && cachedList.length > 14)
            ? cachedList.slice(-14)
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
                const val = snap.val() || {};
                if (Date.now() < mobileTransitionUntil) {
                    waitForMobileTransition().then(() => {
                        if (requestToken === activeRoomToken && currentUser) renderTypingIndicator(val);
                    });
                } else {
                    renderTypingIndicator(val);
                }
            },
            () => {}
        );
    }

    unsubscribePinned = fb.onValue(
        fb.ref(db, `pinnedMessages/${roomId}`),
        (snap) => {
            if (requestToken !== activeRoomToken || !currentUser) return;
            const nextPinned = snap.exists() ? snap.val() : null;
            currentPinnedMessage = nextPinned;
            roomPinnedCache.set(roomId, currentPinnedMessage);
            if (Date.now() < mobileTransitionUntil) {
                waitForMobileTransition().then(() => {
                    if (requestToken === activeRoomToken && currentUser) renderPinnedBanner();
                });
            } else {
                renderPinnedBanner();
            }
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
    } else if (isGroupRoom(roomId)) {
        markCurrentRoomAsRead();

        unsubscribeReadStatus = fb.onValue(
            fb.ref(db, `readStatus/${roomId}`),
            (snap) => {
                if (requestToken !== activeRoomToken || !currentUser) return;
                groupReadStatusMap = snap.val() || {};
                updateSentMessagesReadState();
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
            if (!msg || isMessageLocallyDestroyed(msgId) || messageElements.has(msgId)) return;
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
                if (!isChatMuted(activeRoomId)) playChatSound('receive');
                if (isPrivateRoom(activeRoomId) || isGroupRoom(activeRoomId)) markCurrentRoomAsRead();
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
            refreshReferencingRepliesForMessage(msgId, msg);
            if (chatSearchBarEl && !chatSearchBarEl.classList.contains('hidden')) {
                runChatSearch();
            }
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
    if (isVideoNoteMessage(msg)) return t('videoNoteLabel');
    if (extractMessageTtl(msg.text) > 0) return t('selfDestructPreview');
    if (typeof msg.text === 'string' && msg.text.trim().length > 0) {
        const sticker = parseStickerToken(msg.text);
        if (sticker) return `${t('stickerLabel')} ${sticker.emoji}`;
        const cleaned = sanitizePreviewText(msg.text);
        if (cleaned) return cleaned.slice(0, 120);
    }
    if (isValidImageDataUrl(msg.image)) {
        return isSpoilerImageText(msg.text) ? `📷 ${t('spoilerHiddenPreview')}` : t('photoLabel');
    }
    if (isValidAudioDataUrl(msg.audio)) return t('voiceLabel');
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

function refreshReferencingRepliesForMessage(editedMsgId, editedMsg) {
    if (!editedMsgId || !editedMsg) return;
    const newPreview = getMessagePreviewText(editedMsg) || '';
    if (chatMessages) {
        chatMessages.querySelectorAll('.msg-reply-text[data-reply-target-id]').forEach((el) => {
            if (el.dataset.replyTargetId === editedMsgId) {
                el.textContent = newPreview;
            }
        });
    }
    if (replyingToMessage && replyingToMessage.id === editedMsgId) {
        replyingToMessage.preview = newPreview.slice(0, 120);
        if (replyBannerPreviewEl) replyBannerPreviewEl.textContent = replyingToMessage.preview;
    }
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

async function handleChatSubmit(forceSpoiler = false, ttlSeconds = 0) {
    if (isSendingMessage) return;

    let text = messageInput.value.trim();
    if (!text || !currentUser || !firebaseReady) return;
    const safeTtl = !editingMessageId && Number.isFinite(Number(ttlSeconds)) && Number(ttlSeconds) > 0
        ? Math.min(60, Math.max(5, Math.round(Number(ttlSeconds))))
        : 0;
    const shouldSpoiler = Boolean((forceSpoiler === true || composerSpoilerMode) && !editingMessageId && !safeTtl);
    if (shouldSpoiler) {
        if (!(text.startsWith('||') && text.endsWith('||'))) {
            text = `||${text}||`;
        }
        setComposerSpoilerMode(false);
    }
    if (safeTtl > 0) {
        text = `${makeTtlMarker(safeTtl)}${text}`;
        setComposerSpoilerMode(false);
    }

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
        const wasSpoilerImg = Boolean(oldMsg && isValidImageDataUrl(oldMsg.image) && isSpoilerImageText(oldMsg.text));
        const finalEditedText = wasSpoilerImg ? `${SPOILER_IMG_MARKER}${text}` : text;

        if (!oldMsg || oldMsg.text === finalEditedText) {
            isSendingMessage = false;
            return;
        }

        const latestEntry = getLatestMessageEntry();
        const isEditingLatest = Boolean(latestEntry && latestEntry[0] === editId);
        const isEditingPinned = Boolean(currentPinnedMessage && currentPinnedMessage.id === editId);
        const cleanPreview = isValidImageDataUrl(oldMsg.image)
            ? (wasSpoilerImg ? `📷 ${t('spoilerHiddenPreview')}` : `📷 ${sanitizePreviewText(finalEditedText)}`)
            : (sanitizePreviewText(finalEditedText) || t('spoilerHiddenPreview'));

        try {
            await fb.update(fb.ref(db, `messages/${roomAtSend}/${editId}`), {
                text: finalEditedText,
                edited: true,
                editedAt: fb.serverTimestamp()
            });

            // همگام‌سازی فوری محلی (حافظه، DOM، کش، ریپلای‌های مرتبط و جستجو)
            const updatedLocalMsg = { ...oldMsg, text: finalEditedText, edited: true, editedAt: Date.now() };
            messagesData.set(editId, updatedLocalMsg);
            syncRoomCacheFromCurrentState(roomAtSend);
            const localEl = messageElements.get(editId);
            if (localEl && activeRoomId === roomAtSend) {
                renderMessageContent(localEl, editId, updatedLocalMsg, true);
                refreshReferencingRepliesForMessage(editId, updatedLocalMsg);
            }

            // همگام‌سازی برای همه در لیست چت‌ها (اگر آخرین پیام باشد)
            if (isEditingLatest) {
                await syncRoomLastMessageAfterEdit(roomAtSend, targetAtSend, cleanPreview);
            }

            // همگام‌سازی برای همه در بنر پیام پین‌شده (اگر این پیام پین شده باشد)
            if (isEditingPinned) {
                await fb.update(fb.ref(db, `pinnedMessages/${roomAtSend}`), {
                    preview: cleanPreview.slice(0, 130)
                }).catch(() => {});
            }

            // همگام‌سازی پیام‌هایی در همین گفتگو که روی این پیام ریپلای کرده‌اند (در دیتابیس برای همه)
            const referencingIds = [];
            messagesData.forEach((m, mid) => {
                if (m && m.replyTo && m.replyTo.id === editId && m.senderUid === currentUser.uid) {
                    referencingIds.push(mid);
                }
            });
            if (referencingIds.length > 0) {
                const replyPreviewShort = cleanPreview.slice(0, 120);
                await Promise.allSettled(
                    referencingIds.map((mid) =>
                        fb.update(fb.ref(db, `messages/${roomAtSend}/${mid}/replyTo`), {
                            preview: replyPreviewShort
                        })
                    )
                );
            }

            if (chatSearchBarEl && !chatSearchBarEl.classList.contains('hidden')) {
                runChatSearch();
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
    autoResizeMessageInput();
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
        timestamp: getServerNow(),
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

        const previewForList = sanitizePreviewText(text) || t('spoilerHiddenPreview');
        if (isPrivateRoom(roomAtSend) && targetAtSend) {
            syncPrivateChatContacts(targetAtSend, previewForList, timeStr);
        } else if (isGroupRoom(roomAtSend)) {
            updateGroupLastMessage(roomAtSend, previewForList, timeStr);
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
            autoResizeMessageInput();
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

const sendOptionsOverlayEl = document.getElementById('send-options-overlay');
let sendOptionsCloseTimer = null;
let sendLongPressTimer = null;
let sendLongPressTriggered = false;
let sendPointerActive = false;

function positionSendOptionsAnchor() {
    const anchor = document.getElementById('send-options-anchor');
    if (!anchor || !sendBtnEl) return;
    const rect = sendBtnEl.getBoundingClientRect();
    const bottomGap = Math.max(18, window.innerHeight - rect.top + 12);
    anchor.style.bottom = `${Math.min(window.innerHeight - 160, bottomGap)}px`;
    if (isEnglish()) {
        const rightGap = Math.max(12, window.innerWidth - rect.right);
        anchor.style.right = `${rightGap}px`;
        anchor.style.left = 'auto';
    } else {
        const leftGap = Math.max(12, rect.left);
        anchor.style.left = `${leftGap}px`;
        anchor.style.right = 'auto';
    }
}

window.openSendOptionsMenu = function () {
    if (!sendOptionsOverlayEl || !messageInput) return;
    const rawText = messageInput.value.trim();
    if (!rawText || editingMessageId) return;

    if (sendOptionsCloseTimer) {
        clearTimeout(sendOptionsCloseTimer);
        sendOptionsCloseTimer = null;
    }

    const previewEl = document.getElementById('send-options-preview');
    if (previewEl) {
        previewEl.textContent = rawText.length > 110 ? `${rawText.slice(0, 107)}...` : rawText;
    }

    positionSendOptionsAnchor();
    const wasHidden = sendOptionsOverlayEl.classList.contains('hidden');
    sendOptionsOverlayEl.classList.remove('is-closing');
    markAppAnimating(320);
    sendOptionsOverlayEl.classList.remove('hidden');
    if (wasHidden) pushOverlayHistory('send-options');
};

window.closeSendOptionsMenu = function (instant = false) {
    if (!sendOptionsOverlayEl) return;
    const wasOpen = !sendOptionsOverlayEl.classList.contains('hidden') && !sendOptionsOverlayEl.classList.contains('is-closing');
    if (!wasOpen && !instant) return;

    if (sendOptionsCloseTimer) {
        clearTimeout(sendOptionsCloseTimer);
        sendOptionsCloseTimer = null;
    }

    if (instant) {
        sendOptionsOverlayEl.classList.remove('is-closing');
        sendOptionsOverlayEl.classList.add('hidden');
    } else {
        markAppAnimating(280);
        sendOptionsOverlayEl.classList.add('is-closing');
        sendOptionsCloseTimer = setTimeout(() => {
            sendOptionsCloseTimer = null;
            sendOptionsOverlayEl.classList.add('hidden');
            sendOptionsOverlayEl.classList.remove('is-closing');
        }, 220);
    }

    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.confirmSendFromMenu = function (asSpoiler) {
    closeSendOptionsMenu(true);
    handleChatSubmit(Boolean(asSpoiler));
};

let composerRecordMode = 'voice';
try {
    const savedRecMode = localStorage.getItem('novaRecordMode');
    if (savedRecMode === 'video' || savedRecMode === 'voice') composerRecordMode = savedRecMode;
} catch (_) {}
let recordModeHintTimer = null;

function showRecordModeHint(text) {
    const hintEl = document.getElementById('record-mode-hint');
    if (!hintEl) return;
    hintEl.textContent = text;
    hintEl.classList.remove('hidden', 'is-hiding');
    void hintEl.offsetWidth;
    hintEl.classList.add('is-shown');
    if (recordModeHintTimer) clearTimeout(recordModeHintTimer);
    recordModeHintTimer = setTimeout(() => {
        recordModeHintTimer = null;
        hintEl.classList.remove('is-shown');
        hintEl.classList.add('is-hiding');
        setTimeout(() => {
            if (!hintEl.classList.contains('is-shown')) {
                hintEl.classList.add('hidden');
                hintEl.classList.remove('is-hiding');
            }
        }, 200);
    }, 1850);
}

function updateComposerActionButton() {
    if (!sendBtnEl) return;
    const isEditing = Boolean(editingMessageId);
    const hasText = Boolean(messageInput && messageInput.value.trim().length > 0);
    let nextMode = composerRecordMode;

    if (isEditing) {
        nextMode = 'edit';
    } else if (hasText) {
        nextMode = 'send';
    }

    const isMedia = nextMode === 'voice' || nextMode === 'video';
    sendBtnEl.dataset.mode = nextMode;
    sendBtnEl.classList.toggle('is-media-mode', isMedia);

    if (nextMode === 'edit') {
        sendBtnEl.title = t('saveChanges');
        sendBtnEl.setAttribute('aria-label', t('saveChanges'));
    } else if (nextMode === 'send') {
        sendBtnEl.title = isEnglish() ? 'Send' : 'ارسال';
        sendBtnEl.setAttribute('aria-label', isEnglish() ? 'Send message' : 'ارسال پیام');
    } else if (nextMode === 'video') {
        sendBtnEl.title = t('videoModeTitle');
        sendBtnEl.setAttribute('aria-label', t('videoModeTitle'));
    } else {
        sendBtnEl.title = t('voiceModeTitle');
        sendBtnEl.setAttribute('aria-label', t('voiceModeTitle'));
    }
}

function toggleComposerRecordMode() {
    composerRecordMode = composerRecordMode === 'voice' ? 'video' : 'voice';
    try {
        localStorage.setItem('novaRecordMode', composerRecordMode);
    } catch (_) {}
    updateComposerActionButton();
    triggerHaptic(12);
    showRecordModeHint(composerRecordMode === 'video' ? t('holdForVideoHint') : t('holdForVoiceHint'));
}

if (sendBtnEl) {
    sendBtnEl.setAttribute('tabindex', '-1');
    sendBtnEl.addEventListener('mousedown', (e) => e.preventDefault());
    sendBtnEl.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        if (!editingMessageId && messageInput && messageInput.value.trim().length > 0) {
            triggerHaptic(16);
            openSendOptionsMenu();
        }
    });

    sendBtnEl.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        sendPointerActive = true;
        sendLongPressTriggered = false;
        if (sendLongPressTimer) {
            clearTimeout(sendLongPressTimer);
            sendLongPressTimer = null;
        }

        const mode = sendBtnEl.dataset.mode || 'voice';
        if (mode === 'voice' || mode === 'video') {
            sendBtnEl.classList.add('is-holding');
            sendLongPressTimer = setTimeout(() => {
                sendLongPressTimer = null;
                if (!sendPointerActive) return;
                sendLongPressTriggered = true;
                sendBtnEl.classList.remove('is-holding');
                const hintEl = document.getElementById('record-mode-hint');
                if (hintEl) hintEl.classList.add('hidden');
                triggerHaptic(18);
                if (composerRecordMode === 'video') {
                    window.startVideoNoteRecording();
                } else {
                    window.startVoiceRecording();
                }
            }, 250);
        } else if (mode === 'send') {
            sendBtnEl.classList.add('is-holding');
            sendLongPressTimer = setTimeout(() => {
                sendLongPressTimer = null;
                if (!sendPointerActive) return;
                sendLongPressTriggered = true;
                sendBtnEl.classList.remove('is-holding');
                triggerHaptic(18);
                openSendOptionsMenu();
            }, 360);
        }
    });

    const cancelSendHold = () => {
        sendPointerActive = false;
        sendBtnEl.classList.remove('is-holding');
        if (sendLongPressTimer) {
            clearTimeout(sendLongPressTimer);
            sendLongPressTimer = null;
        }
    };

    sendBtnEl.addEventListener('pointerup', (e) => {
        e.preventDefault();
        const wasActive = sendPointerActive;
        const wasLong = sendLongPressTriggered;
        const mode = sendBtnEl.dataset.mode || 'voice';
        cancelSendHold();
        if (!wasActive || wasLong) {
            sendLongPressTriggered = false;
            return;
        }
        if (mode === 'voice' || mode === 'video') {
            toggleComposerRecordMode();
        } else {
            handleChatSubmit(false);
        }
    });

    sendBtnEl.addEventListener('pointercancel', cancelSendHold);
    sendBtnEl.addEventListener('pointerleave', cancelSendHold);
    sendBtnEl.addEventListener('click', (e) => {
        e.preventDefault();
    });
}

chatForm.addEventListener('submit', function (e) {
    e.preventDefault();
    handleChatSubmit(false);
});

let inputExpandRecalcTimer = null;
let inputHeightRafId = null;
let lastAppliedInputHeight = 0;
let lastComposerTextLen = 0;

function getComposerMinHeight() {
    return window.innerWidth <= 768 ? 36 : 38;
}

function getComposerMaxHeight() {
    return window.innerWidth <= 768 ? 168 : 196;
}

function applyInputHeightSmooth(animate = true, forceMeasure = false) {
    if (!messageInput) return 0;
    const minH = getComposerMinHeight();
    const maxH = getComposerMaxHeight();
    const prevH = lastAppliedInputHeight || minH;
    const val = messageInput.value;

    // مسیر فوق‌سریع برای کادر خالی (صفر Reflow)
    if (!val.length) {
        if (inputHeightRafId) {
            cancelAnimationFrame(inputHeightRafId);
            inputHeightRafId = null;
        }
        messageInput.style.overflowY = 'hidden';
        if (prevH !== minH) {
            messageInput.style.height = `${minH}px`;
            lastAppliedInputHeight = minH;
        }
        return minH;
    }

    // مسیر فوق‌سریع تک‌خطی: تا وقتی متن سرریز نشده، از height:auto و Forced Reflow پرهیز کن!
    if (!forceMeasure && prevH <= minH && val.length >= lastComposerTextLen && !val.includes('\n')) {
        if (messageInput.scrollHeight <= minH + 2) {
            return minH;
        }
    }

    if (inputHeightRafId) {
        cancelAnimationFrame(inputHeightRafId);
        inputHeightRafId = null;
    }

    const prevTransition = messageInput.style.transition;
    messageInput.style.transition = 'none';
    messageInput.style.height = `${minH}px`;
    const naturalH = messageInput.scrollHeight;
    const clampedH = Math.min(Math.max(naturalH, minH), maxH);
    messageInput.style.overflowY = naturalH > maxH ? 'auto' : 'hidden';

    if (animate && Math.abs(clampedH - prevH) >= 2) {
        messageInput.style.height = `${prevH}px`;
        void messageInput.offsetHeight;
        messageInput.style.transition = prevTransition || '';
        inputHeightRafId = requestAnimationFrame(() => {
            inputHeightRafId = null;
            if (!messageInput) return;
            messageInput.style.height = `${clampedH}px`;
            lastAppliedInputHeight = clampedH;
            if (chatMessages && isNearBottom()) {
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }
        });
    } else {
        messageInput.style.height = `${clampedH}px`;
        lastAppliedInputHeight = clampedH;
        messageInput.style.transition = prevTransition || '';
    }

    return clampedH;
}

function autoResizeMessageInput() {
    if (!messageInput) return;
    const val = messageInput.value;
    const hasText = val.length > 0;
    const wasHasText = chatForm ? chatForm.classList.contains('has-text') : false;
    const isShrinking = val.length < lastComposerTextLen;

    if (chatForm && hasText !== wasHasText) {
        markAppAnimating(340);
        chatForm.classList.toggle('has-text', hasText);
    }
    updateComposerActionButton();

    const minH = getComposerMinHeight();
    if (!hasText) {
        if (inputExpandRecalcTimer) {
            clearTimeout(inputExpandRecalcTimer);
            inputExpandRecalcTimer = null;
        }
        if (chatForm) chatForm.classList.remove('is-multiline');
        applyInputHeightSmooth(true, false);
        lastComposerTextLen = 0;
        return;
    }

    const clampedH = applyInputHeightSmooth(true, isShrinking);
    lastComposerTextLen = val.length;
    if (chatForm) {
        chatForm.classList.toggle('is-multiline', clampedH > minH + 4);
    }

    if (hasText !== wasHasText) {
        if (inputExpandRecalcTimer) clearTimeout(inputExpandRecalcTimer);
        inputExpandRecalcTimer = setTimeout(() => {
            inputExpandRecalcTimer = null;
            if (!messageInput || !messageInput.value.length) return;
            const h = applyInputHeightSmooth(true, true);
            if (chatForm) {
                chatForm.classList.toggle('is-multiline', h > getComposerMinHeight() + 4);
            }
        }, 320);
    }
}

messageInput.addEventListener('input', () => {
    autoResizeMessageInput();
    handleMyTypingInput();
    updateMentionPopup();
});

messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && window.innerWidth > 768) {
        e.preventDefault();
        handleChatSubmit();
    }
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
    setImagePreviewSpoiler(false);
    setImagePreviewTtl(0);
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
        const ttlPrefix = imagePreviewTtlSeconds > 0 ? makeTtlMarker(imagePreviewTtlSeconds) : '';
        const spoilerPrefix = imagePreviewSpoilerMode ? SPOILER_IMG_MARKER : '';
        const combinedPrefix = `${ttlPrefix}${spoilerPrefix}`;
        if (combinedPrefix) {
            payload.text = caption
                ? `${combinedPrefix}${caption.slice(0, MAX_MESSAGE_LENGTH - combinedPrefix.length)}`
                : combinedPrefix;
        } else if (caption) {
            payload.text = caption.slice(0, MAX_MESSAGE_LENGTH);
        }
        if (replyData) {
            payload.replyTo = replyData;
        }

        await fb.push(fb.ref(db, `messages/${roomAtSend}`), payload);
        const previewText = imagePreviewTtlSeconds > 0
            ? t('selfDestructPreview')
            : (imagePreviewSpoilerMode
                ? `📷 ${t('spoilerHiddenPreview')}`
                : (caption ? `📷 ${sanitizePreviewText(caption)}` : t('photoLabel')));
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
        processDueScheduledMessages();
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
    autoResizeMessageInput();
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
    if (videoNoteOverlayEl && !videoNoteOverlayEl.classList.contains('hidden')) {
        cancelVideoNoteRecording();
        return;
    }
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
    if (scheduledListModalEl && !scheduledListModalEl.classList.contains('hidden')) {
        closeScheduledListModal();
        return;
    }
    if (scheduleModalEl && !scheduleModalEl.classList.contains('hidden')) {
        closeScheduleModal();
        return;
    }
    if (sendOptionsOverlayEl && !sendOptionsOverlayEl.classList.contains('hidden')) {
        closeSendOptionsMenu();
        return;
    }
    if (chatPeekOverlayEl && chatPeekOverlayEl.classList.contains('is-open')) {
        closeChatPeek();
        return;
    }
    if (storyViewersSheetEl && !storyViewersSheetEl.classList.contains('hidden')) {
        closeStoryViewersSheet();
        return;
    }
    if (storyViewerOverlayEl && !storyViewerOverlayEl.classList.contains('hidden')) {
        closeStoryViewer();
        return;
    }
    if (storyCreateModalEl && !storyCreateModalEl.classList.contains('hidden')) {
        closeStoryCreateModal();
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
    if (typeof myProfileViewModalEl !== 'undefined' && myProfileViewModalEl && !myProfileViewModalEl.classList.contains('hidden')) {
        closeMyProfileModal();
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
        { overlay: document.getElementById('my-profile-view-modal'), close: (instant) => closeMyProfileModal(instant) },
        { overlay: document.getElementById('story-create-modal'), close: (instant) => closeStoryCreateModal(instant) },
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

                const isSilkySheet = overlay === settingsModalEl || overlay.id === 'story-create-modal' || overlay.id === 'my-profile-view-modal';
                const settleMs = isSilkySheet ? 540 : 315;
                settleTimer = setTimeout(() => {
                    finishInstantClose();
                    document.body.classList.remove('nova-animating');
                }, settleMs);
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

    if (sectionLabelEl) {
        sectionLabelEl.textContent = t('chatsSection');
    }

    if (currentUser) {
        setMyConnectionIndicator(lastConnectionOnline);
        if (typeof renderStoriesStrip === 'function') renderStoriesStrip();
        renderUsersList(searchChatInput?.value || '');
        updateActiveHeaderStatus();
        updateBlockUI();
        renderPinnedBanner();
        if (typeof renderScheduledBanner === 'function') renderScheduledBanner();
        syncChatDateSeparators();

        if (messageElements.size === 0 && chatMessages?.querySelector('.empty-chat-state')) {
            showEmptyChatState(isSavedRoom(activeRoomId) ? t('emptySaved') : t('emptyChat'));
        }

        // به‌روزرسانی متن‌های داخل حباب‌های فعلی (مثل ویرایش‌شده و تیک‌ها)
        messageElements.forEach((msgEl, msgId) => {
            const msg = messagesData.get(msgId);
            if (msg) renderMessageContent(msgEl, msgId, msg, true);
        });

        if (settingsModalEl && !settingsModalEl.classList.contains('hidden')) {
            renderSettingsModalData();
        }
        if (typeof myProfileViewModalEl !== 'undefined' && myProfileViewModalEl && !myProfileViewModalEl.classList.contains('hidden')) {
            renderMyProfileModal();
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
            autoResizeMessageInput();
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

    let unreadDeletedCount = 0;
    if (isPrivateRoom(roomAtDelete) && targetAtDelete) {
        idsToDelete.forEach((id) => {
            const m = messagesData.get(id);
            if (m && m.senderUid === currentUser.uid && (typeof m.timestamp !== 'number' || m.timestamp > targetLastReadTs)) {
                unreadDeletedCount += 1;
            }
        });
    }

    if (multiDeleteBtnEl) multiDeleteBtnEl.disabled = true;
    try {
        await Promise.allSettled(
            idsToDelete.map((id) => fb.remove(fb.ref(db, `messages/${roomAtDelete}/${id}`)))
        );
        if (unreadDeletedCount > 0 && targetAtDelete) {
            await decrementTargetUnreadCount(targetAtDelete, unreadDeletedCount);
        }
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
function attachTouchGlowToList(listEl) {
    if (!listEl) return;
    let pressedItem = null;

    function clearPressGlow() {
        if (!pressedItem) return;
        const item = pressedItem;
        pressedItem = null;
        item.classList.remove('is-touch-glow');
    }

    listEl.addEventListener('pointerdown', (e) => {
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

    listEl.addEventListener('pointerup', clearPressGlow, { passive: true });
    listEl.addEventListener('pointercancel', clearPressGlow, { passive: true });
    listEl.addEventListener('pointerleave', clearPressGlow, { passive: true });
    listEl.addEventListener('scroll', clearPressGlow, { passive: true });
}

function initChatItemTouchGlow() {
    attachTouchGlowToList(chatListEl);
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

// ==================== رفع باگ شمارنده پیام خوانده‌نشده هنگام حذف پیام سین‌نشده ====================
async function decrementTargetUnreadCount(targetUser, count = 1) {
    if (!currentUser || !firebaseReady || !targetUser || !targetUser.uid || count <= 0) return;
    try {
        await fb.update(fb.ref(db, `contacts/${targetUser.uid}/${currentUser.key}`), {
            unreadCount: fb.increment(-count)
        });
    } catch (_) {}
}

// ==================== ۱. پیام محوشونده (مخفی / Spoiler — متن و تصویر) ====================
const SPOILER_IMG_MARKER = '\u200B[SPOILER_IMG]\u200B';
let composerSpoilerMode = false;
let imagePreviewSpoilerMode = false;

function isSpoilerImageText(text) {
    return typeof text === 'string' && text.includes(SPOILER_IMG_MARKER);
}

function stripSpoilerImageMarker(text) {
    if (typeof text !== 'string') return '';
    return text
        .split(SPOILER_IMG_MARKER).join('')
        .replace(TTL_MARKER_REGEX, '')
        .replace(VIDEO_NOTE_MARKER_REGEX, '');
}

function sanitizePreviewText(text) {
    if (typeof text !== 'string') return '';
    if (isVideoNoteText(text)) return t('videoNoteLabel');
    if (extractMessageTtl(text) > 0) return t('selfDestructPreview');
    const sticker = parseStickerToken(text);
    if (sticker) return `${t('stickerLabel')} ${sticker.emoji}`;
    const withoutMarker = stripSpoilerImageMarker(text).trim();
    if (!withoutMarker) return '';
    return withoutMarker.replace(/\|\|[\s\S]+?\|\|/g, t('spoilerHiddenPreview'));
}

function setComposerSpoilerMode(active) {
    composerSpoilerMode = Boolean(active);
    const btn = document.getElementById('spoiler-toggle-btn');
    if (btn) {
        btn.classList.toggle('active', composerSpoilerMode);
        btn.setAttribute('aria-pressed', String(composerSpoilerMode));
    }
    if (chatForm) {
        chatForm.classList.toggle('spoiler-active', composerSpoilerMode);
    }
}

window.toggleComposerSpoiler = function () {
    if (!messageInput) return;
    const start = typeof messageInput.selectionStart === 'number' ? messageInput.selectionStart : 0;
    const end = typeof messageInput.selectionEnd === 'number' ? messageInput.selectionEnd : 0;
    if (end > start) {
        const selected = messageInput.value.slice(start, end);
        const wrapped = (selected.startsWith('||') && selected.endsWith('||'))
            ? selected.slice(2, -2)
            : `||${selected}||`;
        messageInput.value = messageInput.value.slice(0, start) + wrapped + messageInput.value.slice(end);
        autoResizeMessageInput();
        messageInput.focus();
        triggerHaptic(12);
        return;
    }
    const next = !composerSpoilerMode;
    setComposerSpoilerMode(next);
    triggerHaptic(12);
    if (next) {
        showChatNotice(t('spoilerModeOn'), true, 2200);
    }
};

function setImagePreviewSpoiler(active) {
    imagePreviewSpoilerMode = Boolean(active);
    const sw = document.getElementById('image-spoiler-switch');
    const stage = document.querySelector('#image-preview-modal .image-preview-stage');
    if (sw) {
        sw.classList.toggle('on', imagePreviewSpoilerMode);
        sw.setAttribute('aria-checked', String(imagePreviewSpoilerMode));
    }
    if (stage) {
        stage.classList.toggle('preview-spoiler-blur', imagePreviewSpoilerMode);
    }
}

window.toggleImagePreviewSpoiler = function () {
    setImagePreviewSpoiler(!imagePreviewSpoilerMode);
    triggerHaptic(12);
};

// ==================== ۲. شکلک‌های متحرک و استیکرپک (Animated Stickers) ====================
const STICKER_PACKS = [
    {
        id: 'reactions',
        labelKey: 'storyPackReactions',
        icon: '❤️',
        stickers: [
            { id: 'heart_beat', emoji: '❤️', anim: 'st-heartbeat', glow: 'rgba(244, 63, 94, 0.42)' },
            { id: 'laugh_cry', emoji: '😂', anim: 'st-laugh', glow: 'rgba(250, 204, 21, 0.4)' },
            { id: 'fire_burn', emoji: '🔥', anim: 'st-flame', glow: 'rgba(249, 115, 22, 0.45)' },
            { id: 'party_pop', emoji: '🎉', anim: 'st-party', glow: 'rgba(168, 85, 247, 0.42)' },
            { id: 'thumb_up', emoji: '👍', anim: 'st-bounce', glow: 'rgba(56, 189, 248, 0.4)' },
            { id: 'mind_blown', emoji: '🤯', anim: 'st-shake', glow: 'rgba(236, 72, 153, 0.42)' },
            { id: 'pleading', emoji: '🥺', anim: 'st-wobble', glow: 'rgba(129, 140, 248, 0.4)' },
            { id: 'crown_king', emoji: '👑', anim: 'st-float', glow: 'rgba(245, 158, 11, 0.45)' }
        ]
    },
    {
        id: 'fun',
        labelKey: 'storyPackFun',
        icon: '🚀',
        stickers: [
            { id: 'rocket_go', emoji: '🚀', anim: 'st-rocket', glow: 'rgba(56, 189, 248, 0.45)' },
            { id: 'cool_shades', emoji: '😎', anim: 'st-float', glow: 'rgba(14, 165, 233, 0.4)' },
            { id: 'ghost_boo', emoji: '👻', anim: 'st-ghost', glow: 'rgba(192, 132, 252, 0.42)' },
            { id: 'robot_beep', emoji: '🤖', anim: 'st-wobble', glow: 'rgba(34, 211, 238, 0.4)' },
            { id: 'skull_dead', emoji: '💀', anim: 'st-shake', glow: 'rgba(148, 163, 184, 0.36)' },
            { id: 'lightning', emoji: '⚡', anim: 'st-pulse', glow: 'rgba(250, 204, 21, 0.48)' },
            { id: 'bullseye', emoji: '🎯', anim: 'st-bounce', glow: 'rgba(239, 68, 68, 0.4)' },
            { id: 'hundred', emoji: '💯', anim: 'st-heartbeat', glow: 'rgba(244, 63, 94, 0.45)' }
        ]
    },
    {
        id: 'cute',
        labelKey: 'storyPackCute',
        icon: '🐱',
        stickers: [
            { id: 'cat_love', emoji: '😻', anim: 'st-heartbeat', glow: 'rgba(244, 114, 182, 0.42)' },
            { id: 'puppy_hi', emoji: '🐶', anim: 'st-bounce', glow: 'rgba(251, 191, 36, 0.4)' },
            { id: 'fox_cute', emoji: '🦊', anim: 'st-wobble', glow: 'rgba(249, 115, 22, 0.42)' },
            { id: 'panda_hi', emoji: '🐼', anim: 'st-float', glow: 'rgba(52, 211, 153, 0.38)' },
            { id: 'butterfly', emoji: '🦋', anim: 'st-ghost', glow: 'rgba(56, 189, 248, 0.45)' },
            { id: 'rose_bloom', emoji: '🌹', anim: 'st-float', glow: 'rgba(225, 29, 72, 0.42)' },
            { id: 'teddy_bear', emoji: '🧸', anim: 'st-wobble', glow: 'rgba(217, 119, 6, 0.4)' },
            { id: 'sparkles', emoji: '✨', anim: 'st-pulse', glow: 'rgba(253, 224, 71, 0.48)' }
        ]
    }
];

const STICKERS_BY_ID = new Map();
STICKER_PACKS.forEach((p) => p.stickers.forEach((s) => STICKERS_BY_ID.set(s.id, s)));
let activeStickerPackId = 'reactions';

function parseStickerToken(text) {
    if (typeof text !== 'string') return null;
    const m = text.trim().match(/^\[nova-sticker:([a-z0-9_-]+)\]$/i);
    if (!m) return null;
    return STICKERS_BY_ID.get(m[1]) || null;
}

function createAnimatedStickerElement(sticker) {
    const wrap = document.createElement('div');
    wrap.className = `nova-animated-sticker ${sticker.anim}`;
    wrap.style.setProperty('--st-glow', sticker.glow);
    wrap.title = t('stickerLabel');

    const aura = document.createElement('span');
    aura.className = 'nova-sticker-aura';
    aura.setAttribute('aria-hidden', 'true');

    const glyph = document.createElement('span');
    glyph.className = 'nova-sticker-glyph';
    glyph.textContent = sticker.emoji;

    wrap.append(aura, glyph);
    wrap.addEventListener('click', (e) => {
        e.stopPropagation();
        wrap.classList.remove('st-replaying');
        void wrap.offsetWidth;
        wrap.classList.add('st-replaying');
        triggerHaptic(14);
        setTimeout(() => wrap.classList.remove('st-replaying'), 650);
    });
    return wrap;
}

window.switchPickerTab = function (tab) {
    const isStickers = tab === 'stickers';
    const emojiGrid = document.getElementById('picker-emoji-grid');
    const stickersPanel = document.getElementById('picker-stickers-panel');
    document.querySelectorAll('#emoji-picker .picker-tab').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.pickerTab === tab);
    });
    if (emojiGrid) emojiGrid.classList.toggle('hidden', isStickers);
    if (stickersPanel) stickersPanel.classList.toggle('hidden', !isStickers);
    if (isStickers) renderStickerPickerUI();
};

function renderStickerPickerUI() {
    const pillsEl = document.getElementById('sticker-pack-pills');
    const gridEl = document.getElementById('sticker-grid');
    if (!pillsEl || !gridEl) return;

    pillsEl.textContent = '';
    STICKER_PACKS.forEach((pack) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `sticker-pack-pill${pack.id === activeStickerPackId ? ' active' : ''}`;
        btn.textContent = `${pack.icon} ${t(pack.labelKey)}`;
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            activeStickerPackId = pack.id;
            renderStickerPickerUI();
        });
        pillsEl.appendChild(btn);
    });

    const currentPack = STICKER_PACKS.find((p) => p.id === activeStickerPackId) || STICKER_PACKS[0];
    gridEl.textContent = '';
    currentPack.stickers.forEach((st) => {
        const itemBtn = document.createElement('button');
        itemBtn.type = 'button';
        itemBtn.className = `sticker-pick-btn ${st.anim}`;
        itemBtn.style.setProperty('--st-glow', st.glow);
        itemBtn.textContent = st.emoji;
        itemBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            sendAnimatedSticker(st.id);
        });
        gridEl.appendChild(itemBtn);
    });
}

async function sendAnimatedSticker(stickerId) {
    const sticker = STICKERS_BY_ID.get(stickerId);
    if (!sticker || !currentUser || !firebaseReady || !activeRoomId) return;
    if (isPrivateRoom(activeRoomId) && activeTargetUser && (blockedUsersMap[activeTargetUser.uid] || isBlockedByTarget)) {
        showChatNotice(t('cannotSendBlocked'));
        return;
    }

    emojiPicker.classList.add('hidden');
    const roomAtSend = activeRoomId;
    const targetAtSend = activeTargetUser;
    const replyData = replyingToMessage ? { ...replyingToMessage } : null;
    cancelReplyMessage();

    const tokenText = `[nova-sticker:${sticker.id}]`;
    const timeStr = getCurrentTime();
    const payload = {
        text: tokenText,
        senderUid: currentUser.uid,
        senderKey: currentUser.key,
        senderName: currentUser.username,
        time: timeStr,
        timestamp: fb.serverTimestamp()
    };
    if (replyData) payload.replyTo = replyData;

    try {
        await fb.push(fb.ref(db, `messages/${roomAtSend}`), payload);
        playChatSound('send');
        triggerHaptic(14);
        const preview = `${t('stickerLabel')} ${sticker.emoji}`;
        if (isPrivateRoom(roomAtSend) && targetAtSend) {
            syncPrivateChatContacts(targetAtSend, preview, timeStr);
        } else if (isGroupRoom(roomAtSend)) {
            updateGroupLastMessage(roomAtSend, preview, timeStr);
        }
    } catch (err) {
        console.error(err);
        showChatNotice('خطا در ارسال استیکر!');
    }
}

// ==================== ۳. پیش‌نمایش زنده لینک‌ها (Live Link Preview) ====================
const LINK_PREVIEW_CACHE_KEY = 'novaLinkPreviewCacheV1';
const linkPreviewCache = new Map();
const pendingLinkPreviewFetches = new Map();

try {
    const savedLp = JSON.parse(localStorage.getItem(LINK_PREVIEW_CACHE_KEY) || '{}');
    if (savedLp && typeof savedLp === 'object') {
        Object.entries(savedLp).slice(-60).forEach(([k, v]) => linkPreviewCache.set(k, v));
    }
} catch (_) {}

function saveLinkPreviewCache() {
    try {
        const obj = {};
        Array.from(linkPreviewCache.entries()).slice(-60).forEach(([k, v]) => {
            obj[k] = v;
        });
        localStorage.setItem(LINK_PREVIEW_CACHE_KEY, JSON.stringify(obj));
    } catch (_) {}
}

function extractFirstNonSpoilerUrl(text) {
    if (typeof text !== 'string') return '';
    const withoutSpoilers = text.replace(/\|\|[\s\S]+?\|\|/g, '');
    const m = withoutSpoilers.match(/https?:\/\/[^\s<>]+/i);
    return m ? m[0].replace(/[),.!?;:]+$/, '') : '';
}

function extractYouTubeId(urlStr) {
    try {
        const u = new URL(urlStr);
        const host = u.hostname.replace(/^www\./, '').toLowerCase();
        if (host === 'youtu.be') {
            return u.pathname.slice(1).split('/')[0] || '';
        }
        if (host === 'youtube.com' || host === 'm.youtube.com') {
            if (u.searchParams.get('v')) return u.searchParams.get('v');
            const m = u.pathname.match(/^\/(?:shorts|embed|live)\/([a-zA-Z0-9_-]{6,})/);
            if (m) return m[1];
        }
    } catch (_) {}
    return '';
}

function getLinkAccentColor(hostname) {
    const h = String(hostname || '').toLowerCase();
    if (h.includes('youtube') || h.includes('youtu.be')) return '#ef4444';
    if (h.includes('t.me') || h.includes('telegram')) return '#2ea6ff';
    if (h.includes('instagram')) return '#ec4899';
    if (h.includes('github')) return '#a78bfa';
    if (h.includes('spotify')) return '#10b981';
    return '#38bdf8';
}

async function fetchLinkPreviewMetadata(urlStr) {
    if (linkPreviewCache.has(urlStr)) return linkPreviewCache.get(urlStr);
    if (pendingLinkPreviewFetches.has(urlStr)) return pendingLinkPreviewFetches.get(urlStr);

    const promise = (async () => {
        let parsed;
        try {
            parsed = new URL(urlStr);
        } catch (_) {
            return null;
        }
        const host = parsed.hostname.replace(/^www\./, '');
        const ytId = extractYouTubeId(urlStr);
        const fallback = {
            url: urlStr,
            siteName: host,
            title: host,
            description: parsed.pathname && parsed.pathname !== '/' ? decodeURIComponent(parsed.pathname).slice(0, 90) : urlStr,
            image: ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : '',
            favicon: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`,
            isVideo: Boolean(ytId)
        };

        try {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 4500);
            let res;
            if (ytId) {
                res = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(urlStr)}`, { signal: ctrl.signal });
                clearTimeout(timer);
                if (res.ok) {
                    const data = await res.json();
                    const meta = {
                        ...fallback,
                        siteName: 'YouTube',
                        title: data.title || 'YouTube Video',
                        description: data.author_name ? `${data.author_name} • YouTube` : 'YouTube',
                        image: data.thumbnail_url || fallback.image
                    };
                    linkPreviewCache.set(urlStr, meta);
                    saveLinkPreviewCache();
                    return meta;
                }
            } else {
                res = await fetch(`https://api.microlink.io/?url=${encodeURIComponent(urlStr)}`, { signal: ctrl.signal });
                clearTimeout(timer);
                if (res.ok) {
                    const json = await res.json();
                    const d = json && json.data ? json.data : null;
                    if (d && (d.title || d.description || d.image?.url)) {
                        const meta = {
                            url: urlStr,
                            siteName: d.publisher || host,
                            title: String(d.title || host).slice(0, 110),
                            description: String(d.description || '').slice(0, 150),
                            image: d.image?.url || '',
                            favicon: d.logo?.url || fallback.favicon,
                            isVideo: false
                        };
                        linkPreviewCache.set(urlStr, meta);
                        saveLinkPreviewCache();
                        return meta;
                    }
                }
            }
        } catch (_) {}

        linkPreviewCache.set(urlStr, fallback);
        return fallback;
    })().finally(() => {
        pendingLinkPreviewFetches.delete(urlStr);
    });

    pendingLinkPreviewFetches.set(urlStr, promise);
    return promise;
}

function populateLinkPreviewCard(card, meta) {
    if (!card || !meta) return;
    card.textContent = '';

    const body = document.createElement('div');
    body.className = 'lp-body';

    const siteRow = document.createElement('div');
    siteRow.className = 'lp-site';
    if (meta.favicon) {
        const fav = document.createElement('img');
        fav.className = 'lp-favicon';
        fav.src = meta.favicon;
        fav.alt = '';
        fav.loading = 'lazy';
        fav.onerror = () => fav.remove();
        siteRow.appendChild(fav);
    }
    const siteName = document.createElement('span');
    siteName.textContent = meta.siteName || '';
    siteRow.appendChild(siteName);

    const titleEl = document.createElement('div');
    titleEl.className = 'lp-title';
    titleEl.textContent = meta.title || meta.siteName || '';

    body.append(siteRow, titleEl);

    if (meta.description && meta.description !== meta.title) {
        const descEl = document.createElement('div');
        descEl.className = 'lp-desc';
        descEl.textContent = meta.description;
        body.appendChild(descEl);
    }

    card.appendChild(body);

    if (meta.image) {
        const thumbWrap = document.createElement('div');
        thumbWrap.className = 'lp-thumb-wrap';
        const thumb = document.createElement('img');
        thumb.className = 'lp-thumb';
        thumb.src = meta.image;
        thumb.alt = meta.title || '';
        thumb.loading = 'lazy';
        thumb.decoding = 'async';
        thumb.onerror = () => thumbWrap.remove();
        thumbWrap.appendChild(thumb);
        if (meta.isVideo) {
            const play = document.createElement('span');
            play.className = 'lp-play-badge';
            play.textContent = '▶';
            thumbWrap.appendChild(play);
        }
        card.appendChild(thumbWrap);
    }
}

function createLinkPreviewCard(urlStr) {
    let parsed;
    try {
        parsed = new URL(urlStr);
    } catch (_) {
        return null;
    }

    const host = parsed.hostname.replace(/^www\./, '');
    const ytId = extractYouTubeId(urlStr);
    const card = document.createElement('a');
    card.className = 'link-preview-card';
    card.href = urlStr;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.style.setProperty('--lp-accent', getLinkAccentColor(host));
    card.addEventListener('click', (e) => e.stopPropagation());

    const cached = linkPreviewCache.get(urlStr);
    if (cached) {
        populateLinkPreviewCard(card, cached);
    } else {
        populateLinkPreviewCard(card, {
            url: urlStr,
            siteName: ytId ? 'YouTube' : host,
            title: host,
            description: parsed.pathname && parsed.pathname !== '/' ? parsed.pathname.slice(0, 75) : urlStr,
            image: ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : '',
            favicon: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`,
            isVideo: Boolean(ytId)
        });
        fetchLinkPreviewMetadata(urlStr).then((meta) => {
            if (meta && card.isConnected) {
                populateLinkPreviewCard(card, meta);
            }
        });
    }
    return card;
}

// ==================== ۴. استوری / وضعیت ۲۴ ساعته (24h Stories / Status) ====================
const STORY_DURATION_MS = 24 * 60 * 60 * 1000;
const STORY_VIEW_MS = 5200;
const SEEN_STORIES_KEY = 'novaSeenStoriesV1';

const storiesStripEl = document.getElementById('stories-strip');
const storyCreateModalEl = document.getElementById('story-create-modal');
const storyViewerOverlayEl = document.getElementById('story-viewer-overlay');

let storiesByUid = {};
const storyUnsubs = new Map();
let seenStoryIds = new Set();
try {
    const rawSeen = JSON.parse(localStorage.getItem(SEEN_STORIES_KEY) || '[]');
    if (Array.isArray(rawSeen)) seenStoryIds = new Set(rawSeen.slice(-200));
} catch (_) {}

function saveSeenStories() {
    try {
        localStorage.setItem(SEEN_STORIES_KEY, JSON.stringify(Array.from(seenStoryIds).slice(-200)));
    } catch (_) {}
}

const MAX_STORY_VIDEO_SECONDS = 20;
const MAX_STORY_VIDEO_DATA_URL_LENGTH = 5200000;
const MAX_STORY_IMAGE_DATA_URL_LENGTH = 850000;
const STORY_VIDEO_BLOB_CACHE = new Map();
const STORY_MEDIA_IDB_NAME = 'novaStoryMediaCacheV1';
const STORY_MEDIA_IDB_STORE = 'media';
const STORY_MEDIA_MAX_CACHED = 120;
const storyMediaMemCache = new Map();
const storyMediaPendingFetches = new Map();
let storyMediaDbPromise = null;
let storySlideRenderToken = 0;

function getStoryMediaCacheKey(uid, storyId) {
    return `${uid}_${storyId}`;
}

function openStoryMediaDb() {
    if (storyMediaDbPromise) return storyMediaDbPromise;
    if (typeof indexedDB === 'undefined') {
        return Promise.resolve(null);
    }
    storyMediaDbPromise = new Promise((resolve) => {
        try {
            const req = indexedDB.open(STORY_MEDIA_IDB_NAME, 1);
            req.onupgradeneeded = () => {
                const idb = req.result;
                if (!idb.objectStoreNames.contains(STORY_MEDIA_IDB_STORE)) {
                    const store = idb.createObjectStore(STORY_MEDIA_IDB_STORE, { keyPath: 'key' });
                    store.createIndex('updatedAt', 'updatedAt', { unique: false });
                }
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve(null);
        } catch (_) {
            resolve(null);
        }
    });
    return storyMediaDbPromise;
}

async function getCachedStoryMedia(uid, storyId) {
    const key = getStoryMediaCacheKey(uid, storyId);
    if (storyMediaMemCache.has(key)) {
        return storyMediaMemCache.get(key);
    }
    const idb = await openStoryMediaDb();
    if (!idb) return null;
    return new Promise((resolve) => {
        try {
            const tx = idb.transaction(STORY_MEDIA_IDB_STORE, 'readonly');
            const store = tx.objectStore(STORY_MEDIA_IDB_STORE);
            const req = store.get(key);
            req.onsuccess = () => {
                const rec = req.result;
                if (rec && typeof rec.data === 'string' && rec.data.length > 0) {
                    const entry = { data: rec.data, mime: rec.mime || '' };
                    storyMediaMemCache.set(key, entry);
                    resolve(entry);
                } else {
                    resolve(null);
                }
            };
            req.onerror = () => resolve(null);
        } catch (_) {
            resolve(null);
        }
    });
}

async function putCachedStoryMedia(uid, storyId, dataUrl, mime = '') {
    if (!uid || !storyId || typeof dataUrl !== 'string' || !dataUrl) return;
    const key = getStoryMediaCacheKey(uid, storyId);
    storyMediaMemCache.set(key, { data: dataUrl, mime });
    const idb = await openStoryMediaDb();
    if (!idb) return;
    try {
        const tx = idb.transaction(STORY_MEDIA_IDB_STORE, 'readwrite');
        const store = tx.objectStore(STORY_MEDIA_IDB_STORE);
        store.put({ key, data: dataUrl, mime, updatedAt: Date.now() });

        const countReq = store.count();
        countReq.onsuccess = () => {
            if (countReq.result > STORY_MEDIA_MAX_CACHED) {
                const excess = countReq.result - STORY_MEDIA_MAX_CACHED;
                const idx = store.index('updatedAt');
                let removed = 0;
                idx.openCursor().onsuccess = (ev) => {
                    const cursor = ev.target.result;
                    if (cursor && removed < excess) {
                        cursor.delete();
                        removed += 1;
                        cursor.continue();
                    }
                };
            }
        };
    } catch (_) {}
}

async function deleteCachedStoryMedia(uid, storyId) {
    const key = getStoryMediaCacheKey(uid, storyId);
    storyMediaMemCache.delete(key);
    const idb = await openStoryMediaDb();
    if (!idb) return;
    try {
        const tx = idb.transaction(STORY_MEDIA_IDB_STORE, 'readwrite');
        tx.objectStore(STORY_MEDIA_IDB_STORE).delete(key);
    } catch (_) {}
}

function getSyncStoryMedia(uid, story) {
    if (!story) return null;
    if (story.type === 'video' && isValidVideoDataUrl(story.video)) {
        return { data: story.video, mime: story.videoMime || 'video/webm' };
    }
    if (story.type === 'photo' && isValidImageDataUrl(story.image)) {
        return { data: story.image, mime: 'image/jpeg' };
    }
    const key = getStoryMediaCacheKey(uid, story.id);
    if (storyMediaMemCache.has(key)) {
        return storyMediaMemCache.get(key);
    }
    return null;
}

async function resolveStoryMedia(uid, story) {
    const syncHit = getSyncStoryMedia(uid, story);
    if (syncHit) return syncHit;

    const key = getStoryMediaCacheKey(uid, story.id);
    const cached = await getCachedStoryMedia(uid, story.id);
    if (cached) return cached;

    if (!firebaseReady || !db) return null;
    if (storyMediaPendingFetches.has(key)) {
        return storyMediaPendingFetches.get(key);
    }

    const fetchPromise = fb.get(fb.ref(db, `storyMedia/${uid}/${story.id}`))
        .then((snap) => {
            if (!snap.exists()) return null;
            const val = snap.val();
            const data = typeof val === 'string' ? val : (val && typeof val.data === 'string' ? val.data : '');
            const mime = (val && typeof val.mime === 'string' ? val.mime : '') || (story.videoMime || '');
            if (!data) return null;
            putCachedStoryMedia(uid, story.id, data, mime);
            return { data, mime };
        })
        .catch(() => null)
        .finally(() => {
            storyMediaPendingFetches.delete(key);
        });

    storyMediaPendingFetches.set(key, fetchPromise);
    return fetchPromise;
}

let storyDraftTab = 'text';
let storyDraftBg = 'bg-grad-1';
let storyDraftPhotoUrl = null;
let storyDraftVideoUrl = null;
let storyDraftVideoMime = 'video/webm';
let storyDraftVideoDuration = 0;
let storyDraftVideoThumb = '';
let storyVideoPreviewBlobUrl = null;

let storyCamStream = null;
let storyCamAudioPipeline = null;
let storyCamRecorder = null;
let storyCamChunks = [];
let storyCamTimerInterval = null;
let storyCamStartTime = 0;
let storyCamFacingMode = 'user';
let storyCamCanceled = false;

let storyViewerQueue = [];
let storyViewerIndex = 0;
let storyViewerAuthor = null;
let storyAdvanceTimer = null;
let storyPaused = false;
let storyProgressStart = 0;
let storyCurrentTotalMs = STORY_VIEW_MS;
let storyRemainingMs = STORY_VIEW_MS;
let activeStoryVideoEl = null;
let storyVideoMuted = false;

function getActiveStoriesForUid(uid) {
    const map = storiesByUid[uid];
    if (!map || typeof map !== 'object') return [];
    const now = Date.now();
    return Object.entries(map)
        .map(([id, s]) => ({ id, ...(s || {}) }))
        .filter((s) => {
            if (!s || !s.id) return false;
            const exp = typeof s.expiresAt === 'number'
                ? s.expiresAt
                : (typeof s.createdAt === 'number' ? s.createdAt + STORY_DURATION_MS : now + STORY_DURATION_MS);
            return exp > now;
        })
        .sort((a, b) => (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0));
}

function clearStoriesListeners() {
    storyUnsubs.forEach((unsub) => {
        try { unsub(); } catch (_) {}
    });
    storyUnsubs.clear();
    storiesByUid = {};
    if (storiesStripEl) storiesStripEl.textContent = '';
}

function syncStoriesListeners() {
    if (!currentUser || !firebaseReady || !db) return;

    const targetUids = new Set([currentUser.uid]);
    Object.values(contactsMap).forEach((c) => {
        if (c && c.uid && c.uid !== currentUser.uid && !blockedUsersMap[c.uid]) {
            targetUids.add(c.uid);
        }
    });

    for (const [uid, unsub] of storyUnsubs.entries()) {
        if (!targetUids.has(uid)) {
            unsub();
            storyUnsubs.delete(uid);
            delete storiesByUid[uid];
        }
    }

    targetUids.forEach((uid) => {
        if (storyUnsubs.has(uid)) return;
        const unsub = fb.onValue(
            fb.ref(db, `stories/${uid}`),
            (snap) => {
                if (!currentUser) return;
                storiesByUid[uid] = snap.val() || {};
                renderStoriesStrip();
                if (uid === currentUser.uid && myProfileViewModalEl && !myProfileViewModalEl.classList.contains('hidden')) {
                    renderMyProfileModal();
                }
                // به‌روزرسانی زنده تعداد و لیست بازدیدکنندگان وقتی نمایشگر استوری باز است
                if (
                    storyViewerOverlayEl &&
                    !storyViewerOverlayEl.classList.contains('hidden') &&
                    storyViewerAuthor &&
                    storyViewerAuthor.uid === uid
                ) {
                    const freshList = getActiveStoriesForUid(uid);
                    const freshById = new Map(freshList.map((s) => [s.id, s]));
                    storyViewerQueue = storyViewerQueue.map((s) => freshById.get(s.id) || s);
                    if (uid === currentUser.uid) {
                        refreshStoryViewsBadgeUI();
                        if (storyViewersSheetEl && !storyViewersSheetEl.classList.contains('hidden')) {
                            populateStoryViewersSheetList(storyViewerQueue[storyViewerIndex]);
                        }
                    }
                }
            },
            () => {}
        );
        storyUnsubs.set(uid, unsub);
    });
}

let storiesCollapsed = true;
let storiesAnimTimer = null;
let storiesAnimRaf = null;
let storiesRerenderPending = false;
let storiesIgnoreScrollUntil = 0;

function measureStoriesHeights() {
    if (!storiesStripEl) return { compactH: 46, expandedH: 112 };
    const compactBar = storiesStripEl.querySelector('.tg-stories-compact-bar');
    const drawer = storiesStripEl.querySelector('.tg-stories-drawer');
    const compactH = compactBar && compactBar.offsetHeight > 0 ? Math.round(compactBar.offsetHeight + 12) : 46;
    const expandedH = drawer && drawer.offsetHeight > 0 ? Math.round(drawer.offsetHeight + 12) : 112;
    return { compactH, expandedH };
}

function syncStoriesStripHeight(instant = false) {
    if (!storiesStripEl) return;
    const { compactH, expandedH } = measureStoriesHeights();
    const targetH = storiesCollapsed ? compactH : expandedH;

    if (instant) {
        storiesStripEl.classList.add('no-height-transition');
        storiesStripEl.style.height = `${targetH}px`;
        void storiesStripEl.offsetHeight;
        storiesStripEl.classList.remove('no-height-transition');
    } else {
        storiesStripEl.style.height = `${targetH}px`;
    }
}

function setStoriesCollapsed(collapsed, instant = false) {
    if (!storiesStripEl) return;
    const next = Boolean(collapsed);

    if (storiesCollapsed === next && !storiesAnimTimer && !storiesAnimRaf) {
        storiesStripEl.classList.toggle('is-collapsed', next);
        syncStoriesStripHeight(true);
        return;
    }

    if (storiesAnimTimer) {
        clearTimeout(storiesAnimTimer);
        storiesAnimTimer = null;
    }
    if (storiesAnimRaf) {
        cancelAnimationFrame(storiesAnimRaf);
        storiesAnimRaf = null;
    }

    storiesCollapsed = next;
    if (!next) {
        storiesIgnoreScrollUntil = Date.now() + 520;
    }

    const target = chatListEl;

    if (instant || !target) {
        storiesStripEl.classList.remove('is-collapsing');
        storiesStripEl.classList.toggle('is-collapsed', next);
        syncStoriesStripHeight(true);
        if (target) {
            target.classList.remove('stories-flip-moving', 'stories-flip-prep');
            target.style.transition = '';
            target.style.transform = '';
        }
        return;
    }

    // 1. ثبت موقعیت فعلی لیست چت قبل از تغییر ارتفاع (تک Reflow بدون دست‌زدن به transition فرزندان)
    const beforeTop = target.getBoundingClientRect().top;
    const { compactH, expandedH } = measureStoriesHeights();
    const targetH = next ? compactH : expandedH;

    markAppAnimating(540);
    storiesStripEl.classList.toggle('is-collapsing', next);
    storiesStripEl.style.height = `${targetH}px`;

    // 2. جبران اختلاف ارتفاع روی GPU قبل از رندر فریم اول
    const afterTop = target.getBoundingClientRect().top;
    const dy = beforeTop - afterTop;

    if (Math.abs(dy) > 0.5) {
        target.classList.add('stories-flip-moving', 'stories-flip-prep');
        target.style.transition = '';
        target.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;
    }

    // تثبیت فریم شروع (قبل از تغییر کلاس is-collapsed تا همه انیمیشن‌های داخلی iOS کامل اجرا شوند)
    void storiesStripEl.offsetHeight;

    storiesAnimRaf = requestAnimationFrame(() => {
        storiesAnimRaf = null;
        if (!storiesStripEl) return;
        storiesStripEl.classList.toggle('is-collapsed', next);
        if (target) {
            target.classList.remove('stories-flip-prep');
            target.style.transform = 'translate3d(0, 0, 0)';
        }
    });

    storiesAnimTimer = setTimeout(() => {
        storiesAnimTimer = null;
        storiesStripEl.classList.remove('is-collapsing');
        target.classList.remove('stories-flip-moving', 'stories-flip-prep');
        target.style.transition = '';
        target.style.transform = '';
        if (storiesRerenderPending) {
            storiesRerenderPending = false;
            renderStoriesStrip();
        }
    }, 540);
}

function initTelegramStoriesScrollCollapse() {
    if (!chatListEl || !storiesStripEl) return;
    storiesStripEl.classList.add('is-collapsed');

    let archivePullCount = 0;
    let archivePullLastTs = 0;
    let archiveWheelCooldownUntil = 0;
    let archiveNudgeTimer = null;

    const resetArchivePullStreak = () => {
        archivePullCount = 0;
        archivePullLastTs = 0;
    };

    const triggerArchiveFirstPullFeedback = () => {
        triggerHaptic(10);
        if (chatListEl) {
            chatListEl.classList.remove('archive-pull-nudge');
            void chatListEl.offsetHeight;
            chatListEl.classList.add('archive-pull-nudge');
            if (archiveNudgeTimer) clearTimeout(archiveNudgeTimer);
            archiveNudgeTimer = setTimeout(() => {
                archiveNudgeTimer = null;
                chatListEl.classList.remove('archive-pull-nudge');
            }, 260);
        }
    };

    const handleArchiveDoublePull = (fromChatList) => {
        if (!fromChatList || archivedViewOpen || !archiveFolderHidden || !hasAnyArchivedChats() || archiveFolderPulledVisible) {
            return false;
        }
        const now = Date.now();
        if (now - archivePullLastTs > 2200) {
            archivePullCount = 0;
        }
        archivePullCount += 1;
        archivePullLastTs = now;

        if (archivePullCount >= 2) {
            resetArchivePullStreak();
            setArchiveFolderPulledVisible(true);
            triggerHaptic(18);
            return true;
        }

        // کشیدن اول: اگر استوری جمع است باز می‌شود و شمارنده روی ۱ قرار می‌گیرد؛ با کشیدن دوم پشت‌سرهم بایگانی بیرون می‌آید
        if (storiesCollapsed) {
            setStoriesCollapsed(false);
            triggerHaptic(12);
        } else {
            triggerArchiveFirstPullFeedback();
        }
        return true;
    };

    // اسکرول به پایین لیست چت => جمع شدن خودکار کادر استوری و مخفی شدن مجدد بایگانی (در حالت مخفی)
    chatListEl.addEventListener('scroll', () => {
        if (chatListEl.scrollTop > 18) {
            resetArchivePullStreak();
        }
        if (chatListEl.scrollTop > 20 && archiveFolderHidden && archiveFolderPulledVisible) {
            setArchiveFolderPulledVisible(false);
        }
        if (Date.now() < storiesIgnoreScrollUntil) return;
        if (chatListEl.scrollTop > 18 && !storiesCollapsed) {
            setStoriesCollapsed(true);
        }
    }, { passive: true });

    // ژست کشیدن صفحه به سمت پایین (دو بار پشت سر هم برای بایگانی مخفی، یک بار برای استوری)
    let pullStartY = 0;
    let pullStartX = 0;
    let pullTracking = false;
    let pullHandled = false;

    const sidebarEl = document.getElementById('sidebar') || chatListEl;
    sidebarEl.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        if (e.target.closest('input, textarea')) return;
        pullStartY = e.touches[0].clientY;
        pullStartX = e.touches[0].clientX;
        pullTracking = true;
        pullHandled = false;
    }, { passive: true });

    sidebarEl.addEventListener('touchmove', (e) => {
        if (!pullTracking || pullHandled || e.touches.length !== 1) return;
        const dy = e.touches[0].clientY - pullStartY;
        const dx = Math.abs(e.touches[0].clientX - pullStartX);
        if (dx > Math.abs(dy) * 1.1) {
            pullTracking = false;
            return;
        }

        if (chatListEl.scrollTop <= 2 && dy > 34) {
            const onChatList = Boolean(e.target.closest('#chat-list'));
            if (handleArchiveDoublePull(onChatList)) {
                pullHandled = true;
            } else if (storiesCollapsed) {
                pullHandled = true;
                setStoriesCollapsed(false);
                triggerHaptic(14);
            }
        } else if (dy < -34 && e.target.closest('#stories-strip, #chat-list')) {
            resetArchivePullStreak();
            if (archiveFolderHidden && archiveFolderPulledVisible) {
                pullHandled = true;
                setArchiveFolderPulledVisible(false);
            } else if (!storiesCollapsed) {
                pullHandled = true;
                setStoriesCollapsed(true);
            }
        }
    }, { passive: true });

    const resetPull = () => {
        pullTracking = false;
        pullHandled = false;
    };
    sidebarEl.addEventListener('touchend', resetPull, { passive: true });
    sidebarEl.addEventListener('touchcancel', resetPull, { passive: true });

    // پشتیبانی دسکتاپ: دو بار اسکرول چرخ ماوس به بالا پشت سر هم برای نمایش بایگانی مخفی
    chatListEl.addEventListener('wheel', (e) => {
        if (chatListEl.scrollTop <= 0 && e.deltaY < -18) {
            const now = Date.now();
            if (!archivedViewOpen && archiveFolderHidden && hasAnyArchivedChats() && !archiveFolderPulledVisible) {
                if (now >= archiveWheelCooldownUntil) {
                    archiveWheelCooldownUntil = now + 320;
                    handleArchiveDoublePull(true);
                }
            } else if (storiesCollapsed) {
                setStoriesCollapsed(false);
            }
        } else if (e.deltaY > 18) {
            resetArchivePullStreak();
            if (archiveFolderHidden && archiveFolderPulledVisible) {
                setArchiveFolderPulledVisible(false);
            } else if (!storiesCollapsed) {
                setStoriesCollapsed(true);
            }
        }
    }, { passive: true });
}

initTelegramStoriesScrollCollapse();

function renderStoriesStrip() {
    if (!storiesStripEl || !currentUser) return;
    if (storiesAnimTimer) {
        storiesRerenderPending = true;
        return;
    }
    storiesStripEl.textContent = '';

    const myStories = getActiveStoriesForUid(currentUser.uid);
    const contactAuthors = [];
    Object.values(contactsMap).forEach((c) => {
        if (!c || !c.uid || c.uid === currentUser.uid || blockedUsersMap[c.uid]) return;
        const list = getActiveStoriesForUid(c.uid);
        if (list.length === 0) return;
        const live = contactProfilesMap[c.key] || c;
        const hasUnseen = list.some((s) => !seenStoryIds.has(s.id));
        const latestTs = Number(list[list.length - 1]?.createdAt) || 0;
        contactAuthors.push({ user: live, stories: list, hasUnseen, latestTs });
    });
    contactAuthors.sort((a, b) => Number(b.hasUnseen) - Number(a.hasUnseen) || b.latestTs - a.latestTs);

    // نوار فشرده تلگرامی هنگام اسکرول لیست چت (Compact Telegram Stories Pill)
    const compactBar = document.createElement('button');
    compactBar.type = 'button';
    compactBar.className = 'tg-stories-compact-bar';
    compactBar.addEventListener('click', () => {
        setStoriesCollapsed(!storiesCollapsed);
        if (!storiesCollapsed && chatListEl) chatListEl.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const stack = document.createElement('div');
    stack.className = 'tg-stories-mini-stack';
    const previewUsers = [];
    if (myStories.length > 0) previewUsers.push({ user: currentUser, unseen: false, own: true });
    contactAuthors.slice(0, 3).forEach((a) => previewUsers.push({ user: a.user, unseen: a.hasUnseen, own: false }));
    if (previewUsers.length === 0) previewUsers.push({ user: currentUser, unseen: false, own: true });

    previewUsers.slice(0, 3).forEach(({ user, unseen, own }) => {
        const miniRing = document.createElement('span');
        miniRing.className = `tg-mini-story-ring ${unseen ? 'unseen' : (own ? 'own' : 'seen')}`;
        miniRing.appendChild(createAvatarElement(user));
        stack.appendChild(miniRing);
    });

    const totalAuthors = (myStories.length > 0 ? 1 : 0) + contactAuthors.length;
    const compactLabel = document.createElement('span');
    compactLabel.className = 'tg-stories-compact-label';
    compactLabel.textContent = totalAuthors > 0
        ? `${formatNum(totalAuthors)}${t('storiesCountSuffix')}`
        : t('addStory');

    const chevron = document.createElement('span');
    chevron.className = 'tg-stories-compact-chevron';
    chevron.textContent = '▾';

    compactBar.append(stack, compactLabel, chevron);
    storiesStripEl.appendChild(compactBar);

    // کشوی نرم استوری‌ها (انیمیشن grid-template-rows بدون پرش و لگ)
    const drawer = document.createElement('div');
    drawer.className = 'tg-stories-drawer';
    const drawerInner = document.createElement('div');
    drawerInner.className = 'tg-stories-drawer-inner';

    // ردیف اصلی استوری‌ها به سبک تلگرام
    const row = document.createElement('div');
    row.className = 'tg-stories-row';

    // ۱. دایره «استوری من» با دکمه + همیشه در دسترس مثل تلگرام
    const myItem = document.createElement('div');
    myItem.className = 'story-bubble-item';
    myItem.style.setProperty('--story-idx', '0');
    myItem.setAttribute('role', 'button');
    myItem.setAttribute('tabindex', '0');

    const myRing = document.createElement('div');
    myRing.className = `story-ring tg-ring ${myStories.length > 0 ? 'has-story own' : 'empty'}`;
    myRing.appendChild(createAvatarElement(currentUser));

    const plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.className = 'story-plus-badge';
    plusBtn.title = t('addStory');
    plusBtn.setAttribute('aria-label', t('addStory'));
    plusBtn.textContent = '+';
    plusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openStoryCreateModal();
    });
    myRing.appendChild(plusBtn);

    const myLbl = document.createElement('span');
    myLbl.className = 'story-bubble-name';
    myLbl.textContent = myStories.length > 0 ? t('myStory') : t('addStory');

    myItem.append(myRing, myLbl);
    myItem.addEventListener('click', () => {
        if (myStories.length > 0) {
            openStoryViewer(currentUser.uid, currentUser);
        } else {
            openStoryCreateModal();
        }
    });
    row.appendChild(myItem);

    // ۲. استوری مخاطبین فعال (۲۴ ساعته) با حلقه رنگی تلگرامی
    contactAuthors.forEach(({ user, stories, hasUnseen }, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'story-bubble-item';
        btn.style.setProperty('--story-idx', String(Math.min(idx + 1, 7)));

        const ring = document.createElement('div');
        ring.className = `story-ring tg-ring has-story ${hasUnseen ? 'unseen' : 'seen'}`;
        ring.appendChild(createAvatarElement(user));

        if (stories.length > 1) {
            const cnt = document.createElement('span');
            cnt.className = 'story-count-pill';
            cnt.textContent = formatNum(stories.length);
            ring.appendChild(cnt);
        }

        const lbl = document.createElement('span');
        lbl.className = 'story-bubble-name';
        lbl.textContent = getUserDisplayLabel(user);

        btn.append(ring, lbl);
        btn.addEventListener('click', () => openStoryViewer(user.uid, user));
        row.appendChild(btn);
    });

    drawerInner.appendChild(row);
    drawer.appendChild(drawerInner);
    storiesStripEl.appendChild(drawer);
    storiesStripEl.classList.toggle('is-collapsed', storiesCollapsed);
    syncStoriesStripHeight(true);
}

function isValidVideoDataUrl(value) {
    return typeof value === 'string' && /^data:video\/[a-z0-9.+-]+(;[^,]*)?;base64,/i.test(value);
}

function revokeStoryVideoPreviewUrl() {
    if (storyVideoPreviewBlobUrl) {
        try { URL.revokeObjectURL(storyVideoPreviewBlobUrl); } catch (_) {}
        storyVideoPreviewBlobUrl = null;
    }
}

function stopStoryCameraTracks() {
    if (storyCamTimerInterval) {
        clearInterval(storyCamTimerInterval);
        storyCamTimerInterval = null;
    }
    if (storyCamAudioPipeline) {
        storyCamAudioPipeline.cleanup();
        storyCamAudioPipeline = null;
    }
    if (storyCamStream) {
        storyCamStream.getTracks().forEach((tr) => {
            try { tr.stop(); } catch (_) {}
        });
        storyCamStream = null;
    }
    const camPreview = document.getElementById('story-cam-preview');
    if (camPreview) {
        try { camPreview.pause(); } catch (_) {}
        camPreview.srcObject = null;
    }
}

window.closeStoryCameraMode = function () {
    storyCamCanceled = true;
    if (storyCamRecorder && storyCamRecorder.state === 'recording') {
        try { storyCamRecorder.stop(); } catch (_) {}
    }
    storyCamRecorder = null;
    storyCamChunks = [];
    stopStoryCameraTracks();
    document.getElementById('story-cam-wrap')?.classList.add('hidden');
    document.getElementById('story-cam-rec-btn')?.classList.remove('recording');
    const timerEl = document.getElementById('story-cam-timer');
    if (timerEl) timerEl.textContent = `00:00 / 00:${MAX_STORY_VIDEO_SECONDS}`;
    if (!storyDraftVideoUrl) {
        document.getElementById('story-video-picker-actions')?.classList.remove('hidden');
    }
};

window.clearDraftStoryVideo = function () {
    storyDraftVideoUrl = null;
    storyDraftVideoDuration = 0;
    storyDraftVideoThumb = '';
    storyDraftVideoMime = 'video/webm';
    revokeStoryVideoPreviewUrl();
    const vid = document.getElementById('story-video-preview');
    if (vid) {
        try { vid.pause(); } catch (_) {}
        vid.removeAttribute('src');
        vid.load();
    }
    document.getElementById('story-video-preview-wrap')?.classList.add('hidden');
    document.getElementById('story-video-compress-status')?.classList.add('hidden');
    document.getElementById('story-video-picker-actions')?.classList.remove('hidden');
};

function setStoryVideoDraftPreview(dataUrl, mime, durationSec, thumbUrl) {
    storyDraftVideoUrl = dataUrl;
    storyDraftVideoMime = String(mime || 'video/webm').split(';')[0].trim().toLowerCase();
    storyDraftVideoDuration = Math.min(MAX_STORY_VIDEO_SECONDS, Math.max(1, Math.round(Number(durationSec) || 5)));
    storyDraftVideoThumb = thumbUrl || '';

    revokeStoryVideoPreviewUrl();
    const vid = document.getElementById('story-video-preview');
    if (vid) {
        try {
            const b64 = dataUrl.split(',')[1] || '';
            const bin = atob(b64);
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
            const blob = new Blob([bytes], { type: storyDraftVideoMime });
            storyVideoPreviewBlobUrl = URL.createObjectURL(blob);
            vid.src = storyVideoPreviewBlobUrl;
        } catch (_) {
            vid.src = dataUrl;
        }
    }
    document.getElementById('story-cam-wrap')?.classList.add('hidden');
    document.getElementById('story-video-picker-actions')?.classList.add('hidden');
    document.getElementById('story-video-compress-status')?.classList.add('hidden');
    document.getElementById('story-video-preview-wrap')?.classList.remove('hidden');
}

function captureVideoFrameThumb(videoEl) {
    try {
        const vw = videoEl.videoWidth || 720;
        const vh = videoEl.videoHeight || 1280;
        const scale = Math.min(1, 360 / Math.max(vw, vh));
        const cw = Math.max(1, Math.round(vw * scale));
        const ch = Math.max(1, Math.round(vh * scale));
        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(videoEl, 0, 0, cw, ch);
        return canvas.toDataURL('image/jpeg', 0.74);
    } catch (_) {
        return '';
    }
}

async function compressImageForStory(file) {
    const rawDataUrl = await readFileAsDataUrl(file);
    const img = await loadImageElement(rawDataUrl);

    // کیفیت 720p HD (1280x720 یا 720x1280) برای استوری تصویری
    let compressed = canvasToJpegDataUrl(img, 1280, 0.86);
    if (compressed.length > MAX_STORY_IMAGE_DATA_URL_LENGTH) {
        compressed = canvasToJpegDataUrl(img, 1280, 0.74);
    }
    if (compressed.length > MAX_STORY_IMAGE_DATA_URL_LENGTH) {
        compressed = canvasToJpegDataUrl(img, 1080, 0.68);
    }
    if (compressed.length > MAX_STORY_IMAGE_DATA_URL_LENGTH) {
        compressed = canvasToJpegDataUrl(img, 960, 0.6);
    }
    if (compressed.length > MAX_STORY_IMAGE_DATA_URL_LENGTH) {
        throw new Error('IMAGE_TOO_LARGE');
    }
    return compressed;
}

async function compressVideoFileForStory(file, statusEl) {
    const srcUrl = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.src = srcUrl;
    video.playsInline = true;
    video.preload = 'auto';
    video.crossOrigin = 'anonymous';

    try {
        await new Promise((resolve, reject) => {
            video.onloadedmetadata = () => resolve();
            video.onerror = () => reject(new Error('VIDEO_LOAD_ERROR'));
        });

        const rawDuration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 10;
        const clippedDur = Math.min(MAX_STORY_VIDEO_SECONDS, Math.max(1, rawDuration));

        // تلاش برای گرفتن تصویر کوچک (تامبنیل) از فریم اول
        try {
            video.currentTime = Math.min(0.25, clippedDur / 3);
            await new Promise((res) => { video.onseeked = () => res(); setTimeout(res, 450); });
        } catch (_) {}
        const thumbUrl = captureVideoFrameThumb(video);

        // اگر فایل خودش زیر ۲۰ ثانیه و تا ~۳.۷ مگابایت باشد، مستقیم با کیفیت اصلی آپلود کن
        if (rawDuration <= MAX_STORY_VIDEO_SECONDS + 0.5 && file.size <= 3700000) {
            const directDataUrl = await readBlobAsDataUrl(file);
            if (isValidVideoDataUrl(directDataUrl) && directDataUrl.length <= MAX_STORY_VIDEO_DATA_URL_LENGTH) {
                return {
                    dataUrl: directDataUrl,
                    mime: file.type || 'video/mp4',
                    duration: Math.round(clippedDur),
                    thumb: thumbUrl
                };
            }
        }

        // فشرده‌سازی 720p HD (30fps) و برش خودکار حداکثر ۲۰ ثانیه داخل مرورگر
        if (typeof MediaRecorder === 'undefined') {
            throw new Error('STORY_VIDEO_TOO_LARGE');
        }

        const vw = video.videoWidth || 720;
        const vh = video.videoHeight || 1280;
        const longSide = Math.max(vw, vh);
        const shortSide = Math.min(vw, vh);
        const scale = Math.min(1, 1280 / longSide, 720 / shortSide);
        const cw = Math.max(2, Math.round((vw * scale) / 2) * 2);
        const ch = Math.max(2, Math.round((vh * scale) / 2) * 2);

        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        const canvasStream = canvas.captureStream(30);

        let mixedStream = canvasStream;
        try {
            const rawVidStream = video.captureStream ? video.captureStream() : (video.mozCaptureStream ? video.mozCaptureStream() : null);
            const audioTracks = rawVidStream ? rawVidStream.getAudioTracks() : [];
            if (audioTracks.length > 0) {
                mixedStream = new MediaStream([...canvasStream.getVideoTracks(), ...audioTracks]);
            }
        } catch (_) {}

        const mime = getSupportedVideoNoteMimeType() || 'video/webm';
        const videoBits = clippedDur > 15 ? 1150000 : (clippedDur > 10 ? 1450000 : 1800000);
        const chunks = [];
        const rec = new MediaRecorder(mixedStream, {
            ...(mime ? { mimeType: mime } : {}),
            videoBitsPerSecond: videoBits,
            audioBitsPerSecond: 96000
        });
        rec.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) chunks.push(e.data);
        };

        video.currentTime = 0;
        video.muted = false;
        video.volume = 1;

        let rafId = null;
        let stopped = false;

        const donePromise = new Promise((resolve) => {
            rec.onstop = () => resolve();
        });

        rec.start(250);
        await video.play().catch(async () => {
            video.muted = true;
            await video.play();
        });

        const startWall = Date.now();
        const drawFrame = () => {
            if (stopped) return;
            ctx.drawImage(video, 0, 0, cw, ch);
            const elapsedSec = Math.min(clippedDur, video.currentTime || ((Date.now() - startWall) / 1000));
            const pct = Math.min(99, Math.round((elapsedSec / clippedDur) * 100));
            if (statusEl) {
                statusEl.textContent = `${t('storyVideoCompressing')} ${formatNum(pct)}٪`;
            }
            if (video.ended || video.currentTime >= MAX_STORY_VIDEO_SECONDS || (Date.now() - startWall) >= (MAX_STORY_VIDEO_SECONDS + 0.4) * 1000) {
                stopped = true;
                try { video.pause(); } catch (_) {}
                if (rec.state === 'recording') {
                    try { rec.stop(); } catch (_) {}
                }
                return;
            }
            rafId = requestAnimationFrame(drawFrame);
        };
        rafId = requestAnimationFrame(drawFrame);

        await donePromise;
        if (rafId) cancelAnimationFrame(rafId);

        const outMime = (rec.mimeType || mime || 'video/webm').split(';')[0];
        const outBlob = new Blob(chunks, { type: outMime });
        const outDataUrl = await readBlobAsDataUrl(outBlob);
        if (!isValidVideoDataUrl(outDataUrl) || outDataUrl.length > MAX_STORY_VIDEO_DATA_URL_LENGTH) {
            throw new Error('STORY_VIDEO_TOO_LARGE');
        }

        return {
            dataUrl: outDataUrl,
            mime: outMime,
            duration: Math.round(clippedDur),
            thumb: thumbUrl
        };
    } finally {
        try { video.pause(); } catch (_) {}
        URL.revokeObjectURL(srcUrl);
    }
}

window.handleStoryVideoUpload = async function (event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const errEl = document.getElementById('story-create-error');
    const statusEl = document.getElementById('story-video-compress-status');
    const pubBtn = document.getElementById('publish-story-btn');
    if (errEl) errEl.classList.add('hidden');

    if (!file.type.startsWith('video/')) {
        if (errEl) {
            errEl.textContent = 'فقط فایل‌های ویدیویی مجاز هستند.';
            errEl.classList.remove('hidden');
        }
        return;
    }

    document.getElementById('story-video-picker-actions')?.classList.add('hidden');
    if (statusEl) {
        statusEl.textContent = t('storyVideoCompressing');
        statusEl.classList.remove('hidden');
    }
    if (pubBtn) pubBtn.disabled = true;

    try {
        const result = await compressVideoFileForStory(file, statusEl);
        setStoryVideoDraftPreview(result.dataUrl, result.mime, result.duration, result.thumb);
    } catch (err) {
        console.error(err);
        clearDraftStoryVideo();
        if (errEl) {
            errEl.textContent = t('storyVideoTooLarge');
            errEl.classList.remove('hidden');
        }
    } finally {
        if (pubBtn) pubBtn.disabled = false;
    }
};

window.openStoryCameraMode = async function () {
    const errEl = document.getElementById('story-create-error');
    if (errEl) errEl.classList.add('hidden');
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        if (errEl) {
            errEl.textContent = t('videoNoteCameraError');
            errEl.classList.remove('hidden');
        }
        return;
    }

    stopStoryCameraTracks();
    try {
        storyCamStream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: { ideal: storyCamFacingMode },
                width: { ideal: 720 },
                height: { ideal: 1280 },
                frameRate: { ideal: 30, max: 30 }
            },
            audio: TELEGRAM_CLEAN_AUDIO_CONSTRAINTS
        });
    } catch (_) {
        try {
            storyCamStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: storyCamFacingMode },
                audio: true
            });
        } catch (err) {
            console.error(err);
            if (errEl) {
                errEl.textContent = t('videoNoteCameraError');
                errEl.classList.remove('hidden');
            }
            return;
        }
    }

    const camPreview = document.getElementById('story-cam-preview');
    if (camPreview) {
        camPreview.srcObject = storyCamStream;
        camPreview.classList.toggle('is-mirrored', storyCamFacingMode === 'user');
        camPreview.play().catch(() => {});
    }
    const timerEl = document.getElementById('story-cam-timer');
    if (timerEl) timerEl.textContent = `00:00 / 00:${MAX_STORY_VIDEO_SECONDS}`;
    document.getElementById('story-video-picker-actions')?.classList.add('hidden');
    document.getElementById('story-video-preview-wrap')?.classList.add('hidden');
    document.getElementById('story-cam-wrap')?.classList.remove('hidden');
};

window.flipStoryCamera = async function () {
    if (storyCamRecorder && storyCamRecorder.state === 'recording') return;
    storyCamFacingMode = storyCamFacingMode === 'user' ? 'environment' : 'user';
    await window.openStoryCameraMode();
};

window.toggleStoryCameraRecording = function () {
    const recBtn = document.getElementById('story-cam-rec-btn');
    if (storyCamRecorder && storyCamRecorder.state === 'recording') {
        storyCamCanceled = false;
        try { storyCamRecorder.stop(); } catch (_) {}
        return;
    }

    if (!storyCamStream) return;
    storyCamChunks = [];
    storyCamCanceled = false;
    storyCamStartTime = Date.now();

    const videoTracks = storyCamStream.getVideoTracks();
    storyCamAudioPipeline = createStudioProcessedAudioPipeline(storyCamStream);
    const audioTracks = storyCamAudioPipeline?.stream?.getAudioTracks()?.length
        ? storyCamAudioPipeline.stream.getAudioTracks()
        : storyCamStream.getAudioTracks();
    const recordStream = new MediaStream([...videoTracks, ...audioTracks]);

    const mime = getSupportedVideoNoteMimeType() || 'video/webm';
    try {
        storyCamRecorder = new MediaRecorder(recordStream, {
            ...(mime ? { mimeType: mime } : {}),
            videoBitsPerSecond: 1350000,
            audioBitsPerSecond: 96000
        });
    } catch (_) {
        storyCamRecorder = new MediaRecorder(recordStream);
    }

    storyCamRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) storyCamChunks.push(e.data);
    };

    storyCamRecorder.onstop = async () => {
        const wasCanceled = storyCamCanceled;
        const durationSec = Math.min(MAX_STORY_VIDEO_SECONDS, Math.max(1, Math.round((Date.now() - storyCamStartTime) / 1000)));
        const outMime = (storyCamRecorder?.mimeType || mime || 'video/webm').split(';')[0];
        const chunksCopy = storyCamChunks.slice();
        const camPreview = document.getElementById('story-cam-preview');
        const thumb = camPreview ? captureVideoFrameThumb(camPreview) : '';

        storyCamRecorder = null;
        storyCamChunks = [];
        recBtn?.classList.remove('recording');
        stopStoryCameraTracks();
        document.getElementById('story-cam-wrap')?.classList.add('hidden');

        if (wasCanceled || chunksCopy.length === 0) return;

        try {
            const blob = new Blob(chunksCopy, { type: outMime });
            const dataUrl = await readBlobAsDataUrl(blob);
            if (!isValidVideoDataUrl(dataUrl) || dataUrl.length > MAX_STORY_VIDEO_DATA_URL_LENGTH) {
                throw new Error('STORY_VIDEO_TOO_LARGE');
            }
            setStoryVideoDraftPreview(dataUrl, outMime, durationSec, thumb);
        } catch (err) {
            console.error(err);
            clearDraftStoryVideo();
            const errEl = document.getElementById('story-create-error');
            if (errEl) {
                errEl.textContent = t('storyVideoTooLarge');
                errEl.classList.remove('hidden');
            }
        }
    };

    recBtn?.classList.add('recording');
    storyCamRecorder.start(250);

    storyCamTimerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - storyCamStartTime) / 1000);
        const timerEl = document.getElementById('story-cam-timer');
        if (timerEl) {
            timerEl.textContent = `${formatVoiceDuration(elapsed)} / 00:${MAX_STORY_VIDEO_SECONDS}`;
        }
        if (elapsed >= MAX_STORY_VIDEO_SECONDS) {
            storyCamCanceled = false;
            try { storyCamRecorder?.stop(); } catch (_) {}
        }
    }, 250);
};

window.openStoryCreateModal = function () {
    if (!currentUser || !storyCreateModalEl) return;
    storyDraftPhotoUrl = null;
    storyDraftBg = 'bg-grad-1';
    closeStoryCameraMode();
    clearDraftStoryVideo();
    document.getElementById('story-create-form')?.reset();
    document.getElementById('story-create-error')?.classList.add('hidden');
    const previewImg = document.getElementById('story-photo-preview');
    if (previewImg) {
        previewImg.src = '';
        previewImg.classList.add('hidden');
    }
    selectStoryBg('bg-grad-1');
    switchStoryCreateTab('text');
    const wasHidden = storyCreateModalEl.classList.contains('hidden');
    openAnimatedModal(storyCreateModalEl);
    if (wasHidden) pushOverlayHistory('story-create');
};

window.openStoryCreateFromViewer = function () {
    closeStoryViewer(true);
    openStoryCreateModal();
};

window.closeStoryCreateModal = function (instant = false) {
    if (!storyCreateModalEl) return;
    const wasOpen = !storyCreateModalEl.classList.contains('hidden') && !storyCreateModalEl.classList.contains('is-closing');
    storyDraftPhotoUrl = null;
    closeStoryCameraMode();
    clearDraftStoryVideo();
    closeAnimatedModal(storyCreateModalEl, instant);
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.switchStoryCreateTab = function (tab) {
    const safeTab = tab === 'photo' ? 'photo' : (tab === 'video' ? 'video' : 'text');
    if (storyDraftTab === 'video' && safeTab !== 'video') {
        closeStoryCameraMode();
    }
    storyDraftTab = safeTab;
    document.getElementById('story-text-panel')?.classList.toggle('hidden', safeTab !== 'text');
    document.getElementById('story-photo-panel')?.classList.toggle('hidden', safeTab !== 'photo');
    document.getElementById('story-video-panel')?.classList.toggle('hidden', safeTab !== 'video');
    document.getElementById('tab-story-text')?.classList.toggle('active', safeTab === 'text');
    document.getElementById('tab-story-photo')?.classList.toggle('active', safeTab === 'photo');
    document.getElementById('tab-story-video')?.classList.toggle('active', safeTab === 'video');
    document.getElementById('story-create-error')?.classList.add('hidden');
};

window.selectStoryBg = function (bgClass) {
    storyDraftBg = bgClass || 'bg-grad-1';
    const preview = document.getElementById('story-text-preview');
    if (preview) {
        ['bg-grad-1', 'bg-grad-2', 'bg-grad-3', 'bg-grad-4', 'bg-grad-5', 'bg-grad-6'].forEach((c) => preview.classList.remove(c));
        preview.classList.add(storyDraftBg);
    }
    document.querySelectorAll('#story-bg-swatches .story-bg-dot').forEach((btn) => {
        btn.classList.toggle('selected', btn.dataset.bg === storyDraftBg);
    });
};

window.handleStoryPhotoUpload = async function (event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const errEl = document.getElementById('story-create-error');
    if (errEl) errEl.classList.add('hidden');

    if (!file.type.startsWith('image/')) {
        if (errEl) {
            errEl.textContent = 'فقط فایل‌های تصویری مجاز هستند.';
            errEl.classList.remove('hidden');
        }
        return;
    }

    try {
        const compressed = await compressImageForStory(file);
        storyDraftPhotoUrl = compressed;
        const imgEl = document.getElementById('story-photo-preview');
        if (imgEl) {
            imgEl.src = compressed;
            imgEl.classList.remove('hidden');
        }
    } catch (err) {
        console.error(err);
        if (errEl) {
            errEl.textContent = 'خطا در پردازش عکس استوری. تصویر سبک‌تری انتخاب کنید.';
            errEl.classList.remove('hidden');
        }
    }
};

window.publishStory = async function (event) {
    event.preventDefault();
    if (!currentUser || !firebaseReady) return;

    const errEl = document.getElementById('story-create-error');
    const pubBtn = document.getElementById('publish-story-btn');
    if (errEl) errEl.classList.add('hidden');

    const now = Date.now();
    const payload = {
        uid: currentUser.uid,
        username: currentUser.username,
        key: currentUser.key,
        type: storyDraftTab,
        createdAt: now,
        expiresAt: now + STORY_DURATION_MS
    };

    let mediaDataToUpload = null;
    let mediaMimeToUpload = '';

    if (storyDraftTab === 'text') {
        const txt = (document.getElementById('story-text-input')?.value || '').trim();
        if (!txt) {
            if (errEl) {
                errEl.textContent = 'لطفاً متن استوری را وارد کنید.';
                errEl.classList.remove('hidden');
            }
            return;
        }
        payload.text = txt.slice(0, 220);
        payload.bg = storyDraftBg;
    } else if (storyDraftTab === 'photo') {
        if (!isValidImageDataUrl(storyDraftPhotoUrl)) {
            if (errEl) {
                errEl.textContent = 'لطفاً ابتدا یک عکس برای استوری انتخاب کنید.';
                errEl.classList.remove('hidden');
            }
            return;
        }
        mediaDataToUpload = storyDraftPhotoUrl;
        mediaMimeToUpload = 'image/jpeg';
        payload.mediaRef = true;
        const cap = (document.getElementById('story-caption-input')?.value || '').trim();
        if (cap) payload.text = cap.slice(0, 140);
    } else {
        if (!isValidVideoDataUrl(storyDraftVideoUrl)) {
            if (errEl) {
                errEl.textContent = 'لطفاً ابتدا یک ویدیو انتخاب یا با دوربین ضبط کنید.';
                errEl.classList.remove('hidden');
            }
            return;
        }
        mediaDataToUpload = storyDraftVideoUrl;
        mediaMimeToUpload = storyDraftVideoMime || 'video/webm';
        payload.mediaRef = true;
        payload.videoMime = mediaMimeToUpload;
        payload.videoDuration = storyDraftVideoDuration || 10;
        if (isValidImageDataUrl(storyDraftVideoThumb)) {
            payload.thumb = storyDraftVideoThumb;
        }
        const cap = (document.getElementById('story-video-caption-input')?.value || '').trim();
        if (cap) payload.text = cap.slice(0, 140);
    }

    if (pubBtn) pubBtn.disabled = true;
    try {
        if (storyDraftTab === 'photo' && mediaDataToUpload) {
            const thumb = await createStoryReplyThumb(mediaDataToUpload);
            if (isValidImageDataUrl(thumb)) payload.thumb = thumb;
        }

        const storyRef = fb.push(fb.ref(db, `stories/${currentUser.uid}`));
        const storyId = storyRef.key;

        if (mediaDataToUpload && storyId) {
            await fb.set(fb.ref(db, `storyMedia/${currentUser.uid}/${storyId}`), {
                data: mediaDataToUpload,
                mime: mediaMimeToUpload,
                createdAt: now
            });
            // ذخیره فوری در کش دائمی همین دستگاه تا دیگر هیچ‌وقت از سرور دانلود نشود
            putCachedStoryMedia(currentUser.uid, storyId, mediaDataToUpload, mediaMimeToUpload);
        }

        await fb.set(storyRef, payload);
        closeStoryCreateModal();
        showChatNotice(t('storyPublishedNotice'), true, 2800);
    } catch (err) {
        console.error(err);
        if (errEl) {
            errEl.textContent = isPermissionDeniedError(err)
                ? 'برای فعال‌سازی کش و استوری HD، قوانین جدید فایربیس ("stories" و "storyMedia") را Publish کنید.'
                : 'خطا در انتشار استوری! اتصال اینترنت را بررسی کنید.';
            errEl.classList.remove('hidden');
        }
    } finally {
        if (pubBtn) pubBtn.disabled = false;
    }
};

function formatStoryRelativeTime(ts) {
    if (typeof ts !== 'number' || !ts) return t('storyJustNow');
    const diffMin = Math.max(0, Math.floor((Date.now() - ts) / 60000));
    if (diffMin < 1) return t('storyJustNow');
    if (diffMin < 60) return isEnglish() ? `${diffMin}m ago` : `${formatNum(diffMin)} دقیقه پیش`;
    const hrs = Math.floor(diffMin / 60);
    return isEnglish() ? `${hrs}h ago` : `${formatNum(hrs)} ساعت پیش`;
}

function stopStoryProgressTimer() {
    if (storyAdvanceTimer) {
        clearTimeout(storyAdvanceTimer);
        storyAdvanceTimer = null;
    }
}

let storyViewerCloseTimer = null;
let storiesStripDirty = false;
let suppressNextStoryTapUntil = 0;
let storyViewersSheetEl = null;

function flushSeenStoriesIfDirty() {
    if (!storiesStripDirty) return;
    storiesStripDirty = false;
    saveSeenStories();
    renderStoriesStrip();
}

function getActiveStoryFillEl() {
    return document.querySelector('#story-progress-bars .story-progress-fill[data-active="1"]');
}

function stopActiveStoryVideo() {
    if (!activeStoryVideoEl) return;
    try { activeStoryVideoEl.pause(); } catch (_) {}
    activeStoryVideoEl = null;
}

function getStoryVideoObjectUrl(storyId, dataUrl, mime) {
    const cacheKey = `${storyId}_${dataUrl.length}`;
    if (STORY_VIDEO_BLOB_CACHE.has(cacheKey)) {
        return STORY_VIDEO_BLOB_CACHE.get(cacheKey);
    }
    try {
        const b64 = dataUrl.split(',')[1] || '';
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
        const blob = new Blob([bytes], { type: mime || 'video/webm' });
        const url = URL.createObjectURL(blob);
        STORY_VIDEO_BLOB_CACHE.set(cacheKey, url);
        return url;
    } catch (_) {
        return dataUrl;
    }
}

function updateStoryMuteButtonUI() {
    const muteBtn = document.getElementById('story-mute-btn');
    if (!muteBtn) return;
    muteBtn.innerHTML = storyVideoMuted
        ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>'
        : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';
    muteBtn.classList.toggle('is-muted', storyVideoMuted);
}

window.toggleStoryVideoMute = function () {
    storyVideoMuted = !storyVideoMuted;
    if (activeStoryVideoEl) {
        activeStoryVideoEl.muted = storyVideoMuted;
        if (!storyVideoMuted && activeStoryVideoEl.paused && !storyPaused) {
            activeStoryVideoEl.play().catch(() => {});
        }
    }
    updateStoryMuteButtonUI();
};

function pauseStoryPlayback(showPauseIndicator = false) {
    if (storyPaused) return;
    storyPaused = true;
    stopStoryProgressTimer();
    if (activeStoryVideoEl) {
        try { activeStoryVideoEl.pause(); } catch (_) {}
    }
    const elapsed = Math.max(0, Date.now() - storyProgressStart);
    storyRemainingMs = Math.max(250, storyRemainingMs - elapsed);
    const totalMs = Math.max(1000, storyCurrentTotalMs || STORY_VIEW_MS);
    const activeFill = getActiveStoryFillEl();
    if (activeFill) {
        const progress = Math.min(1, Math.max(0, (totalMs - storyRemainingMs) / totalMs));
        activeFill.style.transition = 'none';
        activeFill.style.transform = `scaleX(${progress.toFixed(4)})`;
    }
    if (showPauseIndicator) {
        storyViewerOverlayEl?.querySelector('.story-viewer-card')?.classList.add('is-hold-paused');
    }
}

function resumeStoryPlayback() {
    const cardEl = storyViewerOverlayEl?.querySelector('.story-viewer-card');
    cardEl?.classList.remove('is-hold-paused');
    if (!storyPaused) return;
    if (!storyViewerOverlayEl || storyViewerOverlayEl.classList.contains('hidden')) return;
    if (storyViewersSheetEl && !storyViewersSheetEl.classList.contains('hidden')) return;
    if (document.activeElement && document.activeElement.id === 'story-reply-input') return;
    storyPaused = false;
    if (activeStoryVideoEl) {
        activeStoryVideoEl.play().catch(() => {});
    }
    startStoryCountdown();
}

function openStoryViewer(authorUid, authorUser) {
    if (!storyViewerOverlayEl || !currentUser) return;
    const list = getActiveStoriesForUid(authorUid);
    if (list.length === 0) return;

    if (storyViewerCloseTimer) {
        clearTimeout(storyViewerCloseTimer);
        storyViewerCloseTimer = null;
    }

    storyViewerAuthor = authorUser;
    storyViewerQueue = list;
    const firstUnseenIdx = list.findIndex((s) => !seenStoryIds.has(s.id));
    storyViewerIndex = firstUnseenIdx >= 0 ? firstUnseenIdx : 0;
    storyPaused = false;

    const wasHidden = storyViewerOverlayEl.classList.contains('hidden');
    storyViewerOverlayEl.classList.remove('is-closing');
    document.body.classList.add('story-viewer-open');
    markAppAnimating(380);
    ensureTelegramStoryViewerExtras();
    renderActiveStorySlide();
    storyViewerOverlayEl.classList.remove('hidden');
    if (wasHidden) pushOverlayHistory('story-viewer');
}

window.closeStoryViewer = function (instant = false) {
    stopStoryProgressTimer();
    stopActiveStoryVideo();
    closeStoryViewersSheet(true);
    if (!storyViewerOverlayEl) return;
    const wasOpen = !storyViewerOverlayEl.classList.contains('hidden') && !storyViewerOverlayEl.classList.contains('is-closing');
    if (!wasOpen && !instant) return;

    if (storyViewerCloseTimer) {
        clearTimeout(storyViewerCloseTimer);
        storyViewerCloseTimer = null;
    }

    storyViewerOverlayEl.querySelector('.story-viewer-card')?.classList.remove('is-hold-paused');
    storyPaused = false;

    if (instant) {
        storyViewerOverlayEl.classList.remove('is-closing');
        storyViewerOverlayEl.classList.add('hidden');
        document.body.classList.remove('story-viewer-open');
        storyViewerQueue = [];
        storyViewerAuthor = null;
        flushSeenStoriesIfDirty();
    } else {
        markAppAnimating(300);
        storyViewerOverlayEl.classList.add('is-closing');
        storyViewerCloseTimer = setTimeout(() => {
            storyViewerCloseTimer = null;
            storyViewerOverlayEl.classList.add('hidden');
            storyViewerOverlayEl.classList.remove('is-closing');
            document.body.classList.remove('story-viewer-open');
            storyViewerQueue = [];
            storyViewerAuthor = null;
            flushSeenStoriesIfDirty();
        }, 240);
    }

    if (wasOpen) popOverlayHistoryIfManual(instant);
};

function renderActiveStorySlide() {
    stopStoryProgressTimer();
    closeStoryViewersSheet(true);
    const story = storyViewerQueue[storyViewerIndex];
    if (!story || !storyViewerAuthor || !currentUser) {
        closeStoryViewer();
        return;
    }

    storyPaused = false;
    storyViewerOverlayEl?.querySelector('.story-viewer-card')?.classList.remove('is-hold-paused');

    const isMine = storyViewerAuthor.uid === currentUser.uid;
    if (!seenStoryIds.has(story.id)) {
        seenStoryIds.add(story.id);
        storiesStripDirty = true;
    }

    if (!isMine && firebaseReady) {
        fb.set(fb.ref(db, `stories/${storyViewerAuthor.uid}/${story.id}/viewers/${currentUser.uid}`), true).catch(() => {});
    }

    const avEl = document.getElementById('story-viewer-avatar');
    const nameEl = document.getElementById('story-viewer-name');
    const timeEl = document.getElementById('story-viewer-time');
    const delBtn = document.getElementById('story-delete-btn');
    const addMoreBtn = document.getElementById('story-add-more-btn');
    const viewsBadge = document.getElementById('story-views-badge');
    const replyForm = document.getElementById('story-reply-form');
    const contentEl = document.getElementById('story-viewer-content');
    const barsEl = document.getElementById('story-progress-bars');

    applyAvatarToElement(avEl, storyViewerAuthor);
    if (nameEl) nameEl.textContent = getUserDisplayLabel(storyViewerAuthor);
    if (timeEl) timeEl.textContent = formatStoryRelativeTime(story.createdAt);
    if (delBtn) delBtn.classList.toggle('hidden', !isMine);
    if (addMoreBtn) addMoreBtn.classList.toggle('hidden', !isMine);

    if (viewsBadge) {
        if (isMine) {
            const viewerUids = story.viewers && typeof story.viewers === 'object'
                ? Object.keys(story.viewers).filter((u) => u && u !== currentUser.uid && story.viewers[u])
                : [];
            viewsBadge.textContent = '';
            if (viewerUids.length > 0) {
                const miniStack = document.createElement('span');
                miniStack.className = 'tg-viewers-mini-stack';
                viewerUids.slice(0, 3).forEach((vUid) => {
                    const u = resolveUserByUid(vUid);
                    const av = createAvatarElement(u, (u?.username || 'U').charAt(0).toUpperCase());
                    av.classList.add('tg-viewer-mini-av');
                    miniStack.appendChild(av);
                });
                viewsBadge.appendChild(miniStack);
            }
            const lblSpan = document.createElement('span');
            lblSpan.textContent = `${formatNum(viewerUids.length)}${t('storyViewsSuffix')}`;
            viewsBadge.appendChild(lblSpan);
            viewsBadge.classList.remove('hidden');
            viewsBadge.classList.add('clickable');
            viewsBadge.setAttribute('role', 'button');
            viewsBadge.setAttribute('tabindex', '0');
            viewsBadge.onclick = (e) => {
                e.stopPropagation();
                openStoryViewersSheet();
            };
        } else {
            viewsBadge.classList.add('hidden');
            viewsBadge.classList.remove('clickable');
            viewsBadge.onclick = null;
        }
    }

    if (replyForm) {
        replyForm.classList.toggle('hidden', isMine);
        const inp = document.getElementById('story-reply-input');
        if (inp) inp.value = '';
    }

    stopActiveStoryVideo();
    const slideToken = ++storySlideRenderToken;
    const muteBtn = document.getElementById('story-mute-btn');
    const isVideoStory = story.type === 'video';
    const isPhotoStory = story.type === 'photo';
    if (muteBtn) {
        muteBtn.classList.toggle('hidden', !isVideoStory);
        if (isVideoStory) updateStoryMuteButtonUI();
    }

    let slideDurationMs = STORY_VIEW_MS;
    if (isVideoStory) {
        const savedDurSec = Number(story.videoDuration);
        slideDurationMs = Number.isFinite(savedDurSec) && savedDurSec > 0
            ? Math.min(MAX_STORY_VIDEO_SECONDS * 1000, Math.max(2000, Math.round(savedDurSec * 1000)))
            : 10000;
    }

    const mountStoryVideo = (dataUrl, mime) => {
        if (!contentEl) return;
        contentEl.textContent = '';
        contentEl.className = 'story-viewer-content is-video-story';
        const vid = document.createElement('video');
        vid.className = 'story-viewer-video';
        vid.playsInline = true;
        vid.setAttribute('playsinline', '');
        vid.setAttribute('webkit-playsinline', '');
        vid.autoplay = true;
        vid.muted = storyVideoMuted;
        vid.src = getStoryVideoObjectUrl(story.id, dataUrl, mime || story.videoMime || 'video/webm');
        activeStoryVideoEl = vid;

        vid.addEventListener('loadedmetadata', () => {
            if (activeStoryVideoEl !== vid) return;
            if (Number.isFinite(vid.duration) && vid.duration > 0.5) {
                const realMs = Math.min(MAX_STORY_VIDEO_SECONDS * 1000, Math.max(1800, Math.round(vid.duration * 1000)));
                if (Math.abs(realMs - storyCurrentTotalMs) > 600) {
                    storyCurrentTotalMs = realMs;
                    storyRemainingMs = realMs;
                    if (!storyPaused) startStoryCountdown();
                }
            }
        }, { once: true });

        vid.addEventListener('ended', () => {
            if (activeStoryVideoEl === vid && !storyPaused) {
                navigateStory(1);
            }
        });

        contentEl.appendChild(vid);
        if (typeof story.text === 'string' && story.text.trim()) {
            const cap = document.createElement('div');
            cap.className = 'story-viewer-caption';
            cap.textContent = story.text.trim();
            contentEl.appendChild(cap);
        }

        vid.play().catch(() => {
            if (activeStoryVideoEl !== vid) return;
            storyVideoMuted = true;
            vid.muted = true;
            updateStoryMuteButtonUI();
            vid.play().catch(() => {});
        });
    };

    const mountStoryPhoto = (dataUrl) => {
        if (!contentEl) return;
        contentEl.textContent = '';
        contentEl.className = 'story-viewer-content';
        const img = document.createElement('img');
        img.className = 'story-viewer-photo';
        img.src = dataUrl;
        img.alt = 'استوری';
        img.decoding = 'async';
        contentEl.appendChild(img);
        if (typeof story.text === 'string' && story.text.trim()) {
            const cap = document.createElement('div');
            cap.className = 'story-viewer-caption';
            cap.textContent = story.text.trim();
            contentEl.appendChild(cap);
        }
    };

    let waitingForAsyncMedia = false;

    if (contentEl) {
        contentEl.textContent = '';
        contentEl.className = 'story-viewer-content';

        if (isVideoStory || isPhotoStory) {
            const syncMedia = getSyncStoryMedia(storyViewerAuthor.uid, story);
            if (syncMedia && syncMedia.data) {
                if (isVideoStory) {
                    mountStoryVideo(syncMedia.data, syncMedia.mime);
                } else {
                    mountStoryPhoto(syncMedia.data);
                }
            } else {
                waitingForAsyncMedia = true;
                contentEl.classList.add('is-story-loading');
                if (isValidImageDataUrl(story.thumb)) {
                    const blurImg = document.createElement('img');
                    blurImg.className = 'story-viewer-photo story-loading-blur';
                    blurImg.src = story.thumb;
                    blurImg.alt = '';
                    contentEl.appendChild(blurImg);
                }
                const spinner = document.createElement('div');
                spinner.className = 'story-loading-spinner';
                contentEl.appendChild(spinner);

                resolveStoryMedia(storyViewerAuthor.uid, story).then((loaded) => {
                    if (slideToken !== storySlideRenderToken) return;
                    if (!storyViewerOverlayEl || storyViewerOverlayEl.classList.contains('hidden')) return;
                    if (loaded && loaded.data) {
                        if (isVideoStory) {
                            mountStoryVideo(loaded.data, loaded.mime);
                        } else {
                            mountStoryPhoto(loaded.data);
                        }
                        if (!storyPaused) startStoryCountdown();
                    } else {
                        contentEl.textContent = '';
                        contentEl.className = 'story-viewer-content bg-grad-5';
                        const p = document.createElement('p');
                        p.className = 'story-viewer-text';
                        p.textContent = isEnglish() ? 'Story media unavailable' : 'فایل این استوری در دسترس نیست';
                        contentEl.appendChild(p);
                        if (!storyPaused) startStoryCountdown();
                    }
                });
            }
        } else {
            contentEl.classList.add(story.bg || 'bg-grad-1');
            const p = document.createElement('p');
            p.className = 'story-viewer-text';
            p.textContent = story.text || '';
            contentEl.appendChild(p);
        }
    }

    if (barsEl) {
        const frag = document.createDocumentFragment();
        storyViewerQueue.forEach((_, idx) => {
            const bar = document.createElement('div');
            bar.className = 'story-progress-track';
            const fill = document.createElement('div');
            fill.className = 'story-progress-fill';
            if (idx < storyViewerIndex) {
                fill.style.transform = 'scaleX(1)';
            } else if (idx === storyViewerIndex) {
                fill.style.transform = 'scaleX(0)';
                fill.dataset.active = '1';
            } else {
                fill.style.transform = 'scaleX(0)';
            }
            bar.appendChild(fill);
            frag.appendChild(bar);
        });
        barsEl.replaceChildren(frag);
    }

    preloadAdjacentStoryMedia();
    storyCurrentTotalMs = slideDurationMs;
    storyRemainingMs = slideDurationMs;
    if (!waitingForAsyncMedia) {
        startStoryCountdown();
    }
}

function startStoryCountdown() {
    stopStoryProgressTimer();
    const activeFill = getActiveStoryFillEl();
    storyProgressStart = Date.now();
    const totalMs = Math.max(1000, storyCurrentTotalMs || STORY_VIEW_MS);
    if (activeFill) {
        const startRatio = Math.min(1, Math.max(0, (totalMs - storyRemainingMs) / totalMs));
        activeFill.style.transition = 'none';
        activeFill.style.transform = `scaleX(${startRatio.toFixed(4)})`;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                if (storyPaused || !activeFill.isConnected) return;
                activeFill.style.transition = `transform ${storyRemainingMs}ms linear`;
                activeFill.style.transform = 'scaleX(1)';
            });
        });
    }
    storyAdvanceTimer = setTimeout(() => {
        navigateStory(1);
    }, storyRemainingMs);
}

function getOrderedStoryAuthors() {
    if (!currentUser) return [];
    const authors = [];
    const myStories = getActiveStoriesForUid(currentUser.uid);
    if (myStories.length > 0) {
        authors.push({ uid: currentUser.uid, user: currentUser, stories: myStories });
    }
    const contactAuthors = [];
    Object.values(contactsMap).forEach((c) => {
        if (!c || !c.uid || c.uid === currentUser.uid || blockedUsersMap[c.uid]) return;
        const list = getActiveStoriesForUid(c.uid);
        if (list.length === 0) return;
        const live = contactProfilesMap[c.key] || c;
        const hasUnseen = list.some((s) => !seenStoryIds.has(s.id));
        const latestTs = Number(list[list.length - 1]?.createdAt) || 0;
        contactAuthors.push({ uid: live.uid || c.uid, user: live, stories: list, hasUnseen, latestTs });
    });
    contactAuthors
        .sort((a, b) => Number(b.hasUnseen) - Number(a.hasUnseen) || b.latestTs - a.latestTs)
        .forEach(({ uid, user, stories }) => authors.push({ uid, user, stories }));
    return authors;
}

let storyAnimToggle = false;
const STORY_ANIM_CLASSES = [
    'story-slide-next-a', 'story-slide-next-b',
    'story-slide-prev-a', 'story-slide-prev-b',
    'story-switch-next-a', 'story-switch-next-b',
    'story-switch-prev-a', 'story-switch-prev-b'
];

function triggerStoryTransitionAnim(targetEl, baseClass) {
    if (!targetEl) return;
    storyAnimToggle = !storyAnimToggle;
    const cls = `${baseClass}-${storyAnimToggle ? 'a' : 'b'}`;
    targetEl.classList.remove(...STORY_ANIM_CLASSES);
    targetEl.classList.add(cls);
}

function preloadAdjacentStoryMedia() {
    const nextStory = storyViewerQueue[storyViewerIndex + 1];
    if (nextStory && nextStory.type === 'photo' && isValidImageDataUrl(nextStory.image)) {
        const pre = new Image();
        pre.src = nextStory.image;
    }
}

function ensureTelegramStoryViewerExtras() {
    if (!storyViewerOverlayEl) return;
    // دکمه‌های ناوبری چپ/راست در دسکتاپ مثل تلگرام
    if (!storyViewerOverlayEl.querySelector('.tg-story-desktop-nav')) {
        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'tg-story-desktop-nav prev';
        prevBtn.setAttribute('aria-label', 'Previous');
        prevBtn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>';
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateStory(-1);
        });

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'tg-story-desktop-nav next';
        nextBtn.setAttribute('aria-label', 'Next');
        nextBtn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>';
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateStory(1);
        });

        storyViewerOverlayEl.append(prevBtn, nextBtn);
    }

    // دکمه قلب واکنش سریع در نوار پایین استوری (سبک تلگرام)
    const replyForm = document.getElementById('story-reply-form');
    if (replyForm && !replyForm.querySelector('.tg-story-heart-btn')) {
        const heartBtn = document.createElement('button');
        heartBtn.type = 'button';
        heartBtn.className = 'tg-story-heart-btn';
        heartBtn.title = '❤️';
        heartBtn.setAttribute('aria-label', 'Like story');
        heartBtn.textContent = '❤️';
        heartBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            sendQuickStoryHeart(heartBtn);
        });
        replyForm.appendChild(heartBtn);
    }
}

async function sendQuickStoryHeart(btnEl) {
    const story = storyViewerQueue[storyViewerIndex];
    if (!story || !storyViewerAuthor || !currentUser || !firebaseReady) return;
    if (storyViewerAuthor.uid === currentUser.uid) return;

    triggerHaptic(18);
    if (btnEl) {
        btnEl.classList.remove('pop');
        void btnEl.offsetWidth;
        btnEl.classList.add('pop');
    }

    const stageEl = document.getElementById('story-viewer-stage');
    if (stageEl) {
        const floater = document.createElement('span');
        floater.className = 'tg-story-floating-heart';
        floater.textContent = '❤️';
        stageEl.appendChild(floater);
        setTimeout(() => floater.remove(), 850);
    }

    const target = storyViewerAuthor;
    const roomId = getPrivateRoomId(currentUser.uid, target.uid);
    const timeStr = getCurrentTime();
    const storyReply = {
        storyId: story.id,
        authorUid: target.uid,
        authorName: getUserDisplayLabel(target).slice(0, 40),
        type: story.type === 'photo' ? 'photo' : 'text',
        bg: story.bg || 'bg-grad-1',
        text: typeof story.text === 'string' ? story.text.slice(0, 140) : '',
        caption: story.type === 'photo' && typeof story.text === 'string' ? story.text.slice(0, 120) : ''
    };
    if (story.type === 'photo' && isValidImageDataUrl(story.image)) {
        storyReply.thumb = await createStoryReplyThumb(story.image);
    }

    try {
        await fb.push(fb.ref(db, `messages/${roomId}`), {
            text: '❤️',
            storyReply,
            senderUid: currentUser.uid,
            senderKey: currentUser.key,
            senderName: currentUser.username,
            time: timeStr,
            timestamp: fb.serverTimestamp()
        });
        syncPrivateChatContacts(target, `❤️ ${t('repliedToStoryShort')}`, timeStr);
        showChatNotice(t('storyHeartSent'), true, 1800);
    } catch (_) {}
}

window.navigateStory = function (delta) {
    if (Date.now() < suppressNextStoryTapUntil) return;
    if (!storyViewerQueue.length) return;
    const nextIdx = storyViewerIndex + delta;
    const cardEl = storyViewerOverlayEl?.querySelector('.story-viewer-card');
    const contentEl = document.getElementById('story-viewer-content');

    if (nextIdx < 0) {
        const authors = getOrderedStoryAuthors();
        const curAuthorIdx = authors.findIndex((a) => a.uid === storyViewerAuthor?.uid);
        if (curAuthorIdx > 0) {
            const prevAuthor = authors[curAuthorIdx - 1];
            storyViewerAuthor = prevAuthor.user;
            storyViewerQueue = prevAuthor.stories;
            storyViewerIndex = prevAuthor.stories.length - 1;
            renderActiveStorySlide();
            triggerStoryTransitionAnim(cardEl, 'story-switch-prev');
            return;
        }
        storyViewerIndex = 0;
        renderActiveStorySlide();
        triggerStoryTransitionAnim(contentEl, 'story-slide-prev');
    } else if (nextIdx >= storyViewerQueue.length) {
        const authors = getOrderedStoryAuthors();
        const curAuthorIdx = authors.findIndex((a) => a.uid === storyViewerAuthor?.uid);
        if (curAuthorIdx >= 0 && curAuthorIdx < authors.length - 1) {
            const nextAuthor = authors[curAuthorIdx + 1];
            storyViewerAuthor = nextAuthor.user;
            storyViewerQueue = nextAuthor.stories;
            const firstUnseen = nextAuthor.stories.findIndex((s) => !seenStoryIds.has(s.id));
            storyViewerIndex = firstUnseen >= 0 ? firstUnseen : 0;
            renderActiveStorySlide();
            triggerStoryTransitionAnim(cardEl, 'story-switch-next');
            return;
        }
        closeStoryViewer();
    } else {
        storyViewerIndex = nextIdx;
        renderActiveStorySlide();
        triggerStoryTransitionAnim(contentEl, delta > 0 ? 'story-slide-next' : 'story-slide-prev');
    }
};

function resolveUserByUid(uid) {
    if (!uid) return null;
    if (currentUser && currentUser.uid === uid) return currentUser;
    const contact = Object.values(contactsMap).find((c) => c && c.uid === uid);
    if (contact) {
        return contactProfilesMap[contact.key] || contact;
    }
    for (const group of Object.values(groupDetailsMap)) {
        const m = group?.members?.[uid];
        if (m && m.username) {
            return (m.key && (contactProfilesMap[m.key] || senderProfilesCache.get(m.key))) || {
                uid: m.uid,
                username: m.username,
                key: m.key || m.username.toLowerCase()
            };
        }
    }
    return null;
}

function ensureStoryViewersSheet() {
    if (storyViewersSheetEl && storyViewersSheetEl.isConnected) return storyViewersSheetEl;
    const cardEl = storyViewerOverlayEl?.querySelector('.story-viewer-card');
    if (!cardEl) return null;

    const sheet = document.createElement('div');
    sheet.id = 'story-viewers-sheet';
    sheet.className = 'story-viewers-sheet hidden';
    sheet.addEventListener('click', (e) => {
        if (e.target === sheet) closeStoryViewersSheet();
    });

    const box = document.createElement('div');
    box.className = 'story-viewers-box';
    box.addEventListener('click', (e) => e.stopPropagation());

    const header = document.createElement('div');
    header.className = 'story-viewers-header';

    const title = document.createElement('h4');
    title.id = 'story-viewers-title';
    title.textContent = t('storyViewersTitle');

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'icon-btn tg-settings-close-btn';
    closeBtn.setAttribute('aria-label', t('close'));
    closeBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
    closeBtn.addEventListener('click', () => closeStoryViewersSheet());

    header.append(title, closeBtn);

    const list = document.createElement('div');
    list.id = 'story-viewers-list';
    list.className = 'story-viewers-list';

    box.append(header, list);
    sheet.appendChild(box);
    cardEl.appendChild(sheet);
    storyViewersSheetEl = sheet;
    return sheet;
}

function refreshStoryViewsBadgeUI() {
    const viewsBadge = document.getElementById('story-views-badge');
    const story = storyViewerQueue[storyViewerIndex];
    if (!viewsBadge || !story || !currentUser || storyViewerAuthor?.uid !== currentUser.uid) return;
    const viewerUids = story.viewers && typeof story.viewers === 'object'
        ? Object.keys(story.viewers).filter((u) => u && u !== currentUser.uid && story.viewers[u])
        : [];
    viewsBadge.textContent = '';
    if (viewerUids.length > 0) {
        const miniStack = document.createElement('span');
        miniStack.className = 'tg-viewers-mini-stack';
        viewerUids.slice(0, 3).forEach((vUid) => {
            const u = resolveUserByUid(vUid);
            const av = createAvatarElement(u, (u?.username || 'U').charAt(0).toUpperCase());
            av.classList.add('tg-viewer-mini-av');
            miniStack.appendChild(av);
        });
        viewsBadge.appendChild(miniStack);
    }
    const lblSpan = document.createElement('span');
    lblSpan.textContent = `${formatNum(viewerUids.length)}${t('storyViewsSuffix')}`;
    viewsBadge.appendChild(lblSpan);
}

function populateStoryViewersSheetList(story) {
    if (!story || !currentUser) return;
    const viewerUids = story.viewers && typeof story.viewers === 'object'
        ? Object.keys(story.viewers).filter((u) => u && u !== currentUser.uid && story.viewers[u])
        : [];

    const titleEl = document.getElementById('story-viewers-title');
    if (titleEl) {
        titleEl.textContent = `${t('storyViewersTitle')} (${formatNum(viewerUids.length)})`;
    }

    const listEl = document.getElementById('story-viewers-list');
    if (!listEl) return;
    listEl.textContent = '';
    if (viewerUids.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'story-viewers-empty';
        empty.textContent = t('noStoryViewsYet');
        listEl.appendChild(empty);
        return;
    }

    const frag = document.createDocumentFragment();
    viewerUids.forEach((uid) => {
        const user = resolveUserByUid(uid);
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'story-viewer-row';

        const av = createAvatarElement(user, (user?.username || 'U').charAt(0).toUpperCase());
        const info = document.createElement('div');
        info.className = 'story-viewer-row-info';

        const nameEl = document.createElement('span');
        nameEl.className = 'story-viewer-row-name';
        nameEl.textContent = user ? getUserDisplayLabel(user) : `${isEnglish() ? 'User' : 'کاربر'} (${uid.slice(0, 6)})`;

        const subEl = document.createElement('span');
        subEl.className = 'story-viewer-row-sub';
        subEl.setAttribute('dir', 'ltr');
        subEl.textContent = user?.username ? `@${user.username}` : '';

        info.append(nameEl, subEl);
        row.append(av, info);

        if (user && user.uid && user.key) {
            row.addEventListener('click', () => {
                closeStoryViewersSheet(true);
                closeStoryViewer(true);
                selectRoom(getPrivateRoomId(currentUser.uid, user.uid), user, true);
            });
        } else {
            row.disabled = true;
        }
        frag.appendChild(row);
    });
    listEl.appendChild(frag);
}

window.openStoryViewersSheet = function () {
    const story = storyViewerQueue[storyViewerIndex];
    if (!story || !currentUser || storyViewerAuthor?.uid !== currentUser.uid) return;

    const sheet = ensureStoryViewersSheet();
    if (!sheet) return;

    pauseStoryPlayback(false);
    populateStoryViewersSheetList(story);

    // دریافت تازه بازدیدکنندگان از سرور برای اطمینان از به‌روز بودن کامل
    if (firebaseReady && db) {
        fb.get(fb.ref(db, `stories/${currentUser.uid}/${story.id}/viewers`))
            .then((snap) => {
                if (!snap.exists()) return;
                const freshViewers = snap.val();
                if (freshViewers && typeof freshViewers === 'object') {
                    story.viewers = freshViewers;
                    refreshStoryViewsBadgeUI();
                    populateStoryViewersSheetList(story);
                }
            })
            .catch(() => {});
    }

    const wasHidden = sheet.classList.contains('hidden');
    sheet.classList.remove('hidden');
    if (wasHidden) pushOverlayHistory('story-viewers');
};

window.closeStoryViewersSheet = function (instant = false) {
    if (!storyViewersSheetEl || storyViewersSheetEl.classList.contains('hidden')) return;
    storyViewersSheetEl.classList.add('hidden');
    if (!instant) {
        popOverlayHistoryIfManual(false);
        resumeStoryPlayback();
    }
};

function initStoryHoldToPause() {
    const stageEl = document.getElementById('story-viewer-stage');
    if (!stageEl) return;

    let holdTimer = null;
    let pointerActive = false;
    let holdTriggered = false;
    let startX = 0;
    let startY = 0;

    stageEl.addEventListener('contextmenu', (e) => e.preventDefault());

    stageEl.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (e.target.closest('button, input, textarea, a, .story-viewers-sheet')) return;
        if (storyViewersSheetEl && !storyViewersSheetEl.classList.contains('hidden')) return;

        pointerActive = true;
        holdTriggered = false;
        startX = e.clientX;
        startY = e.clientY;
        if (holdTimer) clearTimeout(holdTimer);
        holdTimer = setTimeout(() => {
            holdTimer = null;
            if (!pointerActive) return;
            holdTriggered = true;
            pauseStoryPlayback(true);
        }, 170);
    });

    stageEl.addEventListener('pointermove', (e) => {
        if (!pointerActive || holdTriggered) return;
        if (Math.hypot(e.clientX - startX, e.clientY - startY) > 16) {
            pointerActive = false;
            if (holdTimer) {
                clearTimeout(holdTimer);
                holdTimer = null;
            }
        }
    }, { passive: true });

    const releaseHold = () => {
        if (holdTimer) {
            clearTimeout(holdTimer);
            holdTimer = null;
        }
        if (!pointerActive) return;
        pointerActive = false;
        if (holdTriggered) {
            holdTriggered = false;
            suppressNextStoryTapUntil = Date.now() + 280;
            resumeStoryPlayback();
        }
    };

    stageEl.addEventListener('pointerup', (e) => {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const wasHeld = holdTriggered;
        releaseHold();
        if (!wasHeld && Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            suppressNextStoryTapUntil = Date.now() + 260;
            const ltr = isEnglish();
            const goNext = ltr ? dx < 0 : dx > 0;
            const authors = getOrderedStoryAuthors();
            const curIdx = authors.findIndex((a) => a.uid === storyViewerAuthor?.uid);
            const cardEl = storyViewerOverlayEl?.querySelector('.story-viewer-card');
            if (goNext && curIdx >= 0 && curIdx < authors.length - 1) {
                const nextA = authors[curIdx + 1];
                storyViewerAuthor = nextA.user;
                storyViewerQueue = nextA.stories;
                const firstUnseen = nextA.stories.findIndex((s) => !seenStoryIds.has(s.id));
                storyViewerIndex = firstUnseen >= 0 ? firstUnseen : 0;
                renderActiveStorySlide();
                triggerStoryTransitionAnim(cardEl, 'story-switch-next');
            } else if (!goNext && curIdx > 0) {
                const prevA = authors[curIdx - 1];
                storyViewerAuthor = prevA.user;
                storyViewerQueue = prevA.stories;
                storyViewerIndex = prevA.stories.length - 1;
                renderActiveStorySlide();
                triggerStoryTransitionAnim(cardEl, 'story-switch-prev');
            }
        }
    });
    stageEl.addEventListener('pointercancel', releaseHold);
    stageEl.addEventListener('pointerleave', releaseHold);
}

initStoryHoldToPause();

window.deleteCurrentStory = async function () {
    const story = storyViewerQueue[storyViewerIndex];
    if (!story || !currentUser || !firebaseReady || storyViewerAuthor?.uid !== currentUser.uid) return;
    try {
        await Promise.allSettled([
            fb.remove(fb.ref(db, `stories/${currentUser.uid}/${story.id}`)),
            fb.remove(fb.ref(db, `storyMedia/${currentUser.uid}/${story.id}`))
        ]);
        deleteCachedStoryMedia(currentUser.uid, story.id);
        storyViewerQueue.splice(storyViewerIndex, 1);
        showChatNotice(t('storyDeletedNotice'), true, 2200);
        if (storyViewerQueue.length === 0) {
            closeStoryViewer();
        } else {
            storyViewerIndex = Math.min(storyViewerIndex, storyViewerQueue.length - 1);
            renderActiveStorySlide();
        }
    } catch (err) {
        console.error(err);
        showChatNotice('خطا در حذف استوری!');
    }
};

async function createStoryReplyThumb(dataUrl) {
    if (!isValidImageDataUrl(dataUrl)) return '';
    try {
        const img = await loadImageElement(dataUrl);
        let thumb = canvasToJpegDataUrl(img, 180, 0.68);
        if (thumb.length > 35000) {
            thumb = canvasToJpegDataUrl(img, 130, 0.55);
        }
        return thumb;
    } catch (_) {
        return '';
    }
}

function createStoryReplyCardElement(sr) {
    if (!sr || typeof sr !== 'object') return null;

    const card = document.createElement('div');
    card.className = 'msg-story-reply';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');

    const thumbWrap = document.createElement('div');
    thumbWrap.className = 'msg-story-reply-thumb';

    const isPhoto = sr.type === 'photo' && isValidImageDataUrl(sr.thumb);
    const isVideo = sr.type === 'video';
    if ((isPhoto || isVideo) && isValidImageDataUrl(sr.thumb)) {
        const img = document.createElement('img');
        img.src = sr.thumb;
        img.alt = t('repliedToStoryShort');
        img.loading = 'lazy';
        img.decoding = 'async';
        thumbWrap.appendChild(img);
        if (isVideo) {
            const playBadge = document.createElement('span');
            playBadge.className = 'msg-story-reply-play';
            playBadge.textContent = '▶';
            thumbWrap.appendChild(playBadge);
        }
    } else if (isVideo) {
        const mini = document.createElement('div');
        mini.className = 'msg-story-reply-text-thumb bg-grad-5';
        mini.textContent = '▶';
        thumbWrap.appendChild(mini);
    } else {
        const mini = document.createElement('div');
        mini.className = `msg-story-reply-text-thumb ${sr.bg || 'bg-grad-1'}`;
        mini.textContent = (sr.text || '').slice(0, 32);
        thumbWrap.appendChild(mini);
    }

    const info = document.createElement('div');
    info.className = 'msg-story-reply-info';

    const title = document.createElement('span');
    title.className = 'msg-story-reply-title';
    title.textContent = `${t('storyReplyHeader')}${sr.authorName || ''}`;

    const sub = document.createElement('span');
    sub.className = 'msg-story-reply-sub';
    if (isVideo) {
        sub.textContent = (sr.caption || '').trim() || t('storyVideoLabel');
    } else if (isPhoto) {
        sub.textContent = (sr.caption || '').trim() || t('photoLabel');
    } else {
        sub.textContent = (sr.text || '').trim() || t('repliedToStoryShort');
    }

    info.append(title, sub);
    card.append(thumbWrap, info);

    const openTargetStory = (e) => {
        e.stopPropagation();
        if (sr.authorUid) {
            const activeList = getActiveStoriesForUid(sr.authorUid);
            const matchedIdx = activeList.findIndex((s) => s.id === sr.storyId);
            if (activeList.length > 0) {
                const contactObj = sr.authorUid === currentUser?.uid
                    ? currentUser
                    : (Object.values(contactsMap).find((c) => c && c.uid === sr.authorUid) || activeTargetUser);
                const liveAuthor = contactObj?.key && contactProfilesMap[contactObj.key]
                    ? contactProfilesMap[contactObj.key]
                    : (contactObj || { uid: sr.authorUid, username: sr.authorName || 'user' });
                openStoryViewer(sr.authorUid, liveAuthor);
                if (matchedIdx >= 0 && matchedIdx < storyViewerQueue.length) {
                    storyViewerIndex = matchedIdx;
                    renderActiveStorySlide();
                }
                return;
            }
        }
        if (isPhoto) {
            openImageLightbox(sr.thumb);
        }
    };

    card.addEventListener('click', openTargetStory);
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openTargetStory(e);
        }
    });

    return card;
}

window.sendStoryReply = async function (event) {
    event.preventDefault();
    const inp = document.getElementById('story-reply-input');
    const txt = (inp?.value || '').trim();
    const story = storyViewerQueue[storyViewerIndex];
    if (!txt || !story || !storyViewerAuthor || !currentUser || !firebaseReady) return;

    const target = storyViewerAuthor;
    const roomId = getPrivateRoomId(currentUser.uid, target.uid);
    const timeStr = getCurrentTime();

    const replyType = story.type === 'video'
        ? 'video'
        : (story.type === 'photo' ? 'photo' : 'text');

    const storyReply = {
        storyId: story.id,
        authorUid: target.uid,
        authorName: getUserDisplayLabel(target).slice(0, 40),
        type: replyType
    };

    if (replyType === 'video') {
        if (isValidImageDataUrl(story.thumb)) {
            const thumb = await createStoryReplyThumb(story.thumb);
            if (thumb) storyReply.thumb = thumb;
        }
        if (typeof story.text === 'string' && story.text.trim()) {
            storyReply.caption = story.text.trim().slice(0, 80);
        }
    } else if (replyType === 'photo') {
        if (isValidImageDataUrl(story.thumb)) {
            storyReply.thumb = story.thumb;
        } else if (isValidImageDataUrl(story.image)) {
            const thumb = await createStoryReplyThumb(story.image);
            if (thumb) storyReply.thumb = thumb;
        }
        if (typeof story.text === 'string' && story.text.trim()) {
            storyReply.caption = story.text.trim().slice(0, 80);
        }
    } else {
        storyReply.bg = story.bg || 'bg-grad-1';
        storyReply.text = (story.text || '').trim().slice(0, 80);
    }

    try {
        await fb.push(fb.ref(db, `messages/${roomId}`), {
            text: txt,
            storyReply,
            senderUid: currentUser.uid,
            senderKey: currentUser.key,
            senderName: currentUser.username,
            time: timeStr,
            timestamp: fb.serverTimestamp()
        });
        const listPreview = `📖 ${t('repliedToStoryShort')}: ${txt}`;
        syncPrivateChatContacts(target, listPreview, timeStr);
        playChatSound('send');
        closeStoryViewer();
        showChatNotice(t('storyReplySent'), true, 2400);
    } catch (err) {
        console.error(err);
        showChatNotice('خطا در ارسال پاسخ استوری!');
    }
};

// توقف موقت تایمر استوری هنگام تایپ پاسخ
const storyReplyInputEl = document.getElementById('story-reply-input');
if (storyReplyInputEl) {
    storyReplyInputEl.addEventListener('focus', () => pauseStoryPlayback(false));
    storyReplyInputEl.addEventListener('blur', () => resumeStoryPlayback());
}

// ==================== ۵. زمان‌بندی ارسال پیام (Scheduled Messages — سبک تلگرام) ====================
const SCHEDULED_MSGS_KEY = 'novaScheduledMessagesV1';
const scheduleModalEl = document.getElementById('schedule-modal');
const scheduledListModalEl = document.getElementById('scheduled-list-modal');
const scheduledBannerEl = document.getElementById('scheduled-banner');

let scheduledMessagesQueue = [];
let scheduledTickerInterval = null;
let isProcessingScheduled = false;
let scheduleDraftText = '';
let scheduleDraftRoomId = '';
let scheduleDraftTarget = null;
let scheduleDraftReply = null;
let scheduleDraftSpoiler = false;

function loadScheduledMessages() {
    try {
        const raw = JSON.parse(localStorage.getItem(SCHEDULED_MSGS_KEY) || '[]');
        if (Array.isArray(raw)) {
            scheduledMessagesQueue = raw.filter(
                (item) => item && typeof item.id === 'string' && typeof item.roomId === 'string' && typeof item.text === 'string' && typeof item.sendAt === 'number'
            );
            return;
        }
    } catch (_) {}
    scheduledMessagesQueue = [];
}

function saveScheduledMessages() {
    try {
        localStorage.setItem(SCHEDULED_MSGS_KEY, JSON.stringify(scheduledMessagesQueue));
    } catch (_) {}
}

loadScheduledMessages();

function toDateTimeLocalValue(dateObj) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${dateObj.getFullYear()}-${pad(dateObj.getMonth() + 1)}-${pad(dateObj.getDate())}T${pad(dateObj.getHours())}:${pad(dateObj.getMinutes())}`;
}

function formatScheduledDateTime(ts) {
    const d = new Date(ts);
    const locale = isEnglish() ? 'en-US' : 'fa-IR';
    const timeStr = d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
    const now = new Date();
    const isToday = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
    if (isToday) {
        return isEnglish() ? `Today at ${timeStr}` : `امروز ساعت ${timeStr}`;
    }
    const dateStr = d.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
    return isEnglish() ? `${dateStr} at ${timeStr}` : `${dateStr} ساعت ${timeStr}`;
}

function formatRemainingCountdown(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    if (totalSec < 60) {
        return isEnglish() ? `${totalSec}s` : `${formatNum(totalSec)} ثانیه`;
    }
    const totalMin = Math.floor(totalSec / 60);
    if (totalMin < 60) {
        return isEnglish() ? `${totalMin}m` : `${formatNum(totalMin)} دقیقه`;
    }
    const hrs = Math.floor(totalMin / 60);
    const remMin = totalMin % 60;
    if (hrs < 24) {
        return remMin > 0
            ? (isEnglish() ? `${hrs}h ${remMin}m` : `${formatNum(hrs)} ساعت و ${formatNum(remMin)} دقیقه`)
            : (isEnglish() ? `${hrs}h` : `${formatNum(hrs)} ساعت`);
    }
    const days = Math.floor(hrs / 24);
    return isEnglish() ? `${days}d` : `${formatNum(days)} روز`;
}

function getRoomScheduledMessages(roomId = activeRoomId) {
    if (!currentUser || !roomId) return [];
    return scheduledMessagesQueue
        .filter((item) => item.ownerUid === currentUser.uid && item.roomId === roomId)
        .sort((a, b) => a.sendAt - b.sendAt);
}

function renderScheduledBanner() {
    if (!scheduledBannerEl || !currentUser) return;
    const list = getRoomScheduledMessages(activeRoomId);
    if (list.length === 0) {
        scheduledBannerEl.classList.add('hidden');
        return;
    }
    const titleEl = document.getElementById('scheduled-banner-title');
    const subEl = document.getElementById('scheduled-banner-sub');
    const nextItem = list[0];
    if (titleEl) {
        titleEl.textContent = `${formatNum(list.length)}${t('scheduledBannerSuffix')}`;
    }
    if (subEl && nextItem) {
        const rem = Math.max(0, nextItem.sendAt - Date.now());
        subEl.textContent = `${formatScheduledDateTime(nextItem.sendAt)} (${formatRemainingCountdown(rem)})`;
    }
    scheduledBannerEl.classList.remove('hidden');
}

function setScheduleSpoilerUI(active) {
    scheduleDraftSpoiler = Boolean(active);
    const sw = document.getElementById('schedule-spoiler-switch');
    if (sw) {
        sw.classList.toggle('on', scheduleDraftSpoiler);
        sw.setAttribute('aria-checked', String(scheduleDraftSpoiler));
    }
}

window.toggleScheduleSpoiler = function () {
    setScheduleSpoilerUI(!scheduleDraftSpoiler);
    triggerHaptic(12);
};

window.applyScheduleQuickPreset = function (preset) {
    const dtInput = document.getElementById('schedule-datetime-input');
    if (!dtInput) return;
    const targetDate = new Date();
    if (preset === 'tomorrow') {
        targetDate.setDate(targetDate.getDate() + 1);
        targetDate.setHours(9, 0, 0, 0);
    } else {
        const mins = Math.max(1, Number(preset) || 5);
        targetDate.setMinutes(targetDate.getMinutes() + mins);
    }
    dtInput.value = toDateTimeLocalValue(targetDate);
    document.getElementById('schedule-error')?.classList.add('hidden');
    triggerHaptic(10);
};

window.openScheduleModalFromMenu = function () {
    closeSendOptionsMenu(true);
    openScheduleModal();
};

window.openScheduleModal = function () {
    if (!currentUser || !scheduleModalEl || !messageInput) return;
    const txt = messageInput.value.trim();
    if (!txt || editingMessageId) return;

    if (isPrivateRoom(activeRoomId) && activeTargetUser && (blockedUsersMap[activeTargetUser.uid] || isBlockedByTarget)) {
        showChatNotice(t('cannotSendBlocked'));
        return;
    }

    scheduleDraftText = txt;
    scheduleDraftRoomId = activeRoomId;
    scheduleDraftTarget = activeTargetUser
        ? {
            uid: activeTargetUser.uid,
            key: activeTargetUser.key,
            username: activeTargetUser.username,
            displayName: activeTargetUser.displayName || ''
        }
        : null;
    scheduleDraftReply = replyingToMessage ? { ...replyingToMessage } : null;

    const previewEl = document.getElementById('schedule-msg-preview');
    if (previewEl) {
        previewEl.textContent = txt.length > 130 ? `${txt.slice(0, 127)}...` : txt;
    }

    const dtInput = document.getElementById('schedule-datetime-input');
    if (dtInput) {
        const minDate = new Date(Date.now() + 60000);
        const defDate = new Date(Date.now() + 5 * 60000);
        dtInput.min = toDateTimeLocalValue(minDate);
        dtInput.value = toDateTimeLocalValue(defDate);
    }

    setScheduleSpoilerUI(false);
    document.getElementById('schedule-error')?.classList.add('hidden');

    const wasHidden = scheduleModalEl.classList.contains('hidden');
    openAnimatedModal(scheduleModalEl);
    if (wasHidden) pushOverlayHistory('schedule-modal');
};

window.closeScheduleModal = function (instant = false) {
    if (!scheduleModalEl) return;
    const wasOpen = !scheduleModalEl.classList.contains('hidden') && !scheduleModalEl.classList.contains('is-closing');
    closeAnimatedModal(scheduleModalEl, instant);
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.confirmScheduleMessage = function (event) {
    event.preventDefault();
    if (!currentUser || !scheduleDraftText || !scheduleDraftRoomId) {
        closeScheduleModal();
        return;
    }

    const dtInput = document.getElementById('schedule-datetime-input');
    const errEl = document.getElementById('schedule-error');
    const parsedMs = dtInput && dtInput.value ? new Date(dtInput.value).getTime() : NaN;

    if (!Number.isFinite(parsedMs) || parsedMs <= Date.now() + 5000) {
        if (errEl) {
            errEl.textContent = t('schedulePastError');
            errEl.classList.remove('hidden');
        }
        return;
    }

    let finalText = scheduleDraftText;
    if (scheduleDraftSpoiler && !(finalText.startsWith('||') && finalText.endsWith('||'))) {
        finalText = `||${finalText}||`;
    }

    const item = {
        id: `sch_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        ownerUid: currentUser.uid,
        roomId: scheduleDraftRoomId,
        targetUser: scheduleDraftTarget,
        text: finalText,
        isSpoiler: scheduleDraftSpoiler,
        replyTo: scheduleDraftReply,
        sendAt: parsedMs,
        createdAt: Date.now()
    };

    scheduledMessagesQueue.push(item);
    saveScheduledMessages();

    if (messageInput) {
        messageInput.value = '';
        autoResizeMessageInput();
    }
    cancelReplyMessage();
    stopMyTypingStatus();
    closeScheduleModal();
    renderScheduledBanner();
    startScheduledMessagesTicker();
    triggerHaptic(16);
    showChatNotice(`${t('scheduleSavedNotice')} (${formatScheduledDateTime(parsedMs)})`, true, 3200);
};

window.openScheduledListModal = function () {
    if (!currentUser || !scheduledListModalEl) return;
    renderScheduledListModal();
    const wasHidden = scheduledListModalEl.classList.contains('hidden');
    openAnimatedModal(scheduledListModalEl);
    if (wasHidden) pushOverlayHistory('scheduled-list');
};

window.closeScheduledListModal = function (instant = false) {
    if (!scheduledListModalEl) return;
    const wasOpen = !scheduledListModalEl.classList.contains('hidden') && !scheduledListModalEl.classList.contains('is-closing');
    closeAnimatedModal(scheduledListModalEl, instant);
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

function renderScheduledListModal() {
    const listEl = document.getElementById('scheduled-items-list');
    if (!listEl) return;
    const items = getRoomScheduledMessages(activeRoomId);
    listEl.textContent = '';

    if (items.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'shared-empty';
        empty.textContent = t('noScheduledMsgs');
        listEl.appendChild(empty);
        return;
    }

    items.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'scheduled-item-card';

        const meta = document.createElement('div');
        meta.className = 'scheduled-item-meta';
        const rem = Math.max(0, item.sendAt - Date.now());
        meta.textContent = `🕒 ${formatScheduledDateTime(item.sendAt)} • ${formatRemainingCountdown(rem)}`;

        const textEl = document.createElement('div');
        textEl.className = 'scheduled-item-text';
        textEl.textContent = item.isSpoiler ? `🔒 ${sanitizePreviewText(item.text)}` : item.text;

        const actions = document.createElement('div');
        actions.className = 'scheduled-item-actions';

        const sendNowBtn = document.createElement('button');
        sendNowBtn.type = 'button';
        sendNowBtn.className = 'tg-mini-pill-btn';
        sendNowBtn.textContent = t('scheduledSendNowBtn');
        sendNowBtn.addEventListener('click', () => sendScheduledNow(item.id));

        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'tg-mini-pill-btn danger';
        cancelBtn.textContent = t('scheduledCancelBtn');
        cancelBtn.addEventListener('click', () => cancelScheduledMessage(item.id));

        actions.append(sendNowBtn, cancelBtn);
        card.append(meta, textEl, actions);
        listEl.appendChild(card);
    });
}

async function dispatchScheduledItem(item) {
    if (!item || !currentUser || !firebaseReady || item.ownerUid !== currentUser.uid) return false;
    const timeStr = getCurrentTime();
    const payload = {
        text: item.text,
        senderUid: currentUser.uid,
        senderKey: currentUser.key,
        senderName: currentUser.username,
        time: timeStr,
        timestamp: fb.serverTimestamp()
    };
    if (item.replyTo && typeof item.replyTo.id === 'string') {
        payload.replyTo = item.replyTo;
    }

    try {
        await fb.push(fb.ref(db, `messages/${item.roomId}`), payload);
        const preview = sanitizePreviewText(item.text) || t('spoilerHiddenPreview');
        if (isPrivateRoom(item.roomId) && item.targetUser) {
            syncPrivateChatContacts(item.targetUser, preview, timeStr);
        } else if (isGroupRoom(item.roomId)) {
            updateGroupLastMessage(item.roomId, preview, timeStr);
        }
        playChatSound('send');
        return true;
    } catch (err) {
        console.error('Scheduled send error:', err);
        return false;
    }
}

window.sendScheduledNow = async function (itemId) {
    const idx = scheduledMessagesQueue.findIndex((x) => x.id === itemId);
    if (idx < 0) return;
    const [item] = scheduledMessagesQueue.splice(idx, 1);
    saveScheduledMessages();
    renderScheduledBanner();
    renderScheduledListModal();

    const ok = await dispatchScheduledItem(item);
    if (ok) {
        showChatNotice(t('scheduledSentNotice'), true, 2400);
        if (getRoomScheduledMessages(activeRoomId).length === 0) {
            closeScheduledListModal();
        }
    } else {
        scheduledMessagesQueue.push(item);
        saveScheduledMessages();
        renderScheduledBanner();
        renderScheduledListModal();
        showChatNotice('خطا در ارسال پیام زمان‌بندی‌شده!');
    }
};

window.cancelScheduledMessage = function (itemId) {
    scheduledMessagesQueue = scheduledMessagesQueue.filter((x) => x.id !== itemId);
    saveScheduledMessages();
    renderScheduledBanner();
    renderScheduledListModal();
    if (getRoomScheduledMessages(activeRoomId).length === 0) {
        closeScheduledListModal();
    }
};

async function processDueScheduledMessages() {
    if (isProcessingScheduled || !currentUser || !firebaseReady) return;
    const now = Date.now();
    const dueItems = scheduledMessagesQueue.filter(
        (item) => item.ownerUid === currentUser.uid && item.sendAt <= now
    );
    if (dueItems.length === 0) {
        if (getRoomScheduledMessages(activeRoomId).length > 0) {
            renderScheduledBanner();
            if (scheduledListModalEl && !scheduledListModalEl.classList.contains('hidden')) {
                renderScheduledListModal();
            }
        }
        return;
    }

    isProcessingScheduled = true;
    try {
        for (const item of dueItems) {
            const idx = scheduledMessagesQueue.findIndex((x) => x.id === item.id);
            if (idx >= 0) scheduledMessagesQueue.splice(idx, 1);
            saveScheduledMessages();

            const ok = await dispatchScheduledItem(item);
            if (!ok) {
                scheduledMessagesQueue.push({ ...item, sendAt: Date.now() + 10000 });
                saveScheduledMessages();
            }
        }
        renderScheduledBanner();
        if (scheduledListModalEl && !scheduledListModalEl.classList.contains('hidden')) {
            renderScheduledListModal();
            if (getRoomScheduledMessages(activeRoomId).length === 0) {
                closeScheduledListModal();
            }
        }
    } finally {
        isProcessingScheduled = false;
    }
}

function startScheduledMessagesTicker() {
    stopScheduledMessagesTicker();
    processDueScheduledMessages();
    scheduledTickerInterval = setInterval(() => {
        processDueScheduledMessages();
    }, 1000);
}

function stopScheduledMessagesTicker() {
    if (scheduledTickerInterval) {
        clearInterval(scheduledTickerInterval);
        scheduledTickerInterval = null;
    }
}

// ==================== پیش‌نمایش چت مثل تلگرام (بدون سین خوردن) + میوت و گزینه‌های سریع ====================
let chatPeekOverlayEl = null;
let chatPeekCloseTimer = null;
let chatPeekFetchTimer = null;
let chatPeekRequestToken = 0;
let chatPeekMsgsUnsub = null;
let chatPeekLastSig = '';
let suppressChatItemClickUntil = 0;

function resolveChatMetaByRoomId(roomId) {
    if (!currentUser || !roomId) return null;
    if (isSavedRoom(roomId)) {
        return {
            roomId,
            kind: 'saved',
            title: t('savedMessages'),
            subtitle: t('savedMessagesSub'),
            user: null,
            group: null
        };
    }
    if (isGroupRoom(roomId)) {
        const group = groupDetailsMap[roomId];
        if (!group) return null;
        const count = group.members && typeof group.members === 'object' ? Object.keys(group.members).length : 1;
        return {
            roomId,
            kind: 'group',
            title: group.name || t('privateGroup'),
            subtitle: `${formatNum(count)} ${t('memberWord')}`,
            user: null,
            group
        };
    }
    const contact = Object.values(contactsMap).find(
        (c) => c && c.uid && getPrivateRoomId(currentUser.uid, c.uid) === roomId
    );
    if (!contact) return null;
    const live = contactProfilesMap[contact.key] || contact;
    const user = {
        ...contact,
        username: live.username || contact.username,
        displayName: live.displayName || '',
        bio: live.bio || '',
        avatar: live.avatar || '',
        avatarColor: live.avatarColor || 'default',
        online: live.online === true,
        lastSeen: live.lastSeen ?? null
    };
    const isBlocked = Boolean(blockedUsersMap[user.uid]);
    return {
        roomId,
        kind: 'private',
        title: getUserDisplayLabel(user),
        subtitle: isBlocked ? t('blockedLabel') : (user.online ? t('onlineDot') : formatLastSeen(user.lastSeen)),
        user,
        group: null,
        unreadCount: typeof contact.unreadCount === 'number' ? contact.unreadCount : 0
    };
}

function createPeekActionIcon(type) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '17');
    svg.setAttribute('height', '17');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    if (type === 'open') {
        svg.innerHTML = '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>';
    } else if (type === 'pin') {
        svg.innerHTML = '<path d="M12 17v5"></path><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"></path>';
    } else if (type === 'mute') {
        svg.innerHTML = '<path d="M13.73 21a2 2 0 0 1-3.46 0"></path><path d="M18.63 13A17.89 17.89 0 0 1 18 8"></path><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"></path><path d="M18 8a6 6 0 0 0-9.33-5"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
    } else if (type === 'unmute') {
        svg.innerHTML = '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>';
    } else if (type === 'read') {
        svg.innerHTML = '<polyline points="1 13 6 18 17 7"></polyline><polyline points="7 13 12 18 23 7"></polyline>';
    } else if (type === 'archive') {
        svg.innerHTML = '<polyline points="21 8 21 21 3 21 3 8"></polyline><rect x="1" y="3" width="22" height="5" rx="1"></rect><line x1="10" y1="12" x2="14" y2="12"></line>';
    } else if (type === 'unarchive') {
        svg.innerHTML = '<polyline points="21 8 21 21 3 21 3 8"></polyline><rect x="1" y="3" width="22" height="5" rx="1"></rect><polyline points="10 14 12 12 14 14"></polyline><line x1="12" y1="12" x2="12" y2="17"></line>';
    } else if (type === 'eye-off') {
        svg.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
    } else if (type === 'eye') {
        svg.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
    } else if (type === 'block') {
        svg.innerHTML = '<circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>';
    } else {
        svg.innerHTML = '<polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>';
    }
    return svg;
}

function createPeekMessageElement(msgId, msg, roomId) {
    const isMine = msg.senderUid === currentUser.uid;
    const isGroup = isGroupRoom(roomId);
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isMine ? 'sent' : 'received'} peek-real-msg`;
    msgDiv.style.animation = 'none';

    if (!isMine && (isGroup || msg.senderName || msg.senderKey)) {
        const senderInfo = getMessageSenderDisplayInfo(msg);
        const senderEl = document.createElement('span');
        senderEl.className = 'sender-name';
        senderEl.setAttribute('dir', senderInfo.hasDisplayName ? 'auto' : 'ltr');
        senderEl.textContent = senderInfo.label;
        msgDiv.appendChild(senderEl);
    }

    if (typeof msg.forwardedFrom === 'string' && msg.forwardedFrom.trim().length > 0) {
        const fwdInfo = resolveDisplayInfoFromRawLabel(msg.forwardedFrom);
        const fwdEl = document.createElement('div');
        fwdEl.className = 'msg-forwarded-tag';
        fwdEl.textContent = `${t('forwardedFrom')}${fwdInfo.label}`;
        msgDiv.appendChild(fwdEl);
    }

    if (msg.replyTo && typeof msg.replyTo.id === 'string') {
        const quoteEl = document.createElement('div');
        quoteEl.className = 'msg-reply-quote';
        const replySenderInfo = resolveDisplayInfoFromRawLabel(msg.replyTo.senderName, msg.replyTo.id);
        const quoteSender = document.createElement('span');
        quoteSender.className = 'msg-reply-sender';
        quoteSender.setAttribute('dir', replySenderInfo.hasDisplayName ? 'auto' : 'ltr');
        quoteSender.textContent = replySenderInfo.label;
        const quoteText = document.createElement('span');
        quoteText.className = 'msg-reply-text';
        quoteText.textContent = msg.replyTo.preview || '';
        quoteEl.append(quoteSender, quoteText);
        msgDiv.appendChild(quoteEl);
    }

    if (msg.storyReply && typeof msg.storyReply === 'object') {
        const storyCard = createStoryReplyCardElement(msg.storyReply);
        if (storyCard) msgDiv.appendChild(storyCard);
    }

    const stickerObj = typeof msg.text === 'string' ? parseStickerToken(msg.text) : null;
    msgDiv.classList.toggle('is-sticker', Boolean(stickerObj));

    const hasSpoilerImg = isValidImageDataUrl(msg.image) && isSpoilerImageText(msg.text);
    const visibleText = typeof msg.text === 'string' ? stripSpoilerImageMarker(msg.text) : '';

    if (stickerObj) {
        msgDiv.appendChild(createAnimatedStickerElement(stickerObj));
    } else if (visibleText.length > 0) {
        const textEl = document.createElement('p');
        renderTextWithLinks(textEl, msg.text);
        msgDiv.appendChild(textEl);

        const firstUrl = extractFirstNonSpoilerUrl(visibleText);
        if (firstUrl && !isValidImageDataUrl(msg.image)) {
            const previewCard = createLinkPreviewCard(firstUrl);
            if (previewCard) msgDiv.appendChild(previewCard);
        }
    }

    if (isValidImageDataUrl(msg.image)) {
        const imgEl = document.createElement('img');
        imgEl.src = msg.image;
        imgEl.alt = t('photoLabel');
        imgEl.loading = 'lazy';
        imgEl.decoding = 'async';

        if (hasSpoilerImg) {
            const wrap = document.createElement('div');
            wrap.className = 'msg-spoiler-img-wrap';
            const veil = document.createElement('div');
            veil.className = 'msg-spoiler-img-veil';
            const badge = document.createElement('span');
            badge.className = 'msg-spoiler-img-badge';
            badge.textContent = t('spoilerTapToReveal');
            veil.appendChild(badge);
            wrap.append(imgEl, veil);
            wrap.addEventListener('click', (e) => {
                e.stopPropagation();
                if (!wrap.classList.contains('revealed')) {
                    wrap.classList.add('revealed');
                } else {
                    openImageLightbox(msg.image);
                }
            });
            msgDiv.appendChild(wrap);
        } else {
            imgEl.addEventListener('click', (e) => {
                e.stopPropagation();
                openImageLightbox(msg.image);
            });
            msgDiv.appendChild(imgEl);
        }
    }

    if (isValidAudioDataUrl(msg.audio)) {
        msgDiv.appendChild(createTelegramVoicePlayer(`peek_${msgId}`, msg));
    }

    const footerEl = document.createElement('div');
    footerEl.className = 'msg-footer';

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
        let isSeen = false;
        if (isPrivateRoom(roomId)) {
            const contact = Object.values(contactsMap).find((c) => c && c.uid && getPrivateRoomId(currentUser.uid, c.uid) === roomId);
            const readTs = contact ? (contactReadStatusMap[contact.key] || 0) : 0;
            isSeen = typeof msg.timestamp === 'number' && readTs >= msg.timestamp;
        }
        checkEl.textContent = isSeen ? '✓✓' : '✓';
        checkEl.classList.toggle('seen', isSeen);
        metaEl.appendChild(checkEl);
    }

    footerEl.appendChild(metaEl);
    msgDiv.appendChild(footerEl);
    return msgDiv;
}

function renderPeekMessagesList(container, entries, roomId) {
    if (!container || !currentUser) return;
    const isGroup = isGroupRoom(roomId);
    const allVisible = (entries || []).filter(([, m]) => m && !(isGroup && blockedUsersMap[m.senderUid]));
    const visible = allVisible.length > 35 ? allVisible.slice(-35) : allVisible;

    container.textContent = '';

    if (visible.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'chat-peek-empty';
        empty.textContent = isSavedRoom(roomId) ? t('emptySaved') : t('emptyChat');
        container.appendChild(empty);
        container.classList.add('is-ready');
        return;
    }

    const frag = document.createDocumentFragment();
    let lastDateKey = '';
    visible.forEach(([msgId, msg]) => {
        try {
            if (typeof msg.timestamp === 'number') {
                const dk = getMessageDateKey(msg.timestamp);
                if (dk && dk !== lastDateKey) {
                    lastDateKey = dk;
                    const sep = document.createElement('div');
                    sep.className = 'date-separator';
                    sep.textContent = formatDateSeparatorLabel(msg.timestamp);
                    frag.appendChild(sep);
                }
            }
            frag.appendChild(createPeekMessageElement(msgId, msg, roomId));
        } catch (_) {}
    });

    container.appendChild(frag);
    requestAnimationFrame(() => {
        if (!container.isConnected) return;
        container.scrollTop = container.scrollHeight;
        container.classList.add('is-ready');
    });
}

function ensureChatPeekOverlay() {
    if (chatPeekOverlayEl && chatPeekOverlayEl.isConnected) return chatPeekOverlayEl;
    const overlay = document.createElement('div');
    overlay.id = 'chat-peek-overlay';
    overlay.className = 'chat-peek-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeChatPeek();
    });

    const wrap = document.createElement('div');
    wrap.className = 'chat-peek-wrap';
    wrap.addEventListener('click', (e) => e.stopPropagation());

    const card = document.createElement('div');
    card.className = 'chat-peek-card';
    card.id = 'chat-peek-card';

    const header = document.createElement('div');
    header.className = 'chat-peek-header';
    header.id = 'chat-peek-header';

    const messages = document.createElement('div');
    messages.className = 'chat-peek-messages';
    messages.id = 'chat-peek-messages';

    card.append(header, messages);

    const menu = document.createElement('div');
    menu.className = 'chat-peek-menu';
    menu.id = 'chat-peek-menu';

    wrap.append(card, menu);
    overlay.appendChild(wrap);
    document.body.appendChild(overlay);
    chatPeekOverlayEl = overlay;
    return overlay;
}

window.openChatPeek = function (roomId) {
    if (!currentUser || !roomId) return;
    const meta = resolveChatMetaByRoomId(roomId);
    if (!meta) return;

    const overlay = ensureChatPeekOverlay();
    if (!overlay) return;

    if (chatPeekCloseTimer) {
        clearTimeout(chatPeekCloseTimer);
        chatPeekCloseTimer = null;
    }

    const token = ++chatPeekRequestToken;
    const headerEl = document.getElementById('chat-peek-header');
    const msgsEl = document.getElementById('chat-peek-messages');
    const menuEl = document.getElementById('chat-peek-menu');

    if (headerEl) {
        headerEl.textContent = '';
        const av = document.createElement('div');
        av.className = 'avatar';
        if (meta.kind === 'saved') {
            applySavedAvatarToElement(av, 18);
        } else if (meta.kind === 'group') {
            applyGroupAvatarToElement(av, meta.group);
        } else {
            applyAvatarToElement(av, meta.user);
        }

        const info = document.createElement('div');
        info.className = 'chat-peek-header-info';

        const titleEl = document.createElement('div');
        titleEl.className = 'chat-peek-title';
        titleEl.textContent = meta.title;

        const subEl = document.createElement('div');
        subEl.className = 'chat-peek-sub';
        subEl.textContent = meta.subtitle;

        info.append(titleEl, subEl);

        const badge = document.createElement('span');
        badge.className = 'chat-peek-noseen-pill';
        badge.textContent = t('peekNoSeenBadge');

        headerEl.append(av, info, badge);
        headerEl.onclick = () => {
            closeChatPeek(true);
            selectRoom(meta.roomId, meta.user, true);
        };
    }

    // ساخت منوی گزینه‌های سریع تلگرامی
    if (menuEl) {
        menuEl.textContent = '';
        const addBtn = (icon, label, onClick, isDanger = false) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `chat-peek-action${isDanger ? ' danger' : ''}`;
            const txt = document.createElement('span');
            txt.textContent = label;
            btn.append(createPeekActionIcon(icon), txt);
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                onClick();
            });
            menuEl.appendChild(btn);
        };

        addBtn('open', t('peekOpenChat'), () => {
            closeChatPeek(true);
            selectRoom(meta.roomId, meta.user, true);
        });

        if (meta.kind !== 'saved') {
            const pinned = isChatPinned(roomId);
            addBtn('pin', pinned ? t('unpinChat') : t('pinChat'), () => {
                togglePinChat(roomId);
                closeChatPeek();
            });

            const muted = isChatMuted(roomId);
            addBtn(muted ? 'unmute' : 'mute', muted ? t('unmuteChat') : t('muteChat'), () => {
                toggleMuteChat(roomId);
                closeChatPeek();
            });

            const archived = isChatArchived(roomId);
            addBtn(archived ? 'unarchive' : 'archive', archived ? t('unarchiveChat') : t('archiveChat'), () => {
                toggleArchiveChat(roomId);
                closeChatPeek();
            });
        }

        if (meta.kind === 'private' && meta.user && meta.unreadCount > 0) {
            addBtn('read', t('peekMarkAsRead'), () => {
                if (firebaseReady && db) {
                    fb.set(fb.ref(db, `readStatus/${roomId}/${currentUser.uid}`), fb.serverTimestamp()).catch(() => {});
                    clearUnreadCountForContact(meta.user.key);
                }
                closeChatPeek();
                showChatNotice(t('peekMarkedReadNotice'), true, 2200);
            });
        }

        if (meta.kind === 'private' && meta.user) {
            const isBlocked = Boolean(blockedUsersMap[meta.user.uid]);
            addBtn('block', isBlocked ? t('unblockUser') : t('blockUser'), async () => {
                closeChatPeek();
                if (!firebaseReady || !db) return;
                const ref = fb.ref(db, `blocked/${currentUser.uid}/${meta.user.uid}`);
                try {
                    if (isBlocked) await fb.remove(ref);
                    else await fb.set(ref, true);
                } catch (_) {}
            }, !isBlocked);

            addBtn('delete', t('removeContact'), async () => {
                closeChatPeek();
                if (!firebaseReady || !db) return;
                try {
                    await fb.remove(fb.ref(db, `contacts/${currentUser.uid}/${meta.user.key}`));
                    if (activeRoomId === roomId) {
                        selectRoom(getSavedRoomId(), null, false);
                    }
                } catch (_) {}
            }, true);
        }

        if (meta.kind === 'group') {
            addBtn('delete', t('leaveGroup'), async () => {
                closeChatPeek();
                if (!firebaseReady || !db) return;
                try {
                    await Promise.allSettled([
                        fb.remove(fb.ref(db, `groups/${roomId}/members/${currentUser.uid}`)),
                        fb.remove(fb.ref(db, `userGroups/${currentUser.uid}/${roomId}`))
                    ]);
                    if (activeRoomId === roomId) {
                        selectRoom(getSavedRoomId(), null, false);
                    }
                } catch (_) {}
            }, true);
        }
    }

    // لغو لیسنر و تایمر قبلی پیش‌نمایش
    if (chatPeekFetchTimer) {
        clearTimeout(chatPeekFetchTimer);
        chatPeekFetchTimer = null;
    }
    if (chatPeekMsgsUnsub) {
        try { chatPeekMsgsUnsub(); } catch (_) {}
        chatPeekMsgsUnsub = null;
    }
    chatPeekLastSig = '';

    const getPeekSig = (entries) => {
        if (!entries || !entries.length) return '0';
        const last = entries[entries.length - 1];
        return `${entries.length}:${last[0]}:${last[1]?.editedAt || last[1]?.timestamp || 0}`;
    };

    // بدون هیچ رندر سنگین و Reflow قبل از باز شدن => اجرای ۱۰۰٪ GPU با ۶۰/۱۲۰ فریم ثابت
    const cachedEntries = (roomId === activeRoomId && messagesData.size > 0)
        ? Array.from(messagesData.entries())
        : (roomMessagesCache.has(roomId) ? (roomMessagesCache.get(roomId) || []) : null);

    if (msgsEl) {
        msgsEl.classList.remove('is-ready');
        msgsEl.textContent = '';
        if (!cachedEntries || cachedEntries.length === 0) {
            const loading = document.createElement('div');
            loading.className = 'chat-peek-empty';
            loading.textContent = t('loadingMsgs');
            msgsEl.appendChild(loading);
            msgsEl.classList.add('is-ready');
        }
    }

    const wasOpen = overlay.classList.contains('is-open');
    document.body.classList.add('chat-peek-open');
    markAppAnimating(320);

    requestAnimationFrame(() => {
        if (token !== chatPeekRequestToken || !currentUser) return;
        overlay.classList.add('is-open');
        if (!wasOpen) pushOverlayHistory('chat-peek');
    });

    // رندر پیام‌ها و دریافت زنده دقیقاً بعد از پایان انیمیشن باز شدن (صفر تداخل با GPU)
    chatPeekFetchTimer = setTimeout(() => {
        chatPeekFetchTimer = null;
        if (token !== chatPeekRequestToken || !currentUser || !msgsEl) return;

        if (cachedEntries && cachedEntries.length > 0) {
            chatPeekLastSig = getPeekSig(cachedEntries);
            renderPeekMessagesList(msgsEl, cachedEntries, roomId);
        }

        if (firebaseReady && db) {
            const q = fb.query(
                fb.ref(db, `messages/${roomId}`),
                fb.orderByChild('timestamp'),
                fb.limitToLast(40)
            );
            chatPeekMsgsUnsub = fb.onValue(
                q,
                (snap) => {
                    if (token !== chatPeekRequestToken || !currentUser) return;
                    const entries = [];
                    snap.forEach((child) => {
                        const val = child.val();
                        if (val) entries.push([child.key, val]);
                    });
                    if (entries.length === 0 && snap.exists()) {
                        const rawObj = snap.val();
                        if (rawObj && typeof rawObj === 'object') {
                            Object.entries(rawObj).forEach(([k, v]) => {
                                if (v) entries.push([k, v]);
                            });
                        }
                    }
                    entries.sort((a, b) => (Number(a[1]?.timestamp) || 0) - (Number(b[1]?.timestamp) || 0));
                    roomMessagesCache.set(roomId, entries);
                    const sig = getPeekSig(entries);
                    if (sig !== chatPeekLastSig) {
                        chatPeekLastSig = sig;
                        renderPeekMessagesList(msgsEl, entries, roomId);
                    }
                },
                () => {}
            );
        }
    }, 265);
};

window.closeChatPeek = function (instant = false) {
    chatPeekRequestToken += 1;
    if (chatPeekFetchTimer) {
        clearTimeout(chatPeekFetchTimer);
        chatPeekFetchTimer = null;
    }
    if (chatPeekMsgsUnsub) {
        try { chatPeekMsgsUnsub(); } catch (_) {}
        chatPeekMsgsUnsub = null;
    }
    chatPeekLastSig = '';
    if (!chatPeekOverlayEl) return;
    const wasOpen = chatPeekOverlayEl.classList.contains('is-open');
    if (!wasOpen && !instant) return;

    if (chatPeekCloseTimer) {
        clearTimeout(chatPeekCloseTimer);
        chatPeekCloseTimer = null;
    }

    const cleanupPeekDom = () => {
        document.body.classList.remove('chat-peek-open');
        const msgsEl = document.getElementById('chat-peek-messages');
        if (msgsEl) {
            msgsEl.classList.remove('is-ready');
            msgsEl.textContent = '';
        }
    };

    if (instant) {
        chatPeekOverlayEl.classList.add('no-transition');
        chatPeekOverlayEl.classList.remove('is-open');
        void chatPeekOverlayEl.offsetHeight;
        chatPeekOverlayEl.classList.remove('no-transition');
        cleanupPeekDom();
    } else {
        markAppAnimating(240);
        chatPeekOverlayEl.classList.remove('is-open');
        chatPeekCloseTimer = setTimeout(() => {
            chatPeekCloseTimer = null;
            cleanupPeekDom();
        }, 230);
    }

    if (wasOpen) popOverlayHistoryIfManual(instant);
};

function attachPeekGestureToList(listEl) {
    if (!listEl) return;
    let holdTimer = null;
    let activeRoom = '';
    let activeArchiveFolder = false;
    let startX = 0;
    let startY = 0;

    const cancelHold = () => {
        if (holdTimer) {
            clearTimeout(holdTimer);
            holdTimer = null;
        }
        activeRoom = '';
        activeArchiveFolder = false;
    };

    listEl.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        const archiveItem = e.target.closest('.chat-item[data-archive-folder="true"]');
        if (archiveItem) {
            cancelHold();
            activeArchiveFolder = true;
            startX = e.clientX;
            startY = e.clientY;
            holdTimer = setTimeout(() => {
                const wasArchive = activeArchiveFolder;
                cancelHold();
                if (!wasArchive) return;
                suppressChatItemClickUntil = Date.now() + 450;
                triggerHaptic(18);
                openArchiveFolderMenu();
            }, 420);
            return;
        }

        const item = e.target.closest('.chat-item[data-room-id]');
        if (!item || e.target.closest('.chat-pin-btn')) return;
        const roomId = item.dataset.roomId;
        if (!roomId) return;

        cancelHold();
        activeRoom = roomId;
        startX = e.clientX;
        startY = e.clientY;

        holdTimer = setTimeout(() => {
            const targetRoom = activeRoom;
            cancelHold();
            if (!targetRoom) return;
            suppressChatItemClickUntil = Date.now() + 450;
            triggerHaptic(18);
            openChatPeek(targetRoom);
        }, 420);
    }, { passive: true });

    listEl.addEventListener('pointermove', (e) => {
        if (!holdTimer) return;
        if (Math.hypot(e.clientX - startX, e.clientY - startY) > 12) {
            cancelHold();
        }
    }, { passive: true });

    listEl.addEventListener('pointerup', cancelHold, { passive: true });
    listEl.addEventListener('pointercancel', cancelHold, { passive: true });
    listEl.addEventListener('scroll', cancelHold, { passive: true });

    listEl.addEventListener('contextmenu', (e) => {
        const archiveItem = e.target.closest('.chat-item[data-archive-folder="true"]');
        if (archiveItem) {
            e.preventDefault();
            cancelHold();
            suppressChatItemClickUntil = Date.now() + 300;
            openArchiveFolderMenu();
            return;
        }

        const item = e.target.closest('.chat-item[data-room-id]');
        if (!item || e.target.closest('.chat-pin-btn')) return;
        const roomId = item.dataset.roomId;
        if (!roomId) return;
        e.preventDefault();
        cancelHold();
        suppressChatItemClickUntil = Date.now() + 300;
        openChatPeek(roomId);
    });
}

function initChatListPeekGesture() {
    attachPeekGestureToList(chatListEl);
}

initChatListPeekGesture();

// ==================== ۱. سیستم پیام‌های خودتخریب‌شونده (Self-Destructing Messages + افکت پودر شدن) ====================
const TTL_MARKER_REGEX = /\u200B\[TTL:(\d+)\]\u200B/g;
const DESTROYED_MSGS_KEY = 'novaDestroyedMsgsV1';
let imagePreviewTtlSeconds = 0;

const selfDestructRevealedIds = new Set();
const selfDestructTimers = new Map();
let destroyedMsgIds = new Set();
try {
    const rawDestroyed = JSON.parse(localStorage.getItem(DESTROYED_MSGS_KEY) || '[]');
    if (Array.isArray(rawDestroyed)) destroyedMsgIds = new Set(rawDestroyed.slice(-250));
} catch (_) {}

function saveDestroyedMsgIds() {
    try {
        localStorage.setItem(DESTROYED_MSGS_KEY, JSON.stringify(Array.from(destroyedMsgIds).slice(-250)));
    } catch (_) {}
}

function isMessageLocallyDestroyed(msgId) {
    return Boolean(msgId && destroyedMsgIds.has(msgId));
}

function makeTtlMarker(seconds) {
    return `\u200B[TTL:${Math.max(5, Math.round(Number(seconds) || 10))}]\u200B`;
}

function extractMessageTtl(text) {
    if (typeof text !== 'string') return 0;
    const m = text.match(/\u200B\[TTL:(\d+)\]\u200B/);
    if (!m) return 0;
    const sec = Number(m[1]);
    return Number.isFinite(sec) && sec > 0 ? Math.min(300, sec) : 0;
}

function formatTtlLabel(seconds) {
    const s = Math.max(1, Math.round(Number(seconds) || 0));
    if (s === 60) return t('ttl60s');
    return isEnglish() ? `${s}s` : `${formatNum(s)} ثانیه`;
}

window.confirmSendSelfDestruct = function (seconds) {
    closeSendOptionsMenu(true);
    handleChatSubmit(false, seconds);
};

window.setImagePreviewTtl = function (seconds) {
    const val = Number(seconds) || 0;
    imagePreviewTtlSeconds = [0, 5, 10, 30, 60].includes(val) ? val : 0;
    document.querySelectorAll('#image-ttl-pills .tg-font-pill').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.ttl) === imagePreviewTtlSeconds);
    });
    triggerHaptic(10);
};

function clearAllSelfDestructTimers() {
    selfDestructTimers.forEach((entry) => {
        if (entry?.interval) clearInterval(entry.interval);
    });
    selfDestructTimers.clear();
}

function startSelfDestructCountdown(msgId, ttlSeconds, initialRemainingMs = null) {
    if (!msgId || selfDestructTimers.has(msgId)) return;
    const roomAtStart = activeRoomId;
    const targetAtStart = activeTargetUser;
    const durationMs = initialRemainingMs !== null
        ? Math.max(250, initialRemainingMs)
        : Math.max(1000, ttlSeconds * 1000);
    const expiresAt = Date.now() + durationMs;

    const updatePill = () => {
        const remMs = expiresAt - Date.now();
        const msgEl = messageElements.get(msgId);
        const pill = msgEl?.querySelector('.msg-ttl-pill');
        if (remMs <= 0) {
            const entry = selfDestructTimers.get(msgId);
            if (entry?.interval) clearInterval(entry.interval);
            selfDestructTimers.delete(msgId);
            triggerMessageDissolve(msgId, roomAtStart, targetAtStart);
            return;
        }
        const remSec = Math.ceil(remMs / 1000);
        if (pill) {
            pill.textContent = `🔥 ${formatVoiceDuration(remSec)}`;
            pill.classList.toggle('urgent', remSec <= 3);
        }
    };

    const interval = setInterval(updatePill, 250);
    selfDestructTimers.set(msgId, { expiresAt, interval });
    updatePill();
}

function revealSelfDestructMessage(msgId, ttlSeconds) {
    if (!msgId) return;
    selfDestructRevealedIds.add(msgId);
    triggerHaptic(16);
    const msgEl = messageElements.get(msgId);
    const msg = messagesData.get(msgId);
    if (msgEl && msg) {
        renderMessageContent(msgEl, msgId, msg, true);
        startSelfDestructCountdown(msgId, ttlSeconds);
    }
}

function maybeStartSenderSelfDestructCountdown(msgId, msg, ttlSeconds) {
    if (!msgId || !msg || !ttlSeconds || selfDestructTimers.has(msgId)) return;
    if (typeof msg.timestamp !== 'number') return;

    let seenAt = 0;
    if (isPrivateRoom(activeRoomId)) {
        if (targetLastReadTs >= msg.timestamp) seenAt = targetLastReadTs;
    } else if (isGroupRoom(activeRoomId)) {
        const seenUids = getGroupMessageSeenUids(msg);
        if (seenUids.length > 0) seenAt = Date.now();
    }
    if (!seenAt) return;

    const elapsedMs = Math.max(0, Date.now() - seenAt);
    const remainingMs = ttlSeconds * 1000 - elapsedMs;
    if (remainingMs <= 0) {
        triggerMessageDissolve(msgId, activeRoomId, activeTargetUser);
    } else {
        startSelfDestructCountdown(msgId, ttlSeconds, remainingMs);
    }
}

function spawnDissolveParticles(msgEl) {
    if (!msgEl || !chatMessages) return;
    const wrap = document.createElement('div');
    wrap.className = 'nova-dissolve-burst';
    wrap.setAttribute('aria-hidden', 'true');
    const count = 18;
    for (let i = 0; i < count; i += 1) {
        const dot = document.createElement('span');
        dot.className = 'nova-dissolve-dot';
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const dist = 26 + Math.random() * 58;
        dot.style.setProperty('--dx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
        dot.style.setProperty('--dy', `${(Math.sin(angle) * dist - 14).toFixed(1)}px`);
        dot.style.left = `${15 + Math.random() * 70}%`;
        dot.style.top = `${15 + Math.random() * 70}%`;
        dot.style.animationDelay = `${Math.round(Math.random() * 140)}ms`;
        wrap.appendChild(dot);
    }
    msgEl.appendChild(wrap);
}

async function triggerMessageDissolve(msgId, roomId, targetUser) {
    if (!msgId || destroyedMsgIds.has(msgId)) return;
    destroyedMsgIds.add(msgId);
    saveDestroyedMsgIds();

    const msg = messagesData.get(msgId);
    const msgEl = messageElements.get(msgId);
    const latestEntry = getLatestMessageEntry();
    const isLatest = Boolean(latestEntry && latestEntry[0] === msgId);

    if (msgEl) {
        triggerHaptic(18);
        msgEl.classList.add('is-dissolving');
        spawnDissolveParticles(msgEl);
        await new Promise((resolve) => setTimeout(resolve, 640));
        msgEl.remove();
    }

    messageElements.delete(msgId);
    messagesData.delete(msgId);
    syncRoomCacheFromCurrentState(roomId);
    syncChatDateSeparators();
    updateScrollBottomButton();

    if (messageElements.size === 0 && activeRoomId === roomId) {
        showEmptyChatState(isSavedRoom(roomId) ? t('emptySaved') : t('emptyChat'));
    }

    if (currentUser && firebaseReady && msg && canDeleteMessage(msg, roomId)) {
        try {
            await fb.remove(fb.ref(db, `messages/${roomId}/${msgId}`));
            if (isLatest) {
                await syncRoomLastMessageAfterDelete(roomId, targetUser, msgId);
            }
        } catch (_) {}
    }
}

// ==================== ۲. ارسال پیام ویدیویی دایره‌ای (Circular Video Notes مثل تلگرام — باز شدن فوری + چرخش بدون قطع ضبط) ====================
const VIDEO_NOTE_MARKER_REGEX = /\u200B\[VIDEO_NOTE:([a-z0-9/+.-]+)\]\u200B/i;
const MAX_VIDEO_NOTE_SECONDS = 12;
const MAX_VIDEO_NOTE_RAW_BYTES = 655000;
const VIDEO_NOTE_CANVAS_SIZE = 480;
const videoNoteOverlayEl = document.getElementById('video-note-overlay');
const videoNotePreviewEl = document.getElementById('video-note-preview');
const videoNoteTimerEl = document.getElementById('video-note-timer');
const videoNoteRingProgressEl = document.getElementById('video-note-ring-progress');

let videoNoteRecorder = null;
let videoNoteVideoStream = null;
let videoNoteAudioStream = null;
let videoNoteCanvas = null;
let videoNoteCanvasCtx = null;
let videoNoteCanvasStream = null;
let videoNoteDrawRaf = null;
let videoNoteCompositorActive = false;
let videoNoteRingRaf = null;
let videoNoteSnapshotEl = null;
let videoNoteChunks = [];
let videoNoteBytes = 0;
let videoNoteTimerInterval = null;
let videoNoteStartTime = 0;
let videoNoteCanceled = false;
let videoNoteFacingMode = 'user';
let videoNoteRoomAtStart = null;
let videoNoteTargetAtStart = null;
let isStartingVideoNote = false;
let isFlippingVideoNote = false;
let videoNoteSessionToken = 0;
let videoNoteOverlayCloseTimer = null;
let activeVideoNotePlayer = null;
const videoNoteBlobUrlCache = new Map();

function makeVideoNoteMarker(mime) {
    const clean = String(mime || 'video/webm').split(';')[0].trim().toLowerCase();
    return `\u200B[VIDEO_NOTE:${clean}]\u200B`;
}

function isVideoNoteText(text) {
    return typeof text === 'string' && VIDEO_NOTE_MARKER_REGEX.test(text);
}

function parseVideoNoteMeta(msg) {
    if (!msg || typeof msg.text !== 'string' || !isValidAudioDataUrl(msg.audio)) return null;
    const m = msg.text.match(VIDEO_NOTE_MARKER_REGEX);
    if (!m) return null;
    return { mime: m[1] || 'video/webm' };
}

function isVideoNoteMessage(msg) {
    return Boolean(parseVideoNoteMeta(msg));
}

function getSupportedVideoNoteMimeType() {
    if (typeof MediaRecorder === 'undefined') return '';
    const candidates = [
        'video/webm;codecs=vp8,opus',
        'video/webm;codecs=vp9,opus',
        'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
        'video/webm',
        'video/mp4'
    ];
    for (const mime of candidates) {
        if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(mime)) {
            return mime;
        }
    }
    return '';
}

const videoNotePendingUrlPromises = new Map();

function getVideoNoteObjectUrl(msgId, audioDataUrl, targetMime) {
    const cacheKey = `${msgId}_${audioDataUrl.length}`;
    if (videoNoteBlobUrlCache.has(cacheKey)) {
        return videoNoteBlobUrlCache.get(cacheKey);
    }
    try {
        const base64Part = audioDataUrl.split(',')[1] || '';
        const binary = atob(base64Part);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i += 1) {
            bytes[i] = binary.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: targetMime || 'video/webm' });
        const url = URL.createObjectURL(blob);
        videoNoteBlobUrlCache.set(cacheKey, url);
        return url;
    } catch (_) {
        return audioDataUrl.replace(/^data:audio\/[^;]+;base64,/i, `data:${targetMime || 'video/webm'};base64,`);
    }
}

async function getVideoNoteObjectUrlAsync(msgId, audioDataUrl, targetMime) {
    const cacheKey = `${msgId}_${audioDataUrl.length}`;
    if (videoNoteBlobUrlCache.has(cacheKey)) {
        return videoNoteBlobUrlCache.get(cacheKey);
    }
    if (videoNotePendingUrlPromises.has(cacheKey)) {
        return videoNotePendingUrlPromises.get(cacheKey);
    }
    const cleanMime = String(targetMime || 'video/webm').split(';')[0].trim().toLowerCase() || 'video/webm';
    const promise = (async () => {
        try {
            const videoDataUrl = audioDataUrl.replace(/^data:audio\/[^;]+;base64,/i, `data:${cleanMime};base64,`);
            const res = await fetch(videoDataUrl);
            const blob = await res.blob();
            const url = URL.createObjectURL(blob.type ? blob : new Blob([blob], { type: cleanMime }));
            videoNoteBlobUrlCache.set(cacheKey, url);
            return url;
        } catch (_) {
            return getVideoNoteObjectUrl(msgId, audioDataUrl, cleanMime);
        } finally {
            videoNotePendingUrlPromises.delete(cacheKey);
        }
    })();
    videoNotePendingUrlPromises.set(cacheKey, promise);
    return promise;
}

function downloadVideoNoteDataUrl(audioDataUrl, targetMime = 'video/webm', prefix = 'nova-video-note') {
    if (!isValidAudioDataUrl(audioDataUrl)) return;
    try {
        const cleanMime = String(targetMime || 'video/webm').split(';')[0].trim().toLowerCase();
        const ext = cleanMime.includes('mp4') ? 'mp4' : 'webm';
        const base64Part = audioDataUrl.split(',')[1] || '';
        const binaryStr = atob(base64Part);
        const bytes = new Uint8Array(binaryStr.length);
        for (let i = 0; i < binaryStr.length; i += 1) {
            bytes[i] = binaryStr.charCodeAt(i);
        }

        const blob = new Blob([bytes], { type: cleanMime || 'video/webm' });
        const blobUrl = URL.createObjectURL(blob);
        const now = new Date();
        const stamp = [
            now.getFullYear(),
            String(now.getMonth() + 1).padStart(2, '0'),
            String(now.getDate()).padStart(2, '0'),
            '-',
            String(now.getHours()).padStart(2, '0'),
            String(now.getMinutes()).padStart(2, '0'),
            String(now.getSeconds()).padStart(2, '0')
        ].join('');

        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `${prefix}-${stamp}.${ext}`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
        triggerHaptic(12);
        showChatNotice(t('videoDownloadedNotice'), true, 2200);
    } catch (err) {
        console.error('Download video note error:', err);
        showChatNotice('خطا در ذخیره پیام ویدیویی.');
    }
}

function stopActiveVideoNotePlayback() {
    if (!activeVideoNotePlayer) return;
    try {
        activeVideoNotePlayer.pause();
    } catch (_) {}
    activeVideoNotePlayer = null;
}

function stopStreamTracksSafe(stream) {
    if (!stream) return;
    stream.getTracks().forEach((track) => {
        try { track.stop(); } catch (_) {}
    });
}

function stopVideoNoteCompositorLoop() {
    videoNoteCompositorActive = false;
    if (videoNoteDrawRaf) {
        cancelAnimationFrame(videoNoteDrawRaf);
        videoNoteDrawRaf = null;
    }
    if (videoNoteRingRaf) {
        cancelAnimationFrame(videoNoteRingRaf);
        videoNoteRingRaf = null;
    }
    if (videoNoteCanvasStream) {
        stopStreamTracksSafe(videoNoteCanvasStream);
        videoNoteCanvasStream = null;
    }
}

function clearVideoNoteFlipSnapshot() {
    if (videoNoteSnapshotEl) {
        videoNoteSnapshotEl.classList.remove('is-visible');
    }
    const liveFrame = videoNoteOverlayEl?.querySelector('.video-note-live-frame');
    if (liveFrame) {
        liveFrame.classList.remove('is-warming', 'is-flipping');
    }
}

function stopVideoNoteTracks() {
    if (videoNoteTimerInterval) {
        clearInterval(videoNoteTimerInterval);
        videoNoteTimerInterval = null;
    }
    stopVideoNoteCompositorLoop();
    stopStreamTracksSafe(videoNoteVideoStream);
    videoNoteVideoStream = null;
    if (videoNoteAudioPipeline) {
        videoNoteAudioPipeline.cleanup();
        videoNoteAudioPipeline = null;
    }
    stopStreamTracksSafe(videoNoteAudioStream);
    videoNoteAudioStream = null;
    if (videoNotePreviewEl) {
        videoNotePreviewEl.srcObject = null;
        videoNotePreviewEl.classList.remove('is-ready');
    }
    clearVideoNoteFlipSnapshot();
}

function updateVideoNoteRingUI(ratio) {
    if (!videoNoteRingProgressEl) return;
    const circumference = 2 * Math.PI * 126;
    const clamped = Math.min(1, Math.max(0, ratio));
    videoNoteRingProgressEl.style.strokeDasharray = `${circumference.toFixed(1)}`;
    videoNoteRingProgressEl.style.strokeDashoffset = `${(circumference * (1 - clamped)).toFixed(1)}`;
}

function ensureVideoNoteCanvas() {
    if (!videoNoteCanvas) {
        videoNoteCanvas = document.createElement('canvas');
        videoNoteCanvas.width = VIDEO_NOTE_CANVAS_SIZE;
        videoNoteCanvas.height = VIDEO_NOTE_CANVAS_SIZE;
        videoNoteCanvasCtx = videoNoteCanvas.getContext('2d', { alpha: false });
        if (videoNoteCanvasCtx) {
            videoNoteCanvasCtx.imageSmoothingEnabled = true;
            videoNoteCanvasCtx.imageSmoothingQuality = 'high';
        }
    }
    return videoNoteCanvas;
}

function drawVideoFrameToSquareCanvas(ctx, videoEl, size, mirrored) {
    if (!ctx || !videoEl || videoEl.readyState < 2 || !videoEl.videoWidth || !videoEl.videoHeight) {
        return false;
    }
    const vw = videoEl.videoWidth;
    const vh = videoEl.videoHeight;
    const minSide = Math.min(vw, vh);
    const sx = (vw - minSide) * 0.5;
    const sy = (vh - minSide) * 0.5;

    ctx.save();
    if (mirrored) {
        ctx.translate(size, 0);
        ctx.scale(-1, 1);
    }
    ctx.drawImage(videoEl, sx, sy, minSide, minSide, 0, 0, size, size);
    ctx.restore();
    return true;
}

function startVideoNoteCompositorLoop() {
    stopVideoNoteCompositorLoop();
    const canvas = ensureVideoNoteCanvas();
    const ctx = videoNoteCanvasCtx;
    ctx.fillStyle = '#060a14';
    ctx.fillRect(0, 0, VIDEO_NOTE_CANVAS_SIZE, VIDEO_NOTE_CANVAS_SIZE);

    // رسم فوری اولین فریم واقعی دوربین قبل از شروع captureStream تا فریم صفر سیاه نباشد
    if (videoNotePreviewEl) {
        drawVideoFrameToSquareCanvas(ctx, videoNotePreviewEl, VIDEO_NOTE_CANVAS_SIZE, videoNoteFacingMode === 'user');
    }

    videoNoteCompositorActive = true;
    const drawFrame = () => {
        if (!videoNoteCompositorActive) {
            videoNoteDrawRaf = null;
            return;
        }
        // حین چرخش دوربین، آخرین فریم روی بوم حفظ می‌شود تا ویدیو سیاه نشود و ضبط قطع نگردد
        if (!isFlippingVideoNote && videoNotePreviewEl) {
            drawVideoFrameToSquareCanvas(ctx, videoNotePreviewEl, VIDEO_NOTE_CANVAS_SIZE, videoNoteFacingMode === 'user');
        }
        videoNoteDrawRaf = requestAnimationFrame(drawFrame);
    };
    videoNoteDrawRaf = requestAnimationFrame(drawFrame);

    if (typeof canvas.captureStream === 'function') {
        videoNoteCanvasStream = canvas.captureStream(30);
        return videoNoteCanvasStream;
    }
    return null;
}

function showVideoNoteFlipSnapshot() {
    const liveFrame = videoNoteOverlayEl?.querySelector('.video-note-live-frame');
    if (!liveFrame || !videoNotePreviewEl) return;
    if (!videoNoteSnapshotEl) {
        videoNoteSnapshotEl = document.createElement('canvas');
        videoNoteSnapshotEl.className = 'video-note-flip-snapshot';
        videoNoteSnapshotEl.width = VIDEO_NOTE_CANVAS_SIZE;
        videoNoteSnapshotEl.height = VIDEO_NOTE_CANVAS_SIZE;
        liveFrame.appendChild(videoNoteSnapshotEl);
    }
    const snapCtx = videoNoteSnapshotEl.getContext('2d');
    if (snapCtx) {
        drawVideoFrameToSquareCanvas(snapCtx, videoNotePreviewEl, VIDEO_NOTE_CANVAS_SIZE, videoNoteFacingMode === 'user');
    }
    videoNoteSnapshotEl.classList.add('is-visible');
}

function waitForVideoFirstFrame(videoEl, timeoutMs = 900) {
    return new Promise((resolve) => {
        if (!videoEl || (videoEl.readyState >= 2 && videoEl.videoWidth > 0)) {
            resolve();
            return;
        }
        let done = false;
        const finish = () => {
            if (done) return;
            done = true;
            videoEl.removeEventListener('loadeddata', finish);
            videoEl.removeEventListener('playing', finish);
            clearTimeout(timer);
            resolve();
        };
        const timer = setTimeout(finish, timeoutMs);
        videoEl.addEventListener('loadeddata', finish, { once: true });
        videoEl.addEventListener('playing', finish, { once: true });
    });
}

function closeVideoNoteOverlayUI(mode = 'cancel') {
    if (videoNoteOverlayCloseTimer) {
        clearTimeout(videoNoteOverlayCloseTimer);
        videoNoteOverlayCloseTimer = null;
    }
    if (!videoNoteOverlayEl) return;

    const wasOpen = !videoNoteOverlayEl.classList.contains('hidden');
    if (!wasOpen) {
        updateVideoNoteRingUI(0);
        return;
    }

    if (mode === 'instant') {
        videoNoteOverlayEl.classList.remove('is-sending', 'is-closing');
        videoNoteOverlayEl.classList.add('hidden');
        updateVideoNoteRingUI(0);
        if (videoNoteTimerEl) videoNoteTimerEl.textContent = `00:00 / 00:${MAX_VIDEO_NOTE_SECONDS}`;
        popOverlayHistoryIfManual(true);
        return;
    }

    const animClass = mode === 'send' ? 'is-sending' : 'is-closing';
    const delayMs = mode === 'send' ? 340 : 220;
    videoNoteOverlayEl.classList.remove('is-sending', 'is-closing');
    videoNoteOverlayEl.classList.add(animClass);
    markAppAnimating(delayMs + 40);

    videoNoteOverlayCloseTimer = setTimeout(() => {
        videoNoteOverlayCloseTimer = null;
        videoNoteOverlayEl.classList.add('hidden');
        videoNoteOverlayEl.classList.remove('is-sending', 'is-closing');
        updateVideoNoteRingUI(0);
        if (videoNoteTimerEl) {
            videoNoteTimerEl.textContent = `00:00 / 00:${MAX_VIDEO_NOTE_SECONDS}`;
        }
    }, delayMs);

    popOverlayHistoryIfManual(false);
}

async function acquireVideoNoteVideoStream(facingMode, preferExact = false) {
    const baseConstraints = {
        facingMode: preferExact ? { exact: facingMode } : { ideal: facingMode },
        width: { ideal: 720, max: 1280 },
        height: { ideal: 720, max: 1280 },
        frameRate: { ideal: 30, max: 30 }
    };
    return navigator.mediaDevices.getUserMedia({
        video: baseConstraints,
        audio: false
    });
}

async function attachVideoStreamToPreview(stream, mirrored) {
    if (!videoNotePreviewEl || !stream) return;
    videoNotePreviewEl.srcObject = stream;
    videoNotePreviewEl.classList.toggle('is-mirrored', mirrored);
    await videoNotePreviewEl.play().catch(() => {});
    await waitForVideoFirstFrame(videoNotePreviewEl, 700);
    videoNotePreviewEl.classList.add('is-ready');
}

function startVideoNoteMediaRecorder(sessionToken) {
    if (sessionToken !== videoNoteSessionToken) return;
    const canvasStream = startVideoNoteCompositorLoop();
    const recordTracks = [];

    if (canvasStream && canvasStream.getVideoTracks().length > 0) {
        recordTracks.push(canvasStream.getVideoTracks()[0]);
    } else if (videoNoteVideoStream && videoNoteVideoStream.getVideoTracks().length > 0) {
        recordTracks.push(videoNoteVideoStream.getVideoTracks()[0]);
    }

    if (videoNoteAudioPipeline) {
        videoNoteAudioPipeline.cleanup();
        videoNoteAudioPipeline = null;
    }
    if (videoNoteAudioStream && videoNoteAudioStream.getAudioTracks().length > 0) {
        videoNoteAudioPipeline = createStudioProcessedAudioPipeline(videoNoteAudioStream);
        const processedTrack = videoNoteAudioPipeline?.stream?.getAudioTracks?.()[0];
        recordTracks.push(processedTrack || videoNoteAudioStream.getAudioTracks()[0]);
    }

    if (recordTracks.length === 0) return;

    const combinedStream = new MediaStream(recordTracks);
    videoNoteChunks = [];
    videoNoteBytes = 0;
    videoNoteCanceled = false;
    videoNoteStartTime = Date.now();

    const mimeType = getSupportedVideoNoteMimeType();
    let rec;
    try {
        const opts = {
            videoBitsPerSecond: 400000,
            audioBitsPerSecond: 128000
        };
        if (mimeType) opts.mimeType = mimeType;
        rec = new MediaRecorder(combinedStream, opts);
    } catch (_) {
        rec = new MediaRecorder(combinedStream);
    }
    videoNoteRecorder = rec;

    rec.ondataavailable = (e) => {
        if (rec !== videoNoteRecorder) return;
        if (e.data && e.data.size > 0) {
            videoNoteChunks.push(e.data);
            videoNoteBytes += e.data.size;
            if (videoNoteBytes >= MAX_VIDEO_NOTE_RAW_BYTES && rec.state === 'recording') {
                finishVideoNoteRecording();
            }
        }
    };

    rec.onstop = async () => {
        if (rec !== videoNoteRecorder) return;

        const wasCanceled = videoNoteCanceled;
        const elapsedMs = Date.now() - videoNoteStartTime;
        const durationSec = Math.min(MAX_VIDEO_NOTE_SECONDS, Math.max(1, Math.round(elapsedMs / 1000)));
        const roomToSend = videoNoteRoomAtStart;
        const targetToSend = videoNoteTargetAtStart;
        const replyData = replyingToMessage ? { ...replyingToMessage } : null;
        const rawMime = (rec.mimeType || mimeType || 'video/webm').split(';')[0].trim().toLowerCase();
        const chunksCopy = videoNoteChunks.slice();

        videoNoteRecorder = null;
        videoNoteChunks = [];
        videoNoteBytes = 0;
        isFlippingVideoNote = false;
        stopVideoNoteTracks();

        if (wasCanceled || chunksCopy.length === 0 || !currentUser || !firebaseReady) {
            closeVideoNoteOverlayUI('cancel');
            return;
        }

        // انیمیشن جذاب ارسال پیام ویدیویی
        closeVideoNoteOverlayUI('send');
        playChatSound('send');
        triggerHaptic(18);
        showChatNotice(t('videoNoteSending'), true, 0);

        try {
            const blob = new Blob(chunksCopy, { type: rawMime || 'video/webm' });
            const rawDataUrl = await readBlobAsDataUrl(blob);
            // تبدیل هدر به data:audio/webm برای سازگاری کامل ۱۰۰٪ با قوانین Firebase RTDB
            const base64Body = String(rawDataUrl).split(',')[1] || '';
            const wrappedAudioUrl = `data:audio/webm;base64,${base64Body}`;

            if (!base64Body || wrappedAudioUrl.length > MAX_AUDIO_DATA_URL_LENGTH) {
                throw new Error('VIDEO_NOTE_TOO_LARGE');
            }

            const timeStr = getCurrentTime();
            const payload = {
                text: makeVideoNoteMarker(rawMime || 'video/webm'),
                audio: wrappedAudioUrl,
                audioDuration: durationSec,
                senderUid: currentUser.uid,
                senderKey: currentUser.key,
                senderName: currentUser.username,
                time: timeStr,
                timestamp: fb.serverTimestamp()
            };
            if (replyData) payload.replyTo = replyData;

            await fb.push(fb.ref(db, `messages/${roomToSend}`), payload);
            if (isPrivateRoom(roomToSend) && targetToSend) {
                syncPrivateChatContacts(targetToSend, t('videoNoteLabel'), timeStr);
            } else if (isGroupRoom(roomToSend)) {
                updateGroupLastMessage(roomToSend, t('videoNoteLabel'), timeStr);
            }
            cancelReplyMessage();
            hideChatNotice();
        } catch (err) {
            console.error('Video note error:', err);
            if (err?.message === 'VIDEO_NOTE_TOO_LARGE') {
                showChatNotice(t('videoNoteTooLarge'));
            } else if (isPermissionDeniedError(err)) {
                showChatNotice('ارسال پیام ویدیویی مجاز نیست. Rules فایربیس را بررسی کنید.');
            } else {
                showChatNotice('خطا در ارسال پیام ویدیویی! اتصال اینترنت را بررسی کنید.');
            }
        }
    };

    rec.start(250);
    updateVideoNoteRingUI(0);
    if (videoNoteTimerEl) {
        videoNoteTimerEl.textContent = `00:00 / 00:${MAX_VIDEO_NOTE_SECONDS}`;
    }

    if (videoNoteTimerInterval) {
        clearInterval(videoNoteTimerInterval);
        videoNoteTimerInterval = null;
    }
    if (videoNoteRingRaf) {
        cancelAnimationFrame(videoNoteRingRaf);
        videoNoteRingRaf = null;
    }
    let lastShownSec = -1;
    const tickRecRing = () => {
        if (!videoNoteRecorder || videoNoteRecorder.state !== 'recording') {
            videoNoteRingRaf = null;
            return;
        }
        const elapsedMs = Date.now() - videoNoteStartTime;
        const elapsedSec = Math.floor(elapsedMs / 1000);
        if (elapsedSec !== lastShownSec) {
            lastShownSec = elapsedSec;
            if (videoNoteTimerEl) {
                videoNoteTimerEl.textContent = `${formatVoiceDuration(elapsedSec)} / 00:${MAX_VIDEO_NOTE_SECONDS}`;
            }
        }
        updateVideoNoteRingUI(elapsedMs / (MAX_VIDEO_NOTE_SECONDS * 1000));
        if (elapsedMs >= MAX_VIDEO_NOTE_SECONDS * 1000) {
            videoNoteRingRaf = null;
            finishVideoNoteRecording();
            return;
        }
        videoNoteRingRaf = requestAnimationFrame(tickRecRing);
    };
    videoNoteRingRaf = requestAnimationFrame(tickRecRing);
}

window.startVideoNoteRecording = async function () {
    if (!currentUser || !firebaseReady || isStartingVideoNote || isFlippingVideoNote) return;
    if (videoNoteRecorder && videoNoteRecorder.state === 'recording') return;

    if (isPrivateRoom(activeRoomId) && activeTargetUser && (blockedUsersMap[activeTargetUser.uid] || isBlockedByTarget)) {
        showChatNotice(t('cannotSendBlocked'));
        return;
    }

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        showChatNotice(t('videoNoteCameraError'));
        return;
    }

    const sessionToken = ++videoNoteSessionToken;
    isStartingVideoNote = true;
    videoNoteCanceled = false;
    stopActiveVoicePlayback();
    stopActiveVideoNotePlayback();
    stopMyTypingStatus();
    if (editingMessageId) cancelEditMessage();
    emojiPicker?.classList.add('hidden');

    videoNoteRoomAtStart = activeRoomId;
    videoNoteTargetAtStart = activeTargetUser;

    // باز کردن فوری پنجره ضبط با انیمیشن نرم تلگرامی (بدون هیچ مکثی قبل از باز شدن دوربین!)
    if (videoNoteOverlayCloseTimer) {
        clearTimeout(videoNoteOverlayCloseTimer);
        videoNoteOverlayCloseTimer = null;
    }
    const liveFrame = videoNoteOverlayEl?.querySelector('.video-note-live-frame');
    if (liveFrame) liveFrame.classList.add('is-warming');
    if (videoNotePreviewEl) videoNotePreviewEl.classList.remove('is-ready');
    updateVideoNoteRingUI(0);
    if (videoNoteTimerEl) {
        videoNoteTimerEl.textContent = `00:00 / 00:${MAX_VIDEO_NOTE_SECONDS}`;
    }
    if (videoNoteOverlayEl) {
        const wasHidden = videoNoteOverlayEl.classList.contains('hidden');
        videoNoteOverlayEl.classList.remove('is-sending', 'is-closing', 'hidden');
        markAppAnimating(340);
        if (wasHidden) pushOverlayHistory('video-note');
    }
    triggerHaptic(16);

    let initialStream = null;
    try {
        try {
            initialStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: { ideal: videoNoteFacingMode },
                    width: { ideal: 720, max: 1280 },
                    height: { ideal: 720, max: 1280 },
                    frameRate: { ideal: 30, max: 30 }
                },
                audio: TELEGRAM_CLEAN_AUDIO_CONSTRAINTS
            });
        } catch (_) {
            initialStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        }
    } catch (err) {
        console.error(err);
        if (sessionToken === videoNoteSessionToken) {
            isStartingVideoNote = false;
            stopVideoNoteTracks();
            closeVideoNoteOverlayUI('cancel');
            showChatNotice(t('videoNoteCameraError'));
        }
        return;
    }

    // اگر کاربر حین باز شدن دوربین لغو کرد یا خارج شد، استریم را فوراً ببند
    if (sessionToken !== videoNoteSessionToken || videoNoteCanceled || !currentUser) {
        stopStreamTracksSafe(initialStream);
        return;
    }

    const vTracks = initialStream.getVideoTracks();
    const aTracks = initialStream.getAudioTracks();
    videoNoteVideoStream = vTracks.length ? new MediaStream(vTracks) : null;
    videoNoteAudioStream = aTracks.length ? new MediaStream(aTracks) : null;

    await attachVideoStreamToPreview(videoNoteVideoStream, videoNoteFacingMode === 'user');

    if (sessionToken !== videoNoteSessionToken || videoNoteCanceled || !currentUser) {
        stopVideoNoteTracks();
        return;
    }

    if (liveFrame) liveFrame.classList.remove('is-warming');
    isStartingVideoNote = false;
    startVideoNoteMediaRecorder(sessionToken);
};

window.flipVideoNoteCamera = async function () {
    if (!videoNoteOverlayEl || videoNoteOverlayEl.classList.contains('hidden') || isFlippingVideoNote || isStartingVideoNote) return;
    const sessionToken = videoNoteSessionToken;
    isFlippingVideoNote = true;
    markAppAnimating(520);
    triggerHaptic(14);

    const flipBtn = document.getElementById('video-note-flip-btn');
    const liveFrame = videoNoteOverlayEl.querySelector('.video-note-live-frame');
    if (flipBtn) {
        flipBtn.disabled = true;
        flipBtn.classList.toggle('is-flipped');
    }

    // ذخیره فوری آخرین فریم برای انتقال نرم و بدون صفحه سیاه و بدون لگ
    showVideoNoteFlipSnapshot();
    if (liveFrame) liveFrame.classList.add('is-flipping');

    const prevFacing = videoNoteFacingMode;
    const nextFacing = prevFacing === 'user' ? 'environment' : 'user';
    videoNoteFacingMode = nextFacing;

    // فقط ترک ویدیو متوقف می‌شود؛ میکروفون و MediaRecorder بدون لحظه‌ای توقف به ضبط ادامه می‌دهند!
    stopStreamTracksSafe(videoNoteVideoStream);
    videoNoteVideoStream = null;

    let newVideoStream = null;
    let fellBackToPrev = false;
    try {
        newVideoStream = await acquireVideoNoteVideoStream(nextFacing, true);
    } catch (_) {
        fellBackToPrev = true;
        videoNoteFacingMode = prevFacing;
        try {
            newVideoStream = await acquireVideoNoteVideoStream(prevFacing, false);
        } catch (fallbackErr) {
            console.error('Flip camera fallback error:', fallbackErr);
        }
    }

    if (sessionToken !== videoNoteSessionToken || !videoNoteOverlayEl || videoNoteOverlayEl.classList.contains('hidden') || videoNoteOverlayEl.classList.contains('is-closing')) {
        stopStreamTracksSafe(newVideoStream);
        isFlippingVideoNote = false;
        if (flipBtn) flipBtn.disabled = false;
        if (liveFrame) liveFrame.classList.remove('is-flipping');
        return;
    }

    if (newVideoStream) {
        videoNoteVideoStream = newVideoStream;
        await attachVideoStreamToPreview(videoNoteVideoStream, videoNoteFacingMode === 'user');
    }

    if (fellBackToPrev) {
        showChatNotice(t('videoNoteNoSecondCam'), true, 2200);
    }

    isFlippingVideoNote = false;
    requestAnimationFrame(() => {
        if (videoNoteSnapshotEl) videoNoteSnapshotEl.classList.remove('is-visible');
        if (liveFrame) liveFrame.classList.remove('is-flipping');
        if (flipBtn) flipBtn.disabled = false;
    });
};

window.finishVideoNoteRecording = function () {
    if (isStartingVideoNote) {
        cancelVideoNoteRecording();
        return;
    }
    if (!videoNoteRecorder || videoNoteRecorder.state !== 'recording') return;
    videoNoteSessionToken += 1;
    videoNoteCanceled = false;
    try {
        if (typeof videoNoteRecorder.requestData === 'function') {
            videoNoteRecorder.requestData();
        }
    } catch (_) {}
    try {
        videoNoteRecorder.stop();
    } catch (_) {
        stopVideoNoteTracks();
        closeVideoNoteOverlayUI('cancel');
    }
};

window.cancelVideoNoteRecording = function () {
    videoNoteSessionToken += 1;
    videoNoteCanceled = true;
    isStartingVideoNote = false;
    isFlippingVideoNote = false;
    const rec = videoNoteRecorder;
    if (rec && rec.state === 'recording') {
        try {
            rec.stop();
        } catch (_) {
            videoNoteRecorder = null;
            stopVideoNoteTracks();
            closeVideoNoteOverlayUI('cancel');
        }
    } else {
        videoNoteRecorder = null;
        stopVideoNoteTracks();
        closeVideoNoteOverlayUI('cancel');
    }
};

const activeSilentVideoNotes = new Set();

const videoNoteHydrateObserver = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const ctrl = entry.target._vnController;
            if (!ctrl) return;
            videoNoteHydrateObserver.unobserve(entry.target);
            ctrl.scheduleHydrate();
        });
    }, { rootMargin: '220px 0px', threshold: 0.01 })
    : null;

const videoNotePreviewObserver = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const ctrl = entry.target._vnController;
            if (!ctrl) return;
            ctrl.onVisibilityChange(entry.isIntersecting);
        });
    }, { threshold: 0.45 })
    : null;

function createTelegramVideoNotePlayer(msgId, msg, meta) {
    const fallbackDuration = typeof msg.audioDuration === 'number' && msg.audioDuration > 0 ? msg.audioDuration : 0;
    const targetMime = meta?.mime || 'video/webm';

    const wrap = document.createElement('div');
    wrap.className = 'tg-video-note-player';

    // هاله نبض‌دار سبک GPU دور دایره هنگام پخش (سبک تلگرام)
    const ambientRing = document.createElement('span');
    ambientRing.className = 'tg-vn-ambient-ring';
    ambientRing.setAttribute('aria-hidden', 'true');

    const circle = document.createElement('div');
    circle.className = 'tg-video-note-circle';

    const svgNS = 'http://www.w3.org/2000/svg';
    const ringSvg = document.createElementNS(svgNS, 'svg');
    ringSvg.setAttribute('class', 'tg-video-note-ring');
    ringSvg.setAttribute('viewBox', '0 0 216 216');
    ringSvg.setAttribute('aria-hidden', 'true');
    const ringCircle = document.createElementNS(svgNS, 'circle');
    ringCircle.setAttribute('cx', '108');
    ringCircle.setAttribute('cy', '108');
    ringCircle.setAttribute('r', '104');
    const circumference = 2 * Math.PI * 104;
    ringCircle.style.strokeDasharray = `${circumference.toFixed(1)}`;
    ringCircle.style.strokeDashoffset = `${circumference.toFixed(1)}`;
    ringSvg.appendChild(ringCircle);

    const videoEl = document.createElement('video');
    videoEl.playsInline = true;
    videoEl.setAttribute('playsinline', '');
    videoEl.setAttribute('webkit-playsinline', '');
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.preload = 'metadata';

    // فلش لحظه‌ای آیکون مکث/پخش وسط دایره (دقیقاً مثل انیمیشن تلگرام هنگام لمس)
    const stateFlash = document.createElement('span');
    stateFlash.className = 'tg-video-note-state-flash';
    stateFlash.setAttribute('aria-hidden', 'true');

    // کپسول زمان به سبک تلگرام در گوشه کناری پایین دایره (با آیکون بی‌صدا / نقطه زنده)
    const durBadge = document.createElement('span');
    durBadge.className = 'tg-video-note-dur';
    durBadge.setAttribute('dir', 'ltr');
    const durDot = document.createElement('i');
    durDot.className = 'tg-vn-live-dot';
    const durMutedIco = document.createElement('span');
    durMutedIco.className = 'tg-vn-muted-ico';
    durMutedIco.setAttribute('aria-hidden', 'true');
    durMutedIco.innerHTML = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
    const durTextEl = document.createElement('span');
    durTextEl.textContent = formatVoiceDuration(fallbackDuration);
    durBadge.append(durDot, durTextEl, durMutedIco);

    circle.append(videoEl, ringSvg, stateFlash);
    wrap.append(ambientRing, circle, durBadge);

    // دکمه شناور تغییر سرعت پخش (1x / 1.5x / 2x) مثل تلگرام که فقط حین پخش نرم ظاهر می‌شود
    const speedBtn = document.createElement('button');
    speedBtn.type = 'button';
    speedBtn.className = 'tg-video-note-speed-btn';
    speedBtn.setAttribute('dir', 'ltr');
    speedBtn.title = isEnglish() ? 'Playback speed' : 'سرعت پخش';
    speedBtn.textContent = `${VOICE_SPEEDS[globalVoiceSpeedIndex]}x`;
    speedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        globalVoiceSpeedIndex = (globalVoiceSpeedIndex + 1) % VOICE_SPEEDS.length;
        const rate = VOICE_SPEEDS[globalVoiceSpeedIndex];
        videoEl.playbackRate = rate;
        triggerHaptic(10);
        document.querySelectorAll('.tg-video-note-speed-btn, .tg-voice-speed-btn').forEach((btn) => {
            btn.textContent = `${rate}x`;
        });
        speedBtn.classList.remove('is-pop');
        void speedBtn.offsetWidth;
        speedBtn.classList.add('is-pop');
    });
    wrap.appendChild(speedBtn);

    // دکمه سریع ذخیره/دانلود ویدیو
    if (extractMessageTtl(msg.text) === 0) {
        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.className = 'tg-video-note-save-btn';
        saveBtn.title = t('downloadVideoMenu');
        saveBtn.setAttribute('aria-label', t('downloadVideoMenu'));
        saveBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>';
        saveBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            downloadVideoNoteDataUrl(msg.audio, targetMime);
        });
        wrap.appendChild(saveBtn);
    }

    let progressRafId = null;
    let lastDurText = durTextEl.textContent;
    let lastKnownTime = 0;
    let lastKnownPerf = 0;
    let isSoundPlaying = false;
    let isUserPaused = false;
    let isVisibleInView = false;
    let flashTimer = null;
    let finishResetTimer = null;
    let previewDelayTimer = null;
    let isHydrated = false;
    let hydratePromise = null;

    const getEffectiveTotal = () => (
        Number.isFinite(videoEl.duration) && videoEl.duration > 0 ? videoEl.duration : fallbackDuration
    );

    const setDurDisplay = (sec) => {
        const txt = formatVoiceDuration(sec);
        if (txt !== lastDurText) {
            lastDurText = txt;
            durTextEl.textContent = txt;
        }
    };

    const hydrateVideoSource = async () => {
        if (isHydrated && videoEl.src) return true;
        if (hydratePromise) return hydratePromise;
        hydratePromise = (async () => {
            const url = await getVideoNoteObjectUrlAsync(msgId, msg.audio, targetMime);
            if (!videoEl.isConnected) return false;
            if (!videoEl.src) {
                videoEl.src = url;
            }
            isHydrated = true;
            return true;
        })().finally(() => {
            hydratePromise = null;
        });
        return hydratePromise;
    };

    const triggerStateFlash = (type) => {
        if (flashTimer) {
            clearTimeout(flashTimer);
            flashTimer = null;
        }
        stateFlash.innerHTML = type === 'pause'
            ? '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4.2" height="15" rx="1.5"></rect><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.5"></rect></svg>'
            : '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M7.5 4.8c0-1.1 1.2-1.8 2.15-1.22l10.6 6.45c.92.56.92 1.88 0 2.44l-10.6 6.45C8.7 19.5 7.5 18.8 7.5 17.7V4.8z"></path></svg>';
        stateFlash.classList.remove('is-flashing');
        void stateFlash.offsetWidth;
        stateFlash.classList.add('is-flashing');
        flashTimer = setTimeout(() => {
            stateFlash.classList.remove('is-flashing');
            flashTimer = null;
        }, 420);
    };

    const stopRingRaf = () => {
        if (progressRafId) {
            cancelAnimationFrame(progressRafId);
            progressRafId = null;
        }
    };

    const renderRingFrame = () => {
        if (!ringCircle.isConnected || !isSoundPlaying || videoEl.paused || videoEl.ended) {
            progressRafId = null;
            return;
        }
        const total = getEffectiveTotal();
        const nowPerf = performance.now();
        const rawCur = Number.isFinite(videoEl.currentTime) ? videoEl.currentTime : 0;

        let smoothCur = rawCur;
        if (rawCur !== lastKnownTime) {
            lastKnownTime = rawCur;
            lastKnownPerf = nowPerf;
        } else if (lastKnownPerf > 0) {
            const rate = Number.isFinite(videoEl.playbackRate) ? videoEl.playbackRate : 1;
            const extraSec = Math.min(0.22, ((nowPerf - lastKnownPerf) / 1000) * rate);
            smoothCur = rawCur + extraSec;
        }

        const ratio = total > 0 ? Math.min(1, Math.max(0, smoothCur / total)) : 0;
        ringCircle.style.strokeDashoffset = `${(circumference * (1 - ratio)).toFixed(2)}`;
        setDurDisplay(Math.max(0, total - rawCur));

        progressRafId = requestAnimationFrame(renderRingFrame);
    };

    const startRingRaf = () => {
        stopRingRaf();
        lastKnownTime = Number.isFinite(videoEl.currentTime) ? videoEl.currentTime : 0;
        lastKnownPerf = performance.now();
        progressRafId = requestAnimationFrame(renderRingFrame);
    };

    const stopSilentPreview = () => {
        if (previewDelayTimer) {
            clearTimeout(previewDelayTimer);
            previewDelayTimer = null;
        }
        activeSilentVideoNotes.delete(controller);
        if (isSoundPlaying) return;
        wrap.classList.remove('is-previewing');
        if (!videoEl.paused) {
            try { videoEl.pause(); } catch (_) {}
        }
    };

    const startSilentPreview = () => {
        if (isSoundPlaying || isUserPaused || !isVisibleInView || !videoEl.isConnected) return;
        if (previewDelayTimer) {
            clearTimeout(previewDelayTimer);
            previewDelayTimer = null;
        }
        const waitMs = Math.max(0, mobileTransitionUntil - Date.now()) + 120;
        previewDelayTimer = setTimeout(async () => {
            previewDelayTimer = null;
            if (isSoundPlaying || isUserPaused || !isVisibleInView || !videoEl.isConnected) return;
            if (chatMessages && chatMessages.classList.contains('is-scrolling')) return;

            const ready = await hydrateVideoSource();
            if (!ready || isSoundPlaying || isUserPaused || !isVisibleInView || !videoEl.isConnected) return;

            // حداکثر ۲ پیش‌نمایش بی‌صدا هم‌زمان برای صفر لگ روی موبایل
            if (activeSilentVideoNotes.size >= 2 && !activeSilentVideoNotes.has(controller)) {
                const oldest = activeSilentVideoNotes.values().next().value;
                if (oldest && oldest !== controller) oldest.stopSilentPreview();
            }

            activeSilentVideoNotes.add(controller);
            videoEl.muted = true;
            videoEl.loop = true;
            videoEl.playbackRate = 1;
            wrap.classList.add('is-previewing');
            videoEl.play().catch(() => {
                activeSilentVideoNotes.delete(controller);
                wrap.classList.remove('is-previewing');
            });
        }, waitMs);
    };

    const controller = {
        videoEl,
        stopSilentPreview,
        scheduleHydrate() {
            const waitMs = Math.max(0, mobileTransitionUntil - Date.now()) + 60;
            setTimeout(() => {
                if (videoEl.isConnected) {
                    hydrateVideoSource();
                }
            }, waitMs);
        },
        pause(fromUser = false) {
            if (finishResetTimer) {
                clearTimeout(finishResetTimer);
                finishResetTimer = null;
            }
            if (previewDelayTimer) {
                clearTimeout(previewDelayTimer);
                previewDelayTimer = null;
            }
            activeSilentVideoNotes.delete(controller);
            const wasPlaying = isSoundPlaying;
            isSoundPlaying = false;
            isUserPaused = Boolean(fromUser);
            stopRingRaf();
            videoEl.pause();
            videoEl.muted = true;
            wrap.classList.remove('is-playing', 'is-previewing');
            if (fromUser && wasPlaying) {
                wrap.classList.add('is-paused');
                triggerStateFlash('pause');
            } else {
                wrap.classList.remove('is-paused');
                ringCircle.style.strokeDashoffset = `${circumference.toFixed(1)}`;
                setDurDisplay(getEffectiveTotal());
            }
        },
        onVisibilityChange(visible) {
            isVisibleInView = visible;
            if (visible) {
                if (!isSoundPlaying && !isUserPaused) startSilentPreview();
            } else {
                if (isSoundPlaying) {
                    controller.pause(false);
                    if (activeVideoNotePlayer === controller) activeVideoNotePlayer = null;
                } else {
                    stopSilentPreview();
                }
            }
        }
    };

    wrap._vnController = controller;
    if (videoNoteHydrateObserver) {
        videoNoteHydrateObserver.observe(wrap);
    } else {
        controller.scheduleHydrate();
    }
    if (videoNotePreviewObserver) {
        videoNotePreviewObserver.observe(wrap);
    }

    videoEl.addEventListener('loadedmetadata', () => {
        setDurDisplay(getEffectiveTotal());
        if (videoEl.paused && videoEl.currentTime === 0) {
            try { videoEl.currentTime = 0.01; } catch (_) {}
        }
        if (isVisibleInView && !isSoundPlaying && !isUserPaused) {
            startSilentPreview();
        }
    });

    videoEl.addEventListener('ended', () => {
        if (!isSoundPlaying) return;
        stopRingRaf();
        isSoundPlaying = false;
        isUserPaused = false;
        ringCircle.style.strokeDashoffset = '0';
        wrap.classList.remove('is-playing', 'is-paused');
        wrap.classList.add('is-finishing');
        videoEl.muted = true;
        if (activeVideoNotePlayer === controller) activeVideoNotePlayer = null;

        finishResetTimer = setTimeout(() => {
            finishResetTimer = null;
            wrap.classList.remove('is-finishing');
            ringCircle.style.strokeDashoffset = `${circumference.toFixed(1)}`;
            setDurDisplay(getEffectiveTotal());
            try { videoEl.currentTime = 0.01; } catch (_) {}
            if (isVisibleInView) startSilentPreview();
        }, 320);
    });

    circle.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (finishResetTimer) {
            clearTimeout(finishResetTimer);
            finishResetTimer = null;
            wrap.classList.remove('is-finishing');
        }

        // اگر الان در حال پخش با صداست -> مکث با انیمیشن تلگرامی
        if (isSoundPlaying && !videoEl.paused) {
            triggerHaptic(10);
            controller.pause(true);
            if (activeVideoNotePlayer === controller) activeVideoNotePlayer = null;
            return;
        }

        await hydrateVideoSource();
        stopActiveVoicePlayback();
        if (activeVideoNotePlayer && activeVideoNotePlayer !== controller) {
            activeVideoNotePlayer.pause(false);
        }
        activeSilentVideoNotes.forEach((c) => {
            if (c !== controller) c.stopSilentPreview();
        });

        const resumingFromPause = isUserPaused && !videoEl.ended && videoEl.currentTime > 0.05;
        isSoundPlaying = true;
        isUserPaused = false;
        activeVideoNotePlayer = controller;

        videoEl.loop = false;
        videoEl.muted = false;
        videoEl.playbackRate = VOICE_SPEEDS[globalVoiceSpeedIndex];
        speedBtn.textContent = `${VOICE_SPEEDS[globalVoiceSpeedIndex]}x`;

        // اگر از حالت پیش‌نمایش بی‌صدا لمس شد، دقیقاً مثل تلگرام از اول (00:00) با صدا شروع شود
        if (!resumingFromPause) {
            try { videoEl.currentTime = 0; } catch (_) {}
            ringCircle.style.strokeDashoffset = `${circumference.toFixed(1)}`;
        }

        wrap.classList.remove('is-previewing', 'is-paused', 'is-finishing');
        wrap.classList.add('is-playing');
        triggerHaptic(14);
        if (resumingFromPause) {
            triggerStateFlash('play');
        }

        try {
            await videoEl.play();
            startRingRaf();
        } catch (err) {
            console.error('Video note play error:', err);
            controller.pause(false);
            if (activeVideoNotePlayer === controller) activeVideoNotePlayer = null;
        }
    });

    return wrap;
}

// ==================== اسکرول ابریشمی iOS صفحه اصلی (لیست چت‌ها — دسکتاپ + کشسانی موبایل) ====================
function initIosSidebarScroll() {
    if (!chatListEl) return;

    let idleTimer = null;
    chatListEl.addEventListener('scroll', () => {
        if (!chatListEl.classList.contains('is-scrolling')) {
            chatListEl.classList.add('is-scrolling');
        }
        if (idleTimer) clearTimeout(idleTimer);
        idleTimer = setTimeout(() => {
            idleTimer = null;
            chatListEl.classList.remove('is-scrolling');
        }, 130);
    }, { passive: true });

    // اسکرول اینرسی ابریشمی iOS/macOS با چرخ ماوس روی دسکتاپ
    let targetScroll = 0;
    let wheelRafId = null;

    const stepWheelScroll = () => {
        const diff = targetScroll - chatListEl.scrollTop;
        if (Math.abs(diff) < 0.6) {
            chatListEl.scrollTop = targetScroll;
            wheelRafId = null;
            return;
        }
        chatListEl.scrollTop += diff * 0.16;
        wheelRafId = requestAnimationFrame(stepWheelScroll);
    };

    chatListEl.addEventListener('wheel', (e) => {
        if (window.innerWidth <= 768 || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        const maxScroll = chatListEl.scrollHeight - chatListEl.clientHeight;
        if (maxScroll <= 0) return;

        // فقط برای چرخ ماوس پله‌ای؛ ترک‌پدهای روان نیتیو دست‌نخورده بمانند
        const isMouseWheel = e.deltaMode !== 0 || Math.abs(e.deltaY) >= 48;
        if (!isMouseWheel) return;

        e.preventDefault();
        if (!wheelRafId) targetScroll = chatListEl.scrollTop;
        const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
        targetScroll = Math.max(0, Math.min(maxScroll, targetScroll + delta * 0.92));
        if (!wheelRafId) {
            wheelRafId = requestAnimationFrame(stepWheelScroll);
        }
    }, { passive: false });

    chatListEl.addEventListener('pointerdown', () => {
        if (wheelRafId) {
            cancelAnimationFrame(wheelRafId);
            wheelRafId = null;
        }
    }, { passive: true });

    // کشسانی ملایم iOS (Rubber-Band) در انتهای لیست چت روی موبایل بدون تداخل با کشیدن استوری‌ها و صفر Reflow حین اسکرول
    let bounceStartY = 0;
    let cachedMaxScroll = 0;
    let isBottomBouncing = false;
    let currentPull = 0;

    chatListEl.addEventListener('touchstart', (e) => {
        if (window.innerWidth > 768 || e.touches.length !== 1) return;
        bounceStartY = e.touches[0].clientY;
        cachedMaxScroll = Math.max(0, chatListEl.scrollHeight - chatListEl.clientHeight);
        isBottomBouncing = false;
        currentPull = 0;
    }, { passive: true });

    chatListEl.addEventListener('touchmove', (e) => {
        if (window.innerWidth > 768 || e.touches.length !== 1 || cachedMaxScroll <= 0) return;
        const atBottom = chatListEl.scrollTop >= cachedMaxScroll - 2;
        if (!atBottom && !isBottomBouncing) return;
        const dy = e.touches[0].clientY - bounceStartY;

        if (atBottom && dy < -8) {
            isBottomBouncing = true;
            const excess = Math.abs(dy + 8);
            currentPull = -Math.min(46, Math.pow(excess, 0.72));
            chatListEl.style.transition = 'none';
            chatListEl.style.transform = `translate3d(0, ${currentPull.toFixed(1)}px, 0)`;
        } else if (isBottomBouncing && dy >= 0) {
            isBottomBouncing = false;
            currentPull = 0;
            chatListEl.style.transform = '';
        }
    }, { passive: true });

    const releaseBottomBounce = () => {
        if (!isBottomBouncing) return;
        isBottomBouncing = false;
        currentPull = 0;
        chatListEl.style.transition = 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)';
        chatListEl.style.transform = 'translate3d(0, 0, 0)';
        setTimeout(() => {
            chatListEl.style.transition = '';
            chatListEl.style.transform = '';
        }, 430);
    };

    chatListEl.addEventListener('touchend', releaseBottomBounce, { passive: true });
    chatListEl.addEventListener('touchcancel', releaseBottomBounce, { passive: true });
}

initIosSidebarScroll();


// ==================== پروفایل من و آرشیو استوری‌ها (سبک تلگرام) (v103) ====================
const myProfileViewModalEl = document.getElementById('my-profile-view-modal');

function getAllStoriesForUid(uid) {
    const map = storiesByUid[uid];
    if (!map || typeof map !== 'object') return [];
    const now = Date.now();
    return Object.entries(map)
        .map(([id, s]) => {
            const item = { id, ...(s || {}) };
            const exp = typeof item.expiresAt === 'number'
                ? item.expiresAt
                : (typeof item.createdAt === 'number' ? item.createdAt + STORY_DURATION_MS : now + STORY_DURATION_MS);
            item._isActive = exp > now;
            return item;
        })
        .filter((s) => s && s.id)
        .sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
}

function renderMyProfileModal() {
    if (!currentUser || !myProfileViewModalEl) return;

    const avEl = document.getElementById('my-profile-view-avatar');
    const ringEl = document.getElementById('my-profile-view-ring');
    const nameEl = document.getElementById('my-profile-view-name');
    const userEl = document.getElementById('my-profile-view-username');
    const bioEl = document.getElementById('my-profile-view-bio');
    const totalEl = document.getElementById('my-profile-stories-total');
    const activeEl = document.getElementById('my-profile-stories-active');
    const gridEl = document.getElementById('my-profile-stories-grid');

    applyAvatarToElement(avEl, currentUser);
    if (nameEl) nameEl.textContent = getUserDisplayLabel(currentUser);
    if (userEl) userEl.textContent = `@${currentUser.username}`;
    if (bioEl) {
        const bioText = typeof currentUser.bio === 'string' ? currentUser.bio.trim() : '';
        bioEl.textContent = bioText || t('noBio');
        bioEl.style.opacity = bioText ? '1' : '0.6';
    }

    const allStories = getAllStoriesForUid(currentUser.uid);
    const activeStories = allStories.filter((s) => s._isActive);

    if (ringEl) ringEl.classList.toggle('has-active-story', activeStories.length > 0);
    if (totalEl) totalEl.textContent = formatNum(allStories.length);
    if (activeEl) activeEl.textContent = formatNum(activeStories.length);

    if (!gridEl) return;
    gridEl.textContent = '';

    if (allStories.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'my-profile-stories-empty';
        empty.textContent = t('noMyStoriesYet');
        gridEl.appendChild(empty);
        return;
    }

    const frag = document.createDocumentFragment();
    allStories.forEach((story) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `my-story-tile${story._isActive ? ' is-live' : ''}`;

        if (story.type === 'video') {
            if (isValidImageDataUrl(story.thumb)) {
                const img = document.createElement('img');
                img.src = story.thumb;
                img.alt = t('storyVideoLabel');
                img.loading = 'lazy';
                img.decoding = 'async';
                card.appendChild(img);
            } else {
                const bg = document.createElement('div');
                bg.className = 'my-story-tile-text bg-grad-5';
                bg.textContent = '🎬';
                card.appendChild(bg);
            }
            const playBadge = document.createElement('span');
            playBadge.className = 'my-story-tile-video-badge';
            const durText = story.videoDuration ? formatVoiceDuration(story.videoDuration) : '';
            playBadge.textContent = durText ? `▶ ${durText}` : '▶';
            card.appendChild(playBadge);
        } else if (story.type === 'photo') {
            const thumbSrc = isValidImageDataUrl(story.thumb) ? story.thumb : (isValidImageDataUrl(story.image) ? story.image : '');
            if (thumbSrc) {
                const img = document.createElement('img');
                img.src = thumbSrc;
                img.alt = t('photoLabel');
                img.loading = 'lazy';
                img.decoding = 'async';
                card.appendChild(img);
            } else {
                const bg = document.createElement('div');
                bg.className = 'my-story-tile-text bg-grad-1';
                bg.textContent = '📷';
                card.appendChild(bg);
            }
        } else {
            const txtBox = document.createElement('div');
            txtBox.className = `my-story-tile-text ${story.bg || 'bg-grad-1'}`;
            txtBox.textContent = (story.text || '').slice(0, 64);
            card.appendChild(txtBox);
        }

        const topBadge = document.createElement('span');
        topBadge.className = `my-story-tile-status ${story._isActive ? 'live' : 'archived'}`;
        topBadge.textContent = story._isActive ? t('storyActiveBadge') : t('storyArchivedBadge');
        card.appendChild(topBadge);

        const viewsCount = story.viewers && typeof story.viewers === 'object'
            ? Object.keys(story.viewers).filter((u) => u && u !== currentUser.uid && story.viewers[u]).length
            : 0;
        const bottomMeta = document.createElement('div');
        bottomMeta.className = 'my-story-tile-footer';
        bottomMeta.textContent = `👁 ${formatNum(viewsCount)}`;
        card.appendChild(bottomMeta);

        card.addEventListener('click', () => openMyProfileStoryArchive(story.id));
        frag.appendChild(card);
    });

    gridEl.appendChild(frag);
}

function openMyProfileStoryArchive(startStoryId) {
    if (!storyViewerOverlayEl || !currentUser) return;
    const allStories = getAllStoriesForUid(currentUser.uid);
    if (allStories.length === 0) return;

    if (storyViewerCloseTimer) {
        clearTimeout(storyViewerCloseTimer);
        storyViewerCloseTimer = null;
    }

    storyViewerAuthor = currentUser;
    storyViewerQueue = allStories;
    const idx = allStories.findIndex((s) => s.id === startStoryId);
    storyViewerIndex = idx >= 0 ? idx : 0;
    storyPaused = false;

    const wasHidden = storyViewerOverlayEl.classList.contains('hidden');
    storyViewerOverlayEl.classList.remove('is-closing');
    document.body.classList.add('story-viewer-open');
    markAppAnimating(380);
    ensureTelegramStoryViewerExtras();
    renderActiveStorySlide();
    storyViewerOverlayEl.classList.remove('hidden');
    if (wasHidden) pushOverlayHistory('story-viewer');
}

window.openMyProfileModal = function () {
    if (!currentUser || !myProfileViewModalEl) return;
    const wasHidden = myProfileViewModalEl.classList.contains('hidden');
    renderMyProfileModal();
    openAnimatedModal(myProfileViewModalEl);
    if (wasHidden) pushOverlayHistory('my-profile');
};

window.closeMyProfileModal = function (instant = false) {
    if (!myProfileViewModalEl) return;
    const wasOpen = !myProfileViewModalEl.classList.contains('hidden') && !myProfileViewModalEl.classList.contains('is-closing');
    closeAnimatedModal(myProfileViewModalEl, instant);
    if (wasOpen) popOverlayHistoryIfManual(instant);
};

window.openEditProfileFromMyProfile = function () {
    closeMyProfileModal(true);
    openProfileModal();
};

window.openStoryCreateFromMyProfile = function () {
    closeMyProfileModal(true);
    openStoryCreateModal();
};

window.handleMyProfileAvatarTap = function () {
    if (!currentUser) return;
    const active = getActiveStoriesForUid(currentUser.uid);
    if (active.length > 0) {
        openMyProfileStoryArchive(active[0].id);
    } else if (isValidImageDataUrl(currentUser.avatar)) {
        openImageLightbox(currentUser.avatar);
    }
};



// ==================== سیستم آپدیت درون‌برنامه‌ای یکپارچه و بدون گیر کردن (OTA v110) ====================
const MIRORI_CLIENT_VERSION = 110;
const MIRORI_VER_STORAGE_KEY = 'miroriInstalledVersion';
let pendingUpdateWorker = null;
let swUpdateRegistration = null;
let swRefreshingAfterUpdate = false;
let userTriggeredUpdate = false;
let updatePromptShownForWorker = null;
let updatePromptDebounceTimer = null;

// پاک کردن پارامتر موقت کش‌باسِتر از آدرس صفحه بعد از آپدیت
(function cleanMiroriUpdateQueryParam() {
    try {
        const u = new URL(window.location.href);
        if (u.searchParams.has('_u')) {
            u.searchParams.delete('_u');
            const cleanUrl = u.pathname + (u.searchParams.toString() ? `?${u.searchParams.toString()}` : '') + u.hash;
            history.replaceState(history.state, '', cleanUrl);
        }
        localStorage.setItem(MIRORI_VER_STORAGE_KEY, String(MIRORI_CLIENT_VERSION));
    } catch (_) {}
})();

function getMiroriLastInstalledVersion() {
    try {
        const v = Number(localStorage.getItem(MIRORI_VER_STORAGE_KEY));
        if (Number.isFinite(v) && v > 0) return v;
    } catch (_) {}
    return MIRORI_CLIENT_VERSION;
}

function queryWorkerUpdateInfo(worker) {
    return new Promise((resolve) => {
        if (!worker || typeof worker.postMessage !== 'function' || typeof MessageChannel === 'undefined') {
            resolve(null);
            return;
        }
        let settled = false;
        const done = (val) => {
            if (settled) return;
            settled = true;
            resolve(val);
        };
        const timer = setTimeout(() => done(null), 650);
        try {
            const ch = new MessageChannel();
            ch.port1.onmessage = (e) => {
                clearTimeout(timer);
                done(e.data && typeof e.data === 'object' ? e.data : null);
            };
            worker.postMessage({ type: 'GET_UPDATE_INFO' }, [ch.port2]);
        } catch (_) {
            clearTimeout(timer);
            done(null);
        }
    });
}

function performMiroriHardReload() {
    if (swRefreshingAfterUpdate) return;
    swRefreshingAfterUpdate = true;
    try {
        const u = new URL(window.location.href);
        u.searchParams.set('_u', String(Date.now()));
        window.location.replace(u.toString());
    } catch (_) {
        try {
            window.location.reload();
        } catch (_) {}
    }
}

async function showMiroriUpdatePrompt(worker) {
    if (!worker || worker.state === 'redundant') return;
    pendingUpdateWorker = worker;
    if (updatePromptShownForWorker === worker) return;

    const modal = document.getElementById('app-update-modal');
    if (!modal) return;

    const nowBtn = document.getElementById('app-update-now-btn');
    const laterBtn = document.getElementById('app-update-later-btn');
    const subEl = document.getElementById('app-update-subtitle');
    const notesListEl = document.getElementById('app-update-notes-list');

    if (nowBtn) {
        nowBtn.disabled = false;
        nowBtn.textContent = t('updateNowBtn');
    }
    if (laterBtn) {
        laterBtn.disabled = false;
    }

    const info = await queryWorkerUpdateInfo(worker);
    // اگر در همین فاصله نسخه جدیدتری جایگزین شده، صبر کن همان جدیدتر نمایش داده شود
    if (pendingUpdateWorker !== worker) return;

    if (notesListEl) {
        notesListEl.textContent = '';
        const baseVer = Math.min(MIRORI_CLIENT_VERSION, getMiroriLastInstalledVersion());
        const releases = Array.isArray(info?.releases)
            ? info.releases.filter((r) => r && Number(r.v) > baseVer)
            : [];

        if (releases.length > 0) {
            releases.forEach((rel) => {
                const li = document.createElement('li');
                li.textContent = isEnglish() ? (rel.en || rel.fa || '') : (rel.fa || rel.en || '');
                if (li.textContent) notesListEl.appendChild(li);
            });
            notesListEl.classList.toggle('hidden', notesListEl.childElementCount === 0);
            if (subEl && releases.length > 1) {
                subEl.textContent = isEnglish()
                    ? `${releases.length} new updates are ready to install together:`
                    : `${formatNum(releases.length)} آپدیت جدید آماده است و همه یکجا اعمال می‌شوند:`;
            } else if (subEl) {
                subEl.textContent = t('updateAvailableSub');
            }
        } else {
            notesListEl.classList.add('hidden');
            if (subEl) subEl.textContent = t('updateAvailableSub');
        }
    }

    updatePromptShownForWorker = worker;
    if (modal.classList.contains('hidden')) {
        openAnimatedModal(modal);
    }
}

function scheduleMiroriUpdatePrompt(worker, delayMs = 350) {
    if (!worker || worker.state === 'redundant') return;
    pendingUpdateWorker = worker;
    if (updatePromptDebounceTimer) {
        clearTimeout(updatePromptDebounceTimer);
        updatePromptDebounceTimer = null;
    }
    updatePromptDebounceTimer = setTimeout(() => {
        updatePromptDebounceTimer = null;
        const reg = swUpdateRegistration;
        // اگر همین الان نسخه جدیدتری در حال دانلود است، تا پایان نصب آن صبر کن تا همه آپدیت‌ها یکجا در یک پیام نمایش داده شوند
        if (reg && reg.installing && reg.installing !== pendingUpdateWorker) {
            return;
        }
        const latestWaiting = (reg && reg.waiting) || pendingUpdateWorker;
        if (latestWaiting && navigator.serviceWorker.controller) {
            showMiroriUpdatePrompt(latestWaiting);
        }
    }, delayMs);
}

window.dismissMiroriAppUpdate = function () {
    const modal = document.getElementById('app-update-modal');
    if (modal) closeAnimatedModal(modal, false);
};

window.applyMiroriAppUpdate = function () {
    const nowBtn = document.getElementById('app-update-now-btn');
    const laterBtn = document.getElementById('app-update-later-btn');
    if (nowBtn) {
        nowBtn.disabled = true;
        nowBtn.textContent = t('updatingNotice');
    }
    if (laterBtn) {
        laterBtn.disabled = true;
    }

    userTriggeredUpdate = true;
    swRefreshingAfterUpdate = false;

    const worker = (swUpdateRegistration && swUpdateRegistration.waiting) || pendingUpdateWorker;

    // تضمین ۱۰۰٪ ریلود خودکار حتی اگر رویداد controllerchange در مرورگر/WebView شلیک نشود
    setTimeout(() => {
        performMiroriHardReload();
    }, 1800);

    if (!worker || worker.state === 'activated' || worker.state === 'redundant') {
        performMiroriHardReload();
        return;
    }

    if (worker.state === 'installing') {
        worker.addEventListener('statechange', () => {
            if (worker.state === 'installed') {
                try { worker.postMessage({ type: 'SKIP_WAITING' }); } catch (_) { performMiroriHardReload(); }
            } else if (worker.state === 'activated' || worker.state === 'redundant') {
                performMiroriHardReload();
            }
        });
        return;
    }

    try {
        worker.postMessage({ type: 'SKIP_WAITING' });
    } catch (_) {
        performMiroriHardReload();
    }
};

function initMiroriInAppUpdater() {
    if (!('serviceWorker' in navigator)) return;
    if (!(location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) return;

    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!userTriggeredUpdate) return;
        performMiroriHardReload();
    });

    const watchInstallingWorker = (newWorker) => {
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                scheduleMiroriUpdatePrompt(newWorker, 220);
            }
        });
    };

    const registerAndWatch = async () => {
        try {
            const reg = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
            swUpdateRegistration = reg;

            reg.addEventListener('updatefound', () => {
                watchInstallingWorker(reg.installing);
            });

            if (reg.installing) {
                watchInstallingWorker(reg.installing);
            }

            // ابتدا آخرین نسخه روی سرور را چک کن تا اگر چند آپدیت پشت سر هم آمده، فقط یک بار و همه یکجا نمایش داده شوند
            try {
                await reg.update();
            } catch (_) {}

            if (!reg.installing && reg.waiting && navigator.serviceWorker.controller) {
                scheduleMiroriUpdatePrompt(reg.waiting, 250);
            }

            // بررسی خودکار نسخه جدید هنگام برگشت به برنامه یا هر ۱۵ دقیقه یک‌بار
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'visible') {
                    reg.update().catch(() => {});
                }
            });
            setInterval(() => {
                if (document.visibilityState === 'visible') {
                    reg.update().catch(() => {});
                }
            }, 15 * 60 * 1000);
        } catch (err) {
            console.warn('ثبت Service Worker ناموفق بود:', err);
        }
    };

    if (document.readyState === 'complete') {
        registerAndWatch();
    } else {
        window.addEventListener('load', registerAndWatch, { once: true });
    }
}

initMiroriInAppUpdater();

// mirori-v110
