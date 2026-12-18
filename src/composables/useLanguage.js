import { ref, watch } from 'vue'

const currentLanguage = ref('zh')

// 語言文本映射
const translations = {
  zh: {
    // 導航
    home: '首頁',
    about: '關於我',
    experience: '經歷',
    leisure: '休閒',
    portfolio: '作品集',
    contact: '聯絡',

    // 通用
    demo: '線上展示',
    github: 'GitHub',
    downloadApp: '下載 App',
    thisWebsite: '本網站',

    // 主題
    lightMode: '淺色模式',
    darkMode: '深色模式',
    language: '語言',
    chinese: '中文',
    english: 'English',

    // 作品集頁面
    portfolioTitle: '技術作品集',
    portfolioSubtitle: '我的技術專案與開發經驗展示',
    layoutColumns: '每行顯示',
    webDev: '網站開發',
    enterprise: '企業專案',
    creative: '創意專案',
    freelance: '外包專案',
    tool: '實用工具',
    health: '健康應用',
    family: '親子共學',
    fun: '趣味互動',
    learning: '學習研究',
    insight: '人生洞察',
    tech: '技術專案',
    searchPlaceholder: '搜尋作品名稱或 repo...',
    filterAll: '全部',
    searchNoResult: '找不到符合的作品',
    searchNoResultHint: '試試其他關鍵字或切換類別',
    clearSearch: '清除',
    resultCountUnit: '個作品',
    showArchived: '顯示封存作品',
    archivedBadge: '封存',
    newSiteAfter: '新站 After',
    oldSiteBefore: '舊站 Before',
    updatedAt: '{time}更新',

    // 語音介紹
    voiceIntro: '自我介紹',
    voiceIntroTitle: '語音自我介紹',
    voiceIntroTooltip: '點擊收聽一分鐘自我介紹',
    voiceNotSupported: '您的瀏覽器不支援語音功能',
    currentlyPlaying: '正在播放：',
    websiteGuide: '🧭 網站導覽：',
    speakerName: '紀伯喬 Joe Chi-Boo',

    // 語音介紹內容
    introText:
      '我是紀伯喬，一位擁有十五年dot NET開發經驗的軟體工程師。目前任職於大安聯合醫事檢驗所，擔任資訊室主任，並取得臺北教育大學資訊科學系在職專班碩士學位。我曾在上海工作多年，累積超過兩萬小時的專業開發實戰經驗，擅長網頁技術整合與應用。這個網站整理了我的專業背景與創作內容，如果有任何問題，歡迎隨時聯繫我！',

    // 導覽說明
    jumpToExperience: '跳轉工作經歷',
    currentPosition: '目前職務介紹',
    continuingEducation: '資訊科學碩士',
    shanghaExperience: '上海TutorABC經歷',
    jumpToContact: '跳轉聯絡頁面',
    scrollToTop: '滑動到頂部',

    // 首頁內容
    name: 'Joe, Chi-Boo',
    jobTitle: '軟體工程師 & 資訊科學碩士 & 執行者',
    dailyEquation: '工程腦 × 商業魂 × 生活流',
    lifeQuote: '「人生像寫程式 — 複雜的事，讓自己簡單做；重要的事，寫進 daily commit。」',
    downloadResume: '下載履歷',
    contactMe: '聯絡我',
    professionalSkills: '專業技能',
    professionalSkillsDesc: '具備全端開發能力，專精於現代Web技術',
    teamwork: '團隊合作',
    teamworkDesc: '重視溝通與協作，擅長跨部門協調',
    continuousLearning: '持續學習',
    continuousLearningDesc: '保持對新技術的好奇心，不斷提升自我',

    // Toast 通知
    resumeInDevelopment: '履歷下載功能開發中',
    thankYouForAttention: '感謝您的關注，敬請期待！',

    // 關於頁面
    aboutPageTitle: '關於我',
    aboutPageSubtitle: '軟體工程師的成長歷程與人生哲學',

    // 個人資訊
    profileName: 'Joe, Chi-Boo',
    profileRole: '資訊室主任',
    profileLocation: '位置:',
    profileLocationValue: '台灣、台北',
    profileSpecialty: '專長:',
    profileSpecialtyValue: '全端開發',
    profileLanguage: '語言:',
    profileLanguageValue: '中文、英文',
    profileAlt: 'Joe Chi-Boo 個人照片',

    // 工程哲學
    myPhilosophy: '我的工程哲學',
    engineeringCore: '工程師的核心：解決問題',

    // 三步驟解決問題
    stepFace: '面對',
    stepFaceDesc:
      '人們大多不喜好直視問題、避重就輕，因而造就決策失準。勇於面對問題是解決的第一步。',
    stepDiscover: '發現/了解',
    stepDiscoverDesc:
      '減少「未知的未知」就可以讓能力越來越精煉。深入理解問題本質比急於解決更重要。',
    stepPDCA: 'PDCA',
    stepPDCADesc: '制度化的概念可以確立目標、減少浪費。持續改進是工程師的核心素養。',

    // 學習的藝術
    learningArt: '學習的藝術',
    learningEssence: '學生的本質是「<strong>熱忱、快速、持續學習</strong>」',
    learningQuote:
      '發現自己有著「三分鐘熱度」的特性，最近想到一個方法可以保持熱度——就是在三分鐘內完成任務！',
    scrumNote:
      '我很喜歡<strong>Scrum 的精神</strong>，設立階段性目標，努力衝刺。把大西瓜去皮切片，更利於獲得成就感。',

    // 團隊協作
    socialBeing: '人是群居的生物',
    smallScrewImportant: '每個小螺絲都至關重要',
    internalExternalCollab: '內外協作',
    internalExternalCollabDesc:
      '團隊合作不僅僅是內部，也必須和客戶合作。在缺乏溝通的狀況下，很難體會對方的感受。',
    bidirectionalComm: '雙向溝通',
    bidirectionalCommDesc: '溝通是雙向的，單面的你說我做容易產生許多問題。',
    trustBuilding: '信任建立',
    trustBuildingDesc: '初期的信任感建立相當重要，這是一切合作的基礎。',

    // 技術與人文
    techAndHumanities: '技術與人文',
    techHumanitiesDesc: '我相信軟體開發不僅僅是寫程式碼，更是理解問題本質、設計解決方案的過程。',
    beliefTechChallenge: '每個技術挑戰都是一次學習機會',
    beliefTeamCollab: '每次團隊協作都是提升溝通能力的練習',
    beliefTechServesPeople: '技術服務於人，而非人服務於技術',

    // 技能專長
    skillsTitle: '技能專長',
    frontendDev: '前端開發',
    backendDev: '後端開發',
    mobileDev: '移動端開發',
    projectManagement: '專案管理',
    systemAdmin: '系統管理',
    dataToolsTitle: '數據處理 & 工具',

    // 技能標籤
    responsiveDesign: '響應式設計',
    agileDev: '敏捷開發',
    teamCollaboration: '團隊協作',
    securityManagement: '資安管理',
    medicalInfoSystem: '醫療資訊系統',
    systemArchitecture: '系統架構',

    // 工作價值觀
    workValuesTitle: '工作價值觀',
    problemSolving: '解決問題',
    problemSolvingDesc: '專注於理解問題本質，提供有效且可維護的解決方案',
    teamworkValue: '團隊合作',
    teamworkValueDesc: '重視溝通與協作，相信團隊的力量能創造更大的價值',
    continuousLearningValue: '持續學習',
    continuousLearningValueDesc: '保持對新技術的好奇心，持續提升專業技能和知識深度',
    innovativeThinking: '創新思維',
    innovativeThinkingDesc: '勇於嘗試新方法，在既有框架中尋找創新的可能性',
    qualityFirst: '品質至上',
    qualityFirstDesc: '坚持繭寫高品質程式碼，重視測試覆蓋和程式碼審查',
    growthMindset: '成長心態',
    growthMindsetDesc: '擁抱挑戰和變化，將困難視為成長的機會而非障礙',

    // 技能亮點
    skillHighlightsTitle: '技能亮點',
    dotnetExpert: '.NET 生態<br>系統專家',
    dotnetExpertYears: '15年經驗',
    dotnetExpertDesc: '從 .NET Framework 到 .NET Core，擁有完整的微軟技術栈開發經驗',
    crossPlatformDev: '跨平台<br>開發經驗',
    crossPlatformDevYears: 'Web · App · 系統整合',
    crossPlatformDevDesc: '具備全端開發能力，擅長不同平台間的技術整合與架構設計',
    teamLeadership: '團隊領導能力',
    teamLeadershipYears: '帶領 10 人團隊',
    teamLeadershipDesc: '擁有實際管理經驗，擅長團隊協作、技術指導和專案管理',
    internationalExp: '跨國工作經驗',
    internationalExpYears: '台灣 · 上海 · 多地協作',
    internationalExpDesc: '具備跨文化溝通能力，熟悉不同地區的工作文化與商業習慣',

    // 經歷頁面
    experiencePageTitle: '工作經歷',
    experiencePageSubtitle: '專業背景與技術成長歷程',
    educationTitle: '教育背景',
    certificationsTitle: '專業訓練與認證',

    // 工作經驗
    workExp1Position: '資訊室主任',
    workExp1Company: '大安聯合醫事檢驗所',
    workExp1Period: '2019年7月 - 現在',
    workExp1Description: '負責醫檢所整體資訊系統規劃、管理與維護，確保醫療資訊系統穩定運行。',
    workExp1Resp1: '規劃和管理醫檢所資訊系統架構',
    workExp1Resp2: '監督系統維護和資安管理',
    workExp1Resp3: '協調跨部門資訊需求與專案執行',
    workExp1Resp4: '評估和導入新技術解決方案',
    workExp1Resp5: '管理資訊團隊並制定技術標準',

    workExp2Position: '研發工程師',
    workExp2Company: 'TutorABC (上海/台灣)',
    workExp2Period: '2016年6月 - 2019年7月',
    workExp2Description: '負責電銷/客服CTI平台的研發工作，專注於提升系統效能。',
    workExp2Resp1: '開發和維護CTI電話平台功能',
    workExp2Resp2: '優化即時監控戰情中心系統效能',
    workExp2Resp3: '與產品團隊協作改善使用者體驗',
    workExp2Resp4: '進行系統測試和品質保證',

    workExp3Position: 'IT工程師',
    workExp3Company: '五甫科技 (上海)',
    workExp3Period: '2015年8月 - 2016年6月',
    workExp3Description: '負責企業資訊系統開發與維護，支援業務流程自動化需求。',
    workExp3Resp1: '開發企業內部管理系統',
    workExp3Resp2: '維護和優化現有業務系統',
    workExp3Resp3: '協助IT基礎設施建置',
    workExp3Resp4: '提供技術支援和系統培訓',
    workExp3Resp5: '參與業務流程分析和改善',

    workExp4Position: '程式設計師',
    workExp4Company: 'TOEIC - 忠欣/掌方科技',
    workExp4Period: '2012年3月 - 2015年8月',
    workExp4Description: '參與電商平台與相關行政流程開發，累積軟體開發基礎經驗。',
    workExp4Resp1: '開發維護測驗報名網站含商店街功能',
    workExp4Resp2: '開發國際志工系統和報名平台',
    workExp4Resp3: '實作資料處理和報表功能',
    workExp4Resp4: '進行系統測試和除錯',
    workExp4Resp5: '協助系統部署和維護',
    workExp4Resp6: '開發獎學金申請系統',

    // 教育背景
    edu1Degree: '資訊科學碩士(在職專班)',
    edu1DegreeWithBreak: '資訊科學碩士<br>(在職專班)',
    edu1School: '國立臺北教育大學',
    edu1Period: '2024年 - 2026年',
    edu1Description:
      '主修軟體工程、人工智慧等核心課程，論文題目：《血液檢查之三高疾病風險預測：一個經驗性比較研究》',

    edu2Degree: '資訊工程學士',
    edu2School: '國立臺北科技大學',
    edu2Period: '2005年 - 2009年',
    edu2Description: '主修軟體工程、資料結構、演算法等核心課程。',

    edu3Degree: '電子科',
    edu3School: '臺北市立木柵高工',
    edu3Period: '2002年 - 2005年',
    edu3Description: '理組背景，數學和物理基礎紮實，開始對程式設計產生興趣。',

    // 專業認證
    cert1Name: 'ISO/IEC 27001 Lead Auditor',
    cert1FullName: 'Information Security Management Systems Lead Auditor Training Course',
    cert1Issuer: 'BSI 英國標準協會',
    cert1Category: '資訊安全',
    cert1Description: '資訊安全管理系統主導稽核員訓練課程，具備 ISO 27001 標準的深入了解與稽核能力',

    cert2Name: 'ISO 14971:2019',
    cert2FullName: '醫療器材風險管理訓練課程',
    cert2Issuer: '專業訓練機構',
    cert2Category: '醫療器材',
    cert2Description: '醫療器材風險管理國際標準訓練，專精於醫療器材全生命週期風險識別與管理',

    cert3Name: 'ISO 13485:2016',
    cert3FullName:
      'Medical Devices Quality Management System Internal Auditor Training Course (ISO 13485:2016)',
    cert3Issuer: 'BSI 英國標準協會',
    cert3Category: '品質管理',
    cert3Description: '醫療器材品質管理系統內部稽核員訓練，熟悉 ISO 13485 標準要求與稽核技巧',

    // 認證日期
    cert1Date: '2023年',
    cert2Date: '2022年',
    cert3Date: '2021年',

    // 技術標籤
    techDotNetMVC: '.NET Core',
    techSQLServer: 'Vue',
    techMedicalInfoSys: '醫療資訊系統',
    techSecurityMgmt: '資安管理',
    techWindowsServer: 'Claude Code',
    techJQuery: 'jQuery',
    techEntityFramework: 'Entity Framework',
    techMSSQL: 'MS SQL',
    techRedis: 'Redis',
    techCSharp: 'C#',
    techJavaScript: 'JavaScript',
    techIIS: 'IIS',

    // 休閒頁面
    leisurePageTitle: '休閒生活',
    leisurePageSubtitle: '平衡工作與生活的藝術',

    // 興趣愛好
    drawing: '繪畫',
    drawingDesc: '透過畫筆記錄生活，用色彩表達情感',
    drawingReason:
      '繪畫讓我能夠靜下心來觀察世界的美好，每一筆都是對生活的記錄和情感的釋放。在繪畫的過程中，時間似乎靜止，只有我和畫布之間的對話。',

    creation: '創作',
    creationDesc: '發揮想像力，創造有意思的想法',
    creationReason:
      '創作是一種純粹的快樂，在發想與實作之間找到平衡。每當完成一件作品時，那種「原來我也可以」的成就感是無法取代的。',
    nfcCardProject: 'NFC 電子名片',
    nfcCardProjectDesc: '自己設計版面、做成實體卡片，卡片裡藏了 NFC 標籤，背面也印了 QR Code。手機一碰就會跳出聯絡人資料，可以直接存進通訊錄。',
    nfcDesign: '設計稿',
    nfcDesignDesc: '名片正反面的設計稿',
    nfcCard: '成品',
    nfcCardDesc: '做好的實體名片',
    nfcTap: '感應',
    nfcTapDesc: '把名片貼近手機背面的 NFC 感應區',
    nfcContact: '跳出聯絡人',
    nfcContactDesc: '手機讀到卡片後顯示的聯絡人畫面（電話與信箱已遮蔽）',
    arduinoProject: 'Arduino 入門',
    arduinoProjectDesc: '跟著《自造者世界 Arduino》一步步做，在麵包板上接線、寫程式點亮 LED，邊做邊畫電路草稿。',
    arduinoHello: 'Hello World',
    arduinoHelloDesc: '第一個程式：讓板子上的燈亮起來',
    arduinoButton: '按鈕與 LED',
    arduinoButtonDesc: '在麵包板上接按鈕和 LED，旁邊是手繪的電路草稿',
    socialCircleProject: '社交圈',
    socialCircleProjectDesc: '早期做的社交圈網頁小專案。',
    socialCircle: '社交圈',
    socialCircleDesc: '社交圈的圖示',

    sports: '運動',
    sportsDesc: '保持健康體魄，挑戰自我極限',
    sportsReason:
      '運動讓我感受到身心的平衡與活力。每次流汗都是對自己的挑戰，每次超越都是對極限的探索。在運動中找到的不只是健康，更是內心的平靜與自信。',

    music: '音樂',
    musicDesc: '用旋律豐富生活，用節奏調節心情',
    musicReason:
      '音樂是心靈的語言，能夠觸及文字無法表達的情感深處。彈奏時的專注與投入，讓我在旋律中找到寧靜，在和聲中感受生命的美好。音樂不僅豐富了我的生活，更是情感的出口。',

    // 互動提示
    clickToView: '點擊查看作品',
    whyLike: '為什麼喜歡：',
    sportsAchievements: '挑戰成就',
    sportsHighlights: '籃球精華',
    highlightsComingSoonTitle: '精華剪輯中',
    highlightsComingSoonDesc: '每週五打球時用 Scoreboard 記分並錄影，剪好的精華影片會放在這裡。',
    nowPlaying: '正在播放',
    trackList: '曲目',
    musicPhotos: '演出側拍',
    recordingLabel: '錄音',
    videoLabel: '影片',
    highlightMidRange: '中距離',
    highlightLayup: '上籃',
    highlightHalfCourt: '半場個人精華',

    // 作品展示
    galleryTitle: '創作展示',
    galleryIntro: '以下是一些個人創作和興趣活動的記錄',

    // 分類標題
    drawingWorks: '繪畫作品',
    drawingWorksDesc: '記錄繪畫練習與創作的成長歷程',
    musicWorks: '音樂作品',
    musicWorksDesc: '音樂演奏與表演的珍貴記錄',

    // 作品描述
    frogSketch: '青蛙素描',
    frogSketchDesc: '寫實風格的青蛙素描，展現對細節的觀察力',

    practiceDrawing6: 'Practice Drawing #6',
    practiceDrawing6Desc: '繪畫練習作品，持續探索不同的繪畫技法',

    practiceDrawing5: 'Practice Drawing #5',
    practiceDrawing5Desc: '展現對線條和陰影處理的進步',

    motherPortrait: '母親肖像',
    motherPortraitDesc: '溫馨的母親肖像畫，表達對家人的愛',

    practiceDrawing10: 'Practice Drawing #10',
    practiceDrawing10Desc: '技法更加成熟的練習作品，展現繪畫水平的提升',

    practiceDrawing3: 'Practice Drawing #3',
    practiceDrawing3Desc: '早期練習作品，展現對藝術的熱愛與投入',

    chickenFamily: '母雞帶小雞',
    chickenFamilyDesc: '可愛的動物主題創作，充滿生活情趣',

    pigSketch: '小豬素描',
    pigSketchDesc: '活潑可愛的豬豬繪畫，展現對動物形態的掌握',

    // 音樂作品
    companyPerformance: '公司尾牙表演',
    companyPerformanceDesc: '在公司年終聚會上的鋼琴演奏，與同事分享音樂的美好',

    hotelPiano: '飯店有架鋼琴',
    hotelPianoDesc: '詢問了之後可以彈，即興演奏的美好時光',

    violinPractice: '小提琴練習',
    violinPracticeDesc: '探索不同樂器的表達方式，挑戰新的音樂領域',

    duetPiece1: '4手聯彈-曲目1-好棒',
    duetPiece1Desc: '與大兒子的鋼琴四手聯彈，美好的親子音樂時光',

    duetPiece2: '4手聯彈-曲目2-噢！蘇珊娜',
    duetPiece2Desc: '繼續與大兒子的音樂練習，培養默契與技巧',

    duetPiece3: '4手聯彈-曲目3-321嘿嘿',
    duetPiece3Desc: '聽起來很困難，彈起來很容易的趣味曲目',

    rockRadish: '4手聯彈-曲目4-搖滾的蘿莉塔',
    rockRadishDesc: '活潑有趣的一首歌',

    chopinNocturne: '蕭邦 - 夜曲 op.9 No.2',
    chopinNocturneDesc: '蕭邦最經典的夜曲之一，優美的旋律如夜晚的低語，展現鋼琴獨奏的細膩與浪漫',

    hisaishiSummer: '久石讓 - Summer（菊次郎的夏天）',
    hisaishiSummerDesc: '電影《菊次郎的夏天》主題曲，輕快跳躍的旋律帶點混合拍的恢意，是久石讓最廣為人知的鋼琴小品',

    // 空狀態
    emptyCategory: '🚧 此類別的作品即將更新，敬請期待！',
    comingSoon: '待續...',
    toBeUpdated: '即將更新',

    // 燈箱/圖片檢視
    viewImage: '點擊查看',
    switchImages: '← → 切換圖片 | ESC 關閉',
    youtubePlay: 'YouTube 播放',

    // 工作與生活平衡
    workLifeBalance: '工作與生活的平衡',
    workLifeBalanceIntro:
      '我相信優秀的軟體工程師不只是技術專家，更是一個全面發展的人。透過多元化的興趣愛好，我能夠：',

    balanceBenefit1: '培養創意思維，在程式設計中找到新的靈感',
    balanceBenefit2: '透過藝術創作訓練細緻觀察力和美感',
    balanceBenefit3: '運動讓我保持健康的身體和清晰的思維',
    balanceBenefit4: '音樂提升我的專注力和對節奏的敏感度',
    balanceBenefit5: '多元化的經驗讓我更能理解不同使用者的需求',

    balanceQuote1: '創意來自於不同領域的碰撞，技術與藝術的結合往往能產生最驚艷的作品。',
    balanceQuote2: '健康的身心是持續創造的基礎，工作效率與生活品質同等重要。',

    // 未來目標
    futureGoals: '未來目標',
    sportsChallenge: '運動挑戰',
    musicProduction: '音樂製作',

    divingLicense: '考潛水執照',
    keeluneSwim: '✅ 基隆外木山長泳',
    marathonRun: '✅ 寶礦力路跑 4k',
    musicPerformance: '與大兒子一同四手聯彈，上台表演',

    // 作品集專案內容
    project53Title: '羽球教練 Badminton Coach',
    project53Description:
      '🏸 給國小小朋友的羽球入門教程，用動畫把抽象的規則和動作變得看得懂。第一課教發球，分七步：認識場地、單打雙打的差別、看分數決定站哪一邊、拍球暖身、反手發球的分解動作與慢動作、推薦的弧度和落點，最後是調整力量與角度的發球遊戲。球的飛行以重力加空氣阻力計算，動畫、推薦落點與遊戲評分共用同一套模型，太小力會掛網、太大力會出界，評語會說明差在哪裡。課程順序參考 BWF Shuttle Time 學校教案與新北市國小羽球教材，雙打發球順序以 BWF 手冊的範例做自動測試。以 Vue 3 + Vite 開發，人物與場地都是程式畫的 SVG，不需帳號也沒有後端。後續七課已公布在課程表，準備中。',

    project52Title: '象棋教練 Xiangqi Coach',
    project52Description:
      '♟️ 跟電腦下象棋，下完它會告訴你習慣怎麼下、最常在哪裡虧、先改哪一件事最有感。三種難度對弈，你走的每一步都會跟引擎認為最好的一步比較，算出虧了幾分，並歸類成送子、漏吃、漏殺、漏看對方殺著或緩著；走出明顯失誤時會先攔下來問要不要收回。累積三盤後，依「平均每盤虧多少分」排出建議，附上根據與練法；每盤都能覆盤，直接跳到下一個失誤。引擎沒有用機器學習，以 JavaScript 從零寫成：子力與位置評分，加上 alpha-beta 搜尋、寧靜搜尋與置換表，跑在 Web Worker 裡不卡畫面；走法規則用 perft 比對公認數字驗證。以 Vue 3 + Vite 開發，不需帳號也沒有後端，紀錄只存在瀏覽器，可裝到手機主畫面離線下棋。',

    project51Title: 'Lumen Interiors 設計師作品集',
    project51Description:
      '🏠 給室內設計師用的作品集網站，名稱取自拉丁文的「光」。定位是設計師的個人履歷，不是媒合平台：讓屋主在見面前就能判斷合不合適。和一般作品集不同的地方是每個案例都公開坪數、屋齡、總預算、工期與施工紀錄，屋主評價由屋主透過專屬連結留下，設計師不能修改。目前是原型：首頁、依風格篩選的案例卡片（點封面開相簿燈箱、左右鍵切換）、服務流程與各階段付款節點、屋主評價、預約丈量表單。完工照為實拍，坪數與預算仍是範例數字。純靜態 HTML／CSS／JS，沒有 build 步驟，GitHub Pages 直接從 main 分支發佈；照片轉成 WebP 並另產縮圖，順便去掉 EXIF，避免 GPS 定位外流。',

    project50Title: '車上卡拉OK（Android Auto）',
    project50Description:
      '🚗 在 Android Auto 車機上唱卡拉 OK：播放畫面的標題即時顯示目前這句歌詞，副標題是下一句，封面印上歌名與歌手。Android Auto 不讓媒體 App 自己畫畫面，所以改走媒體播放器的路：每 200ms 依播放位置用二分搜尋找出目前這句，句子換了才用 replaceMediaItem 更新 metadata，音訊不會重新載入，再由 MediaSession 推給車機。播放畫面上有字幕開關、循環播放，以及 ±0.5 秒的字幕校正鈕（每首歌各自記住）；歌單依資料夾分頁，用 order.txt 排序，另有給小孩的歌單。手機端沒有任何畫面，全部從車機操作。加歌腳本會到 LRCLIB 找同步歌詞，挑長度最接近的那一份。以 Kotlin + media3 開發，LRC 解析、歌詞同步與排序都有單元測試，並用 DHU 模擬器與實機做端對端測試。只供個人側載使用；歌曲與歌詞有版權，不進版控。',

    project49Title: '小鳥啾啾 juju LINE 個人助理',
    project49Description:
      '🐦 透過 LINE 互動的個人 agent，引擎採用 Hermes Agent，本體跑在家裡的 Mac 上。定位是「守門員」而非「前鋒」：只接重複、低風險、需要有人盯著的事，一次只加一個任務，跑穩再加下一個。已上線每週 GitHub repo 巡檢與 Mac 低電量提醒，群組裡要被 @ 或開頭叫「小鳥」才會回應。沒有固定網域，靠 Cloudflare 臨時 tunnel 連進來，常駐程式會在網址變動時自動更新 LINE webhook，Mac 睡醒後約 37 秒就能重連。安全上，危險指令一律等本人核准，另有 43 條連核准都放不行的硬性禁止規則，公開 repo 的秘密也只存在本機。',

    project48Title: 'Scoreboard 籃球即時計分板',
    project48Description:
      '🏀 多裝置即時同步的籃球計分板：手機、平板、電視打開同一個網址就看到同一場比賽，任一台加減分，其他裝置立刻更新，可撤銷、可開新局。進階玩法是搭配 Android App：手機架在腳架上對準籃框，以 YOLO 模型辨識進球自動加分，並用球的軌跡、球與籃框的大小比例、籃網晃動三道檢查降低誤判；斷線時會先存起來，連線後補送且不重複計分。網頁端用 Vite + Supabase Realtime，App 端用 Flutter，模型以 TensorFlow Lite 部署；判定邏輯有單元測試，推送後由 GitHub Actions 自動部署、測試並編譯 APK。實拍驗證進行中。',

    project47Title: '海克斯選卡手冊 ARAM Mayhem',
    project47Description:
      '🃏 英雄聯盟「隨機單中：海克斯大亂鬥」的選卡參考手冊。三選一選增幅時常常猶豫？它收錄現行 3.0 版全部 211 個增幅，依實戰勝率排序，可按定位、稀有度、梯隊篩選；選定英雄後會把該英雄收益最高的 12 個增幅排到最前並顯示專屬勝率，也能直接比較三個候選增幅、給出建議順序。另整理由資料歸納的七條選卡心法、冷門高勝率與熱門低勝率清單、四個選卡階段的白銀／黃金／稜鏡出現機率，以及 4.0 版前瞻。單一 HTML 檔、資料內嵌、離線可用、零建置流程，並誠實標注資料限制（樣本數、未確認稀有度等），部署於 GitHub Pages。',

    project46Title: 'Overtime Tracker 加班時數追蹤',
    project46Description:
      '⏱ 個人加班時數追蹤工具，把法規與公司上限變成一眼看懂的數字。以每月 21 日至次月 20 日為一期，同時對照單期 54 小時與近三期合計 138 小時兩道上限，本期可加班時數取兩者較小值。支援「預計 vs 實際」雙欄：已填實際時數的日子用實際值，未填的用預計值推估；平日實際超過 4 小時紅字警示，單日工時上限 12 小時。填了實際時數的週次自動收合成加總列，點擊展開明細；實際時數只能填今天以前，避免未卜先知。免登入開啟即為唯讀模式，Ctrl+Shift 點標題切換編輯。前端為單一 HTML 頁面，資料存 Supabase（anon key 存取），部署於 GitHub Pages。',

    project45Title: '離心機配平 Centrifuge Balance',
    project45Description:
      '⚗️ 把試管擺進離心機，重量平衡了才能啟動：規則一句話，答案常出人意料的數學解謎遊戲。點孔位放入或取出試管，平衡就加速到 4,000 rpm，不平衡則震動停機，並用紅色箭頭指出偏重方向；十個關卡含固定試管與故障孔，另有 2–30 孔的自由模式與提示。背後的數學是向量和為零：n 孔能配平 k 支試管，當且僅當 k 與 n−k 都能寫成 n 的質因數之和，例如 12 孔時 5 支可以、1 支不行。先以單一 HTML 做出網頁版，再用 Flutter 重做成 Android App，APK 可在 GitHub Release 下載。',

    project44Title: 'AI 老婆 honey-mishears',
    project44Description:
      '🎤 一個永遠聽錯話的 2D 語音互動角色 App：你說「親一個」，她聽成「清一個」，捲起袖子開始打掃；你說「抱一個」，她聽成「報一個」，戴上墨鏡開始報明牌。笑點在於她錯得一本正經，而不在於她多聪明——所以整套回應邏輯刻意不接任何語言模型，語音轉文字之後就是純關鍵字比對，比對前去掉標點與空白，依設定檔順序先命中者優先。諧音梃全部外置在 mishear_rules.json，新增一個梃只要加一筆 JSON（關鍵詞、聽成什麼、動畫 trigger、特效、三句台詞池），不必動任何程式碼；台詞每次隨機挑一句，避免重複感。角色動畫走 Rive 狀態機，素材未到位前有一隻純 Flutter 繪製的佔位角色頂著，狀態機規格另寫成文件交給美術。Flutter 3.19 + speech_to_text，按住說話，麥克風權限交給 permission_handler；比對引擎與明牌產生器都有單元測試。明牌畫面內建「僅供娛樂、不具預測性」聲明，是 Play 上架內容分級要的那一段。',

    project43Title: 'Health Tracker 體重與晨跑追蹤',
    project43Description:
      '❤️ 每天量一次體重、記一次晨跑，畫成圖表，順便看兩者到底有沒有關係。體重日線搭配 7 日平均、每日跑量用長條圖，兩張圖上下對齊、共用時間軸，比雙 Y 軸好讀；圖可匯出 PNG，資料可匯出用 Excel 開也不亂碼的 CSV。相關性區計算兩組 Pearson 係數：近 7 日跑量對體重，以及近 7 日跑量對之後 7 天的體重變化，後者更接近因果方向。以 Vue 3 + Vite + Chart.js 開發，資料存在 Supabase 的獨立 schema，可與其他 App 共用同一個免費專案；沒設定雲端時自動改用瀏覽器本機儲存，可以先試用再接雲端。',

    project42Title: '道德經原文與解析 laozi-reader',
    project42Description:
      '📖 一份可查可讀的《道德經》文本工具，只做兩件事：原文與白話逐句並列、關鍵詞跨章跳轉。底本採公版王弼本，白話與註解全部自撰，古注（王弼、河上公）與帛書異文可引且標明出處，現行譯註本一字不引。資料層一章一筆 JSON，斷句是原文與白話的對位單位，句 id（如 1.3）同時是跨章互見、關鍵詞落點與網址錨點；關鍵詞掛在句上而非章上，點「道」能直接跳到該句而不是章首。附一支檢查器，除了 JSON Schema 還查 schema 表達不了的事——原文與斷句串接是否一致、互見與關鍵詞是否都指得到句、關鍵詞標的那一句原文裡是否真的有這個詞。純靜態零框架，Python 只做生成與檢查。81 章全數起草完成（355 句、436 註、30 個跨章關鍵詞），選章不照章次而是跟著互見走，讓關鍵詞與互見連成一張網；另附「只看原文與通讀」精簡閱讀模式。',

    project41Title: 'soundstage 錄音上片自動化 CLI',
    project41Description:
      '🎵 把鋼琴練習錄音變成 YouTube 影片的命令列工具。起因是每支影片都要重複「開剪輯軟體、貼封面、輸出、填表單、上傳」這串手工步驟，現在一行 publish 指令就做完：合成影片、讀取 metadata、登入授權、上傳並套用縮圖。畫面可選靜態封面，或整首波形圖加上隨音樂移動的播放頭；標題與說明用 yaml 管理，上傳前先在本機檢查長度，斷線會自動重試。以 Python 3.11 + Typer 開發，把 ffmpeg 指令的組裝寫成不實際執行的純函式，許多「程式沒報錯、影片卻做錯」的 bug 因此能用毫秒級的單元測試抓到。',

    project40Title: 'Boo Camp 萬聖節團露網站',
    project40Description:
      '🎃 為 2026 萬聖節團體露營打造的活動資訊站，名稱雙關萬聖節的「Boo!」。把散落在群組裡的活動資訊集中一頁看懂：開營倒數計時、行程時間軸、兩夜餐食、討糖活動、報名與繳費進度、營位分佈圖與營位表、互動式打包清單和常見問題。設計上把九成內容集中在單一 data.js 資料檔驅動，改內容不用動 HTML；並以隱私優先——設 robots 不被搜尋引擎索引、不放金融帳號（改由 LINE 群組處理）、營位圖不含年齡性別資訊。純靜態零建置流程，推上 main 分支約一分鐘內自動部署至 GitHub Pages。',

    project39Title: '汎達國際物流官網改版',
    project39Description:
      '🚢 為汎達國際物流（Founder Air & Sea Cargo，1968 年創立）打造的官網重建 Demo 雛型，是一次接外包的嘗試。以舊站完整盤點為基礎，重新整理資訊架構與視覺設計，涵蓋空運、海運、進口、物流、專案貨五大服務頁，以及台灣與中國辦公室網絡、歐美日核心航線、合作夥伴、最新消息與聯絡詢價表單。以 Vue 3 + Vite + Vue Router 開發，vue-i18n 支援繁中、英文、簡中三語，響應式設計適配手機與桌面。卡片提供新舊站連結，可直接對照重建前後的差異；原始碼為私有專案。',
    project39Client: '汎達國際物流',

    project38Title: 'Bard Comics 莎士比亞漫畫',
    project38Description:
      '🎨 將經典莎士比亞文學轉化為漫畫的創意專案，理念是「小說大家不愛看，但故事本身不該被埋沒」，首部作品改編《馬克白》。核心是一條自動化生圖管線：以 JSON 撰寫分鏡，透過 OpenAI gpt-image-1 生成畫格，再用 Pillow 排版對白、合成完整漫畫頁面。內建基於 prompt 雜湊的智能快取——修改對白時無需重新生圖，節省成本；並透過 prompt 中固定的角色特徵 token（如女巫甲的獨眼）維持角色一致性。採用 Python 開發。',

    project37Title: '夜市彈珠 Yeshi Pinball',
    project37Description:
      '🎯 一款台灣夜市風格的彈珠台網頁遊戲。玩家按住滑鼠或空白鍵蓄積能量，彈珠沿右側發射道上升、經頂部圓弧軌道進入釘子區——力量不足會滑回發射道，力道拿捏正是趣味所在。每局 10 顆球，落入底部不同格子得分。採用 Phaser 3 遊戲框架搭配 Matter 物理引擎處理碰撞與動力學，所有邏輯集中在單一 HTML 檔，可自由調整發射力道、彈性、釘子密度、球數與得分配置。無需編譯打包，直接開啟即玩，部署於 GitHub Pages。',

    project36Title: 'TempoKid 兒童節拍訓練',
    project36Description:
      '🥁 一款專為兒童設計的節拍穩定度訓練遊戲，幫助小朋友透過互動練習培養音樂節奏感。玩法簡單：先選擇節拍速度（建議從 80 BPM 開始），聽完 4 拍導入段落後跟著節拍點擊按鈕，系統即時回饋準確度——準確率達 80% 以上就可以挑戰更快的速度。名稱結合 Tempo（節拍）與 Kid（小孩），直指其為兒童節奏訓練工具的定位。採用純前端 HTML + JavaScript 開發，以 Web Audio API 產生節拍音並偵測點擊準確度，無框架、無 build 流程、單一 HTML 檔即可執行，適配手機與平板瀏覽器，部署於 GitHub Pages。',

    project35Title: 'Lab Report Generator 檢驗報告產生器',
    project35Description:
      '🧪 一款輕量級的醫療檢驗報告產生工具，專為公司檢驗部門設計的內部工具。可手動輸入受檢者資訊與檢驗數據，或直接從 Excel／LIS 系統複製貼上（支援 Tab／逗號分隔）匯入。系統依參考區間自動判讀異常值並以顏色標示（異常紅字加 H/L 前綴、正常藍字），支援複雜參考區間格式（如 150-400、Male: 4.20-6.20、<200、≥13 等），非數值結果自動跳過判讀，並可插入群組標題分類項目。透過瀏覽器列印功能匯出 A4 PDF 報告。強調純前端設計，資料完全在本機處理、不上傳外傳，兼顧隱私與便利。採用純 Vanilla JavaScript + HTML5 + CSS3 開發，零外部依賴，部署於 GitHub Pages。',

    project34Title: 'CoinCare 愛心投幣箱 3D',
    project34Description:
      '💛 一款融合遊戲與慈善的 3D 網頁互動體驗——「不管有沒有投準，每一枚硬幣都是愛心」。玩家對著左右 180° 擺動的護士角色投幣：投進杯子累積連擊，沒投準則落入下方愛心捐款箱（一樣算捐獻）。杯子滿 5 枚後護士會傾杯為病人灌水，病人坐起康復；每治癒一位病人，護士擺動速度就加快，形成難度遞進。擺動採正弦速度曲線（兩端慢、中間快），創造自然節奏與技巧深度。採用 Three.js 打造，所有 3D 場景（護士、病床、捐款箱、金幣）皆為純程式化 primitives、無外部模型，搭配 WebAudio API 音效，手機優先直式版面支援觸控／滑鼠／鍵盤三種輸入。純靜態、零依賴，部署於 GitHub Pages。',

    project33Title: '紅蓮劍姬 - 地城試煉',
    project33Description:
      '⚔️ 單一 HTML 檔的 2D 俯視角動作遊戲，操控劍士闖蕩地下城。核心是「打擊感」：命中凍幀、螢幕震動、擊退、暴擊數字與劍氣特效，Android 手機還有震動回饋。戰鬥包含自動索敵三連斬、帶無敵時間的衝刺，以及時停快斬的奧義「光之太刀」。成長採 roguelite 設計，死亡不失等級，精英與頭目會掉落劍與甲；每 5 層、每 10 層各有攻擊模式不同的頭目。支援觸控搖桿與鍵盤操作，畫面依裝置比例縮放。全部以 Canvas 程式繪製、零外部依賴，圖形皆為原創的同人創作，部署於 GitHub Pages。',

    project32Title: 'Pickup Board 家庭接送看板',
    project32Description:
      '🚸 給家庭用的小孩夏令營／課後活動接送看板，解決「誰送誰接」只存在爸媽腦袋裡的問題，讓爸媽、爺爺奶奶都能一眼看懂今天誰送誰接、幾點、在哪。「今天」頁兩個小孩各一張卡片，顯示活動時間、地點、接送人與備註；「本週」頁提供整週總覽；一鍵產生 LINE 純文字版（今天／明天／本週），複製貼到家庭群組；管理頁支援週幾重複＋起訖日期，不同梯次營隊各建一筆。採用 React 19 + Vite 開發，資料存 localStorage、存取層獨立抽出以便日後換共享後端，部署於 GitHub Pages。',

    project31Title: 'Lucky Draw 抽籤工具',
    project31Description:
      '🎲 一個簡單好看的抽籤網頁：設定 1–24 之間的起訖區間，按下抽籤即隨機抽出號碼，附滾動數字動畫。支援「不重複模式」——已抽過的號碼不再出現，全部抽完會提示並可一鍵重置，同時顯示本輪已抽出的歷史號碼。行動優先的 RWD 設計，按鈕大、單手可操作，並跟隨系統自動切換深淺色主題。純靜態單檔 index.html（inline CSS/JS），無框架、無 build step，開啟即用，部署於 GitHub Pages。',

    project30Title: 'ParkFee 社區機車車位管理',
    project30Description:
      '🅿️ 把社區機車車位管理變成「可重現、可稽核」年度作業的工具，源自樂菲莊園地下停車場管理辦法的真實需求。完整走過「登記 → 抽籤 → 分配車位 → 繳費 → 匯出 e-Tag 名單」流程：分階段配位保障每戶一位，超額時公開抽籤並排候補，抽籤使用固定亂數種子，結果可重現、可供委員監察。內建在瀏覽器執行的車牌辨識，登記時掃描帶入車號，巡邏時拍照比對名冊，照片不離開裝置。v1 只處理戶號與車號，不存個資。以 Vue 3 + Vite + Tailwind 開發，無後端，名冊以 CSV 匯入匯出，部署於 GitHub Pages。',

    project29Title: 'GreenKeeper 除草機模擬器',
    project29Description:
      '🌱 一個展示自動除草機路徑規劃的網頁模擬器，靈感來自掃地機器人的覆蓋率問題。在正方形院子中模擬除草機的移動軌跡，即時追蹤並視覺化覆蓋率——剪過的草顏色會變淺，讓演算法的效率一目了然。內建多種覆蓋演算法比較（隨機碰撞反彈、規律掃描等）、障礙物配置與分析工具，可直觀比較不同路徑策略的優劣。採用純 HTML5 + CSS3 + JavaScript 開發，零依賴、開啟網頁即可使用，透過 GitHub Actions 自動部署至 GitHub Pages。是一個輕量級的互動式教育專案，展示路徑規劃演算法的實際應用。',

    project28Title: 'Lessons After School 出社會該學習的事',
    project28Description:
      '💡 一個記錄職場觀察與人生體悟的內容專案。從日常生活的小場景出發，對照職場上反覆出現的問題，提煉出能帶走的原則。學校教知識，但人生的真相往往在出社會、進職場之後才慢慢看清——目前內容包含「求救的三個層次」、「先彙整再發問」、「講重點」等職場洞察。採用 VitePress 打造，以 Markdown 撰寫，部署於 GitHub Pages。專案以長期累積、緩慢生長為原則，不追求數量，只記錄真正想清楚的事。',

    project27Title: 'CubeLab 魔術方塊實驗室',
    project27Description:
      '🧊 與小朋友一起打造的魔術方塊互動實驗室，邊玩邊學的程式遊樂場。內建可旋轉的 3D 魔術方塊與速解計時器，讓使用者在瀏覽器中直接體驗轉動魔方的樂趣。採用純 HTML5 + CSS3 + JavaScript 開發，零依賴、零建置流程，打開網頁即可使用。透過 GitHub Actions 自動部署至 GitHub Pages，每次推送都能即時更新。專案以親子共學為出發點，從基礎介面到互動邏輯逐步擴充，是一個持續演化中的程式練習場，也是父子共同成長的紀錄。',

    project26Title: 'RoboEye CNN 年齡性別辨識',
    project26Description:
      '結合 CNN 卷積神經網路的機器人視覺研究與實作課程專案。透過瀏覽器即時擷取攝影機畫面，進行人臉偵測與年齡、性別預測。內建三種不同精度與效能的模型比較：Caffe（2015 年經典 8 分類器）、MobileNetV2 + DEX（輕量回歸模型，精確預測 0-100 歲）、InsightFace Buffalo_l（高精度大型模型）。所有推論皆在瀏覽器端完成，無需上傳資料至伺服器，兼顧隱私與便利性。提供即時 FPS 與偵測人臉數量等效能指標顯示。',

    project25Title: 'Perf-Toolkit 績效管理工具包',
    project25Description:
      '專為 5-15 人 IT 團隊打造的績效管理系統，涵蓋從資料蒐集到報告生成的完整工作流程。包含四大核心模組：考核評分框架（五維度加權評分）、里程碑追蹤（年度計畫與月度進度監控）、出缺勤分析（HR CSV 匯入統計分析）、報告產生器（主管版/公開版/個人版）。系統設計強調工具不做決策，僅提供數據供人為判斷。採用 JSON/CSV 儲存的輕量架構，零部署成本，支援模組漸進式導入，並預設資料匿名化保護隱私。採用規格驅動開發（SDD）方法論結合 AI 協作進行開發。',
    project25Company: '大安聯合',

    project24Title: 'iBeer 虛擬啤酒',
    project24Description:
      '🍺 傾斜手機來喝酒！一款趣味互動的虛擬啤酒 App，使用手機的陀螺儀和方向感測器，模擬真實喝啤酒的體驗。只需傾斜手機，就能看到啤酒隨著重力流動，泡沫逐漸減少，帶來逼真的互動效果。採用純 HTML5 技術打造，使用 Device Orientation API 讀取手機傾斜角度，搭配流暢的 CSS3 動畫效果。適合在聚會或休閒時刻使用，為朋友帶來歡樂氛圍。輕量級設計，無需安裝，打開網頁即可使用。',

    project23Title: '手指輪盤',
    project23Description:
      '一款互動式多點觸控遊戲，專為團體決策設計。多人同時將手指放在螢幕上，倒數計時後隨機選出一位「幸運兒」——非常適合決定誰請客、誰先開始等場景。支援多點觸控同時偵測，每根手指都有獨特的顏色視覺效果。可調整倒數時間（1-5秒），搭配旋轉掃描光束和粒子爆炸動畫效果。支援設備震動回饋，離開螢幕後自動重置。採用純 HTML/CSS/JavaScript 開發，運用 Canvas 2D 繪圖、Touch Events API 和 Vibration API，無需任何框架依賴。',

    project22Title: '全螢幕跑馬燈',
    project22Description:
      '一個簡潔有趣的全螢幕跑馬燈應用，讓文字在螢幕上滾動展示。適合用於活動現場、演講展示、店面公告等場景。支援自訂文字內容、滾動速度、顏色設定等功能，操作簡單直覺。採用純 HTML/CSS/JavaScript 實作，無需任何框架依賴，輕量快速。響應式設計確保在各種設備上都能完美呈現。',

    project21Title: 'Wish Pool 許願池',
    project21Description:
      '投幣許願平台 - 讓你的專案願望成真，也可以資助別人的夢想。一個社群導向的許願分享應用，使用者可以發布個人願望、為他人的願望送上支持、分享願望實現的喜悅。支援匿名許願，搭配星星飄散動畫效果營造溫馨氛圍。採用現代化技術棧：Vue 3 + TypeScript + Vite + Pinia + Tailwind CSS 4，提供流暢的使用體驗。透過社群力量將夢想化為現實，讓每個願望都有被實現的機會。',

    project20Title: 'HomeCalc 房貸計算助手',
    project20Description:
      '從頭期款儲蓄到房貸管理的完整購屋工具。提供精準的本息平均攤還計算，與銀行試算結果相符。支援多方案比較、視覺化圖表展示本金與利息趨勢、還款進度追蹤等功能。採用 Vue.js 3 Composition API 與 Chart.js 打造，提供跨裝置響應式介面。所有計算在本地完成，保護使用者隱私。分階段開發中，目前處於 MVP 階段，專注於架構設計、計算邏輯與基礎介面實作。適合正在規劃購屋的族群，協助做出明智的財務決策。',

    project19Title: 'ReadTrack 閱讀追蹤系統',
    project19Description:
      '📚 記錄讀書心得、追蹤閱讀成長的個人網站，目標是透過持續閱讀與反思帶來實際的改變。每本書寫成一篇 Markdown 心得，首頁以卡片呈現摘要，可依書名、標籤與內容搜尋，也能依評分篩選、依日期或評分排序，點進去由 marked.js 即時轉成排版好的文章。目前已累積《富爸爸，窮爸爸》《清晨五點俱樂部》《一週工作 4 小時》等 12 篇心得，並從書中延伸出「20/20/20 晨間練習」與「資訊室 Scrum 導入指南」兩個實用頁面。刻意不用框架，純 HTML、CSS、JavaScript 打造，推送後由 GitHub Actions 自動部署到 GitHub Pages。',

    project18Title: 'HeartHero 心跳英雄',
    project18Description:
      '用心跳打敗魔王！一款結合心率監測與遊戲化的創新健身應用。透過藍牙心率監測設備，將使用者的即時心跳轉化為遊戲戰鬥力，心率越高攻擊越強，讓運動變得有趣且充滿動力。採用 Spec-Driven Development (SDD) 開發模式，目前處於規格定義階段。計畫使用 Vue.js + Web Bluetooth API 打造跨平台 PWA 應用，讓使用者在享受遊戲樂趣的同時達到健身目標。適合不愛運動但喜歡遊戲的族群，透過遊戲化機制培養運動習慣。',

    project17Title: 'LiveSheet 即時協作試算表系統',
    project17Description:
      '基於 .NET 8 + SignalR + Vue.js 打造的即時協作試算表系統，讓團隊成員能夠同時編輯共享工作表，實現類似 Google Sheets 的協作體驗但可自主部署。採用 SignalR 實現亞秒級即時同步，支援 5-10 人同時編輯，提供熟悉的試算表介面與操作流程。後端使用 ASP.NET Core 8 與 Entity Framework Core (DB First)，資料持久化儲存於 SQL Server，確保資料不遺失。專案採分階段開發，目前已完成規格設計（Phase 0），正進行 MVP 開發。',
    project17Company: '大安聯合',

    project16Title: 'Kids Time Control 兒童數位健康控制系統',
    project16Description:
      '基於兒童發展心理學的數位健康管理系統，協助家長透過建立常規、環境設計、自然後果引導孩子培養內在動機與自律能力。摒棄遊戲化獎勵機制，避免孩子因外在獎勵而失去內在動力。參考美國兒科學會（AAP）與世界衛生組織（WHO）指南，強調溫暖陪伴與正向溝通，幫助 4-12 歲兒童建立健康的數位使用習慣。採用跨平台架構（Vue.js 家長管理端 + Flutter 兒童互動端），提供時間管理、使用數據分析與教育內容推薦。',

    project15Title: 'Fast-Trivia 快問快答',
    project15Description:
      'Fast-Trivia 是一款互動式益智問答遊戲應用，提供多樣化的問答挑戰和即時反饋。遊戲設計簡潔直覺，適合各年齡層玩家。透過趣味性的問答形式，提升知識學習的樂趣與效率，是寓教於樂的最佳選擇。',

    project14Title: '工作進度自動化排程',
    project14Description:
      '📊 把每天的 Git commit 自動變成工作日報的系統。每天早上 7:05 由 Windows 工作排程器執行 Python 腳本，掃描公司 GitLab 與個人專案資料夾裡自己的 commit，產生前一天的 Markdown 與 JSON 日報，再自動推上 GitHub 更新網頁。網頁以 Vue 3 + Chart.js 呈現儀表板，可依時間區間篩選，並把 commit 自動分類成功能開發、錯誤修正、重構等類型統計；專案分為「工作專案」與「個人 Side Project」，公開網頁只顯示工作專案。日報從 2025 年 5 月累積至今，寫週報、月報或做績效回顧時可以直接引用。',

    project13Title: '冰箱管理大師',
    project13Description:
      '「冰箱管理大師」Web 版是一款食材管理平台，使用者可以透過電腦快速輸入與管理冰箱食材資訊。系統會在食材即將過期前主動提醒，並提供清晰的庫存檢視、分類與篩選工具，協助使用者減少浪費與規劃餐點。',

    project12Title: '番茄鐘專注計時器',
    project12Description:
      '基於經典番茄工作法的專注計時應用，承接他人的創意靈感並加以實現。番茄工作法是一種時間管理方法，通過25分鐘專注工作與5分鐘休息的循環，幫助提高工作效率與專注力。應用提供簡潔直觀的倒數計時介面，是提升工作和學習效率的實用工具。',

    project11Title: '飛輪訓練計時器',
    project11Description:
      'CyclePulse 是一款專為飛輪訓練設計的智能 Web 應用程式，提供個人化計時、強度監控和多種訓練模式。針對手機橫向放置在飛輪手把上的使用場景進行優化，為運動愛好者打造專業的訓練體驗。支援自定義訓練計劃、即時數據追蹤和進度分析功能。',

    project8Title: '聯合官方網站重構',
    project8Description:
      '聯合醫事檢驗所官方網站的全面重構專案，採用現代化Web技術提升網站效能和使用者體驗。重新設計視覺風格與資訊架構，優化行動裝置瀏覽體驗，整合醫事服務展示、聯絡資訊管理等功能，為醫療檢驗服務提供更專業、更友善的線上平台。',
    project8Company: '大安聯合',

    project7Title: '聯合檢驗雲重構',
    project7Description:
      '🧪 在大安聯合醫事檢驗所任職期間，為「聯合檢驗雲」重新設計的前端原型，示範民眾端服務可以長什麼樣子。首頁可依關鍵字、地區與檢驗項目搜尋附近的醫事檢驗所，結果列出地址、電話、營業時間與可做的檢驗項目，點進去能看詳細介紹。「健康小幫手」讓使用者輸入血壓、心率、血糖、三酸甘油脂、身高體重與腰圍，產生 BMI、血壓、血糖等分項的健康分析報告。會員中心則規劃了民眾與檢驗所兩種註冊身分。以 Vue 3 + TypeScript + Vite 開發，搭配 Vue Router 與 Pinia，部署於 GitHub Pages。',
    project7Company: '大安聯合',
    project7Year: '企業專案',

    project6Title: '家一 創意專案',
    project6Description:
      '🎮 和大兒子家一一起做的小遊戲合集：點子和玩法由他發想，程式由爸爸實作，是持續累積中的親子共創專案。目前收錄 2248 數字連線、可以穿牆的貪食蛇、2048、井字遊戲、Flappy 火龍，以及兩款比較完整的作品。「旋風對決」是雙人戰鬥陀螺，有屬性與類型兩層克制，用發射小遊戲決定轉速，還能建房間、靠 4 位數代碼讓兩支手機連線對戰；「柴柴早餐店」是節奏天國風格的節奏遊戲，跟著拍子翻蛋餅、搖大冰奶，再用營收升級店面、收集常客。前端是純 HTML、CSS、JavaScript，連線對戰用 Node.js + Socket.IO。',

    project5Title: '個人履歷',
    project5Description:
      '🌐 使用 Vue 3 + Vue Router 打造的個人履歷／作品集網站，也就是你正在瀏覽的這個站。包含首頁、關於我、工作經歷、作品集、生活興趣與聯絡等頁面，支援深色／淺色主題切換與中英文雙語即時切換。作品集頁提供關鍵字搜尋、類別篩選、作品封存，以及依各 repo 的 GitHub 最後更新時間動態排序與顯示；並整合語音導覽、EmailJS 聯絡表單、PWA 離線支援，以及完整 SEO（Open Graph、sitemap、prerender 預渲染）。採響應式設計適配手機與桌面，透過 GitHub Pages 自動部署。',

    project4Title: '波爾多社區網站',
    project4Description:
      '🏠 為「波爾多樂菲莊園」社區打造的社區管理平台，核心是一套電子投票系統，讓住戶不必到場也能參與社區決策。投票分為即將開始、進行中、已結束三種狀態，採匿名投票並在資料庫層防止重複投票，結果即時更新，並以長條圖、圓餅圖、熱力圖與樓層分布呈現投票傾向。另整合管委會成員介紹、住戶登入後才能查看的會議紀錄、社區規章與《公寓大廈管理條例》等法規查閱、公共設施介紹與社區大事記。以 Vue 3 + Vue Router + Vuex + Bootstrap 5 開發，後端採 Supabase（PostgreSQL、Realtime、Auth、RLS），部署於 GitHub Pages。',

    project3Title: '測驗服務專區',
    project3Description:
      '📝 在忠欣股份有限公司擔任程式設計師期間（2012–2015）開發與維護的測驗報名網站。考生可以申請帳號、查詢近期考試場次並線上報名，支援多益聽力與閱讀、口說與寫作、TOEIC Bridge，以及 TOEFL ITP、TOEFL Junior 等測驗，熱門場次另有追加報名。網站同時整合商店街，販售學習教材與限定優惠方案，報名和購物共用同一個待結帳清單一次付款；考完試還能在網站上申請成績單與證書。從報名、繳費到成績服務都在同一個平台完成，這套系統至今仍在線上服務考生。',
    project3Company: 'Chun Shin Limited',
    project3Year: '前公司專案',

    project2Title: '台北市高爾夫球協會',
    project2Description:
      '⛳ 為台北市高爾夫球協會製作的官方網站，是早期承接的外包專案。網站以協會的賽事業務為核心，分為首頁、關於協會、最新消息、賽事資訊、活動相簿與聯絡我們六大區塊。賽事頁集中刊登歷屆比賽，例如臺北市中正盃、青年盃錦標賽與全運會代表隊選拔賽，每場附上競賽章程、已報名選手名單與成績表，賽事因天候延期這類臨時公告也在同一處更新；首頁另整理外部高爾夫新聞，讓會員一站掌握協會動態。網站至今仍持續運作，協會每年都用它發布新的賽事。',
    project2Client: '台北市高爾夫球協會',
    project2Year: '外包專案',

    project9Title: '字樂園',
    project9Description:
      '針對4-12歲兒童的互動式中文學習應用，結合寶可夢主題教學、筆畫練習和注音符號學習。可生成A4列印練習單，附家長管理功能。透過遊戲化學習方式，讓孩子在趣味中掌握中文基礎。',

    project10Title: '飲水追蹤應用',
    project10Description:
      '專為不愛喝水的人設計的零壓力飲水追蹤應用。目標用戶是幾乎不喝水、每天喝不到1000ml的族群。核心理念是從小目標開始（250ml），湯、茶、咖啡都算數。特色包含無壓力提醒、慶祝小進步、友善鼓勵，讓喝水變成一件輕鬆愉快的事。',

    // 聯絡頁面
    contactPageTitle: '聯絡我',
    contactPageSubtitle: '歡迎與我交流技術、工作機會或任何有趣的想法',

    // 聯絡方式
    lineContact: 'Line',
    lineContactDesc: '即時通訊聯繫',
    lineContactButton: '微信聯繫',

    phoneContact: '電話',
    phoneNumber: '+886 986 642 519',
    phoneCallButton: '撥打電話',

    facebookContact: 'Facebook',
    facebookContactDesc: '社交媒體聯繫',
    facebookViewButton: '查看檔案',

    primaryEmail: '主要郵箱',
    primaryEmailAddress: 'joechiboo@gmail.com',
    sendEmailButton: '發送郵件',

    backupEmail: '備用郵箱',
    backupEmailAddress: 'stst1239joe@hotmail.com',

    wechatContact: 'WeChat',
    wechatContactDesc: '即時通訊聯繫',
    wechatContactButton: '微信聯繫',

    // 聯絡表單
    sendMessage: '發送訊息',
    formName: '姓名',
    formEmail: '電子郵件',
    formSubject: '主旨',
    formMessage: '訊息內容',
    formNameRequired: '請輸入姓名',
    formEmailRequired: '請輸入電子郵件',
    formEmailInvalid: '請輸入有效的電子郵件格式',
    formSubjectRequired: '請輸入主旨',
    formMessageRequired: '請輸入訊息內容',
    formMessageTooShort: '訊息內容至少需要10個字元',
    sendingMessage: '發送中...',
    sendMessageButton: '發送訊息',

    // 工作狀態
    workStatus: '工作狀態',
    currentStatus: '目前狀態：免費或收費兼職專案',
    projectInterests: '我正在尋找新的挑戰和機會，特別對以下類型的專案感興趣：',
    interestFrontend: '前端開發專案（Vue.js）',
    interestFullstack: '全端 Web 應用程式開發',
    interestDotNet: '.NET MVC / .NET Core',
    interestInnovation: '創新科技專案',
    interestConsulting: '技術諮詢與指導',
    responseTime: '回覆時間：通常在24小時內回覆郵件',

    // 位置資訊
    locationInfo: '位置資訊',
    locationTaiwan: '台灣',
    locationDesc: '基於台灣，可配合不同時區的工作安排',
    timezone: '時區：UTC+8 (台北時間)',
    workingHours: '工作時間：彈性安排，可配合團隊需求',
    remoteWork: '遠端工作：支援遠端協作',
    bestContactTime: '最佳聯絡時間',
    weekdays: '週一至週五',
    weekdaysTime: '09:00 - 18:00',
    emergencyContact: '緊急聯繫',
    emergencyTime: '隨時歡迎',
  },
  en: {
    // 導航
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    leisure: 'Leisure',
    portfolio: 'Portfolio',
    contact: 'Contact',

    // 通用
    demo: 'Demo',
    github: 'GitHub',
    downloadApp: 'Download App',
    thisWebsite: 'This Site',

    // 主題
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    language: 'Language',
    chinese: '中文',
    english: 'English',

    // 作品集頁面
    portfolioTitle: 'Technical Portfolio',
    portfolioSubtitle: 'Showcase of my technical projects and development experience',
    layoutColumns: 'Columns',
    webDev: 'Web Development',
    enterprise: 'Enterprise Projects',
    creative: 'Creative Projects',
    freelance: 'Freelance Projects',
    tool: 'Tools',
    health: 'Health',
    family: 'Family',
    fun: 'Fun',
    learning: 'Learning',
    insight: 'Insight',
    tech: 'Technical Projects',
    searchPlaceholder: 'Search by name or repo...',
    filterAll: 'All',
    searchNoResult: 'No matching projects found',
    searchNoResultHint: 'Try a different keyword or category',
    clearSearch: 'Clear',
    resultCountUnit: 'projects',
    showArchived: 'Show archived',
    archivedBadge: 'Archived',
    newSiteAfter: 'After',
    oldSiteBefore: 'Before',
    updatedAt: 'Updated {time}',

    // 語音介紹
    voiceIntro: 'Voice Intro',
    voiceIntroTitle: 'Voice Introduction',
    voiceIntroTooltip: 'Click to listen to my one-minute introduction',
    voiceNotSupported: 'Your browser does not support voice features',
    currentlyPlaying: 'Now Playing:',
    websiteGuide: '🧭 Website Guide:',
    speakerName: 'Joe Chi-Boo',

    // 語音介紹內容
    introText:
      'I am Ji, Po-Chiao, a software engineer with fifteen years of .NET development experience. I currently work as IT Director at Ta-An Medical Laboratory and hold a part-time Master of Information Science degree from Taipei University of Education. I worked in Shanghai for many years, accumulating over 20,000 hours of professional development experience, specializing in web technology integration and applications. This website showcases my professional background and creative content. Please feel free to contact me if you have any questions!',

    // 導覽說明
    jumpToExperience: 'Jump to Experience',
    currentPosition: 'Current Position',
    continuingEducation: "Master's Degree",
    shanghaExperience: 'Shanghai TutorABC Experience',
    jumpToContact: 'Jump to Contact',
    scrollToTop: 'Scroll to Top',

    // 首頁內容
    name: 'Joe, Chi-Boo',
    jobTitle: 'Software Engineer & M.S. in Information Science & Executor',
    dailyEquation: 'Engineering Mind × Business Soul × Life Flow',
    lifeQuote:
      '"Life is like programming — Keep complex things simple; Write important things in daily commits."',
    downloadResume: 'Resume',
    contactMe: 'Contact',
    professionalSkills: 'Professional Skills',
    professionalSkillsDesc:
      'Full-stack development capabilities with expertise in modern web technologies',
    teamwork: 'Teamwork',
    teamworkDesc: 'Value communication and collaboration, excel at cross-department coordination',
    continuousLearning: 'Continuous Learning',
    continuousLearningDesc:
      'Maintain curiosity about new technologies and continuously improve myself',

    // Toast 通知
    resumeInDevelopment: 'Resume Download Feature Under Development',
    thankYouForAttention: 'Thank you for your attention, stay tuned!',

    // 關於頁面
    aboutPageTitle: 'About Me',
    aboutPageSubtitle: "A Software Engineer's Growth Journey and Life Philosophy",

    // 個人資訊
    profileName: 'Joe, Chi-Boo',
    profileRole: 'IT Director',
    profileLocation: 'Location:',
    profileLocationValue: 'Taiwan, Taipei',
    profileSpecialty: 'Expertise:',
    profileSpecialtyValue: 'Full-stack Development',
    profileLanguage: 'Languages:',
    profileLanguageValue: 'Chinese, english',
    profileAlt: 'Joe Chi-Boo personal photo',

    // 工程哲學
    myPhilosophy: 'My Engineering Philosophy',
    engineeringCore: 'The Core of Engineering: Problem Solving',

    // 三步驟解決問題
    stepFace: 'Face',
    stepFaceDesc:
      'Most people dislike facing problems directly and tend to avoid the important issues, leading to poor decision-making. Courage to face problems is the first step to solving them.',
    stepDiscover: 'Discover/Understand',
    stepDiscoverDesc:
      'Reducing "unknown unknowns" makes your abilities more refined. Understanding the essence of problems is more important than rushing to solve them.',
    stepPDCA: 'PDCA',
    stepPDCADesc:
      'Systematization helps establish goals and reduce waste. Continuous improvement is the core competency of engineers.',

    // 學習的藝術
    learningArt: 'The Art of Learning',
    learningEssence:
      'The essence of being a student is "<strong>Passion, Speed, and Continuous Learning</strong>"',
    learningQuote:
      'I discovered I have "three-minute enthusiasm" - recently I thought of a way to maintain enthusiasm: complete tasks within three minutes!',
    scrumNote:
      'I really like the <strong>spirit of Scrum</strong> - setting phased goals and sprinting hard. Peeling and slicing a big watermelon makes it easier to gain a sense of achievement.',

    // 團隊協作
    socialBeing: 'Humans are Social Beings',
    smallScrewImportant: 'Every small screw is crucial',
    internalExternalCollab: 'Internal & External Collaboration',
    internalExternalCollabDesc:
      "Teamwork is not just internal - we must also collaborate with clients. Without communication, it's hard to understand each other's feelings.",
    bidirectionalComm: 'Bidirectional Communication',
    bidirectionalCommDesc:
      'Communication is bidirectional. One-sided "you talk, I do" approaches easily create many problems.',
    trustBuilding: 'Trust Building',
    trustBuildingDesc:
      "Building initial trust is extremely important - it's the foundation of all cooperation.",

    // 技術與人文
    techAndHumanities: 'Technology and Humanities',
    techHumanitiesDesc:
      'I believe software development is not just about writing code, but understanding problem essence and designing solutions.',
    beliefTechChallenge: 'Every technical challenge is a learning opportunity',
    beliefTeamCollab: 'Every team collaboration is practice for improving communication skills',
    beliefTechServesPeople: 'Technology serves people, not the other way around',

    // 技能專長
    skillsTitle: 'Skills & Expertise',
    frontendDev: 'Frontend Development',
    backendDev: 'Backend Development',
    mobileDev: 'Mobile Development',
    projectManagement: 'Project Management',
    systemAdmin: 'System Administration',
    dataToolsTitle: 'Data Processing & Tools',

    // 技能標籤
    responsiveDesign: 'Responsive Design',
    agileDev: 'Agile Development',
    teamCollaboration: 'Team Collaboration',
    securityManagement: 'Security Management',
    medicalInfoSystem: 'Medical Information Systems',
    systemArchitecture: 'System Architecture',

    // 工作價值觀
    workValuesTitle: 'Work Values',
    problemSolving: 'Problem Solving',
    problemSolvingDesc:
      'Focus on understanding problem essence and providing effective, maintainable solutions',
    teamworkValue: 'Teamwork',
    teamworkValueDesc:
      'Value communication and collaboration, believing team strength creates greater value',
    continuousLearningValue: 'Continuous Learning',
    continuousLearningValueDesc:
      'Maintain curiosity about new technologies and continuously improve professional skills and knowledge depth',
    innovativeThinking: 'Innovative Thinking',
    innovativeThinkingDesc:
      'Dare to try new methods and find innovative possibilities within existing frameworks',
    qualityFirst: 'Quality First',
    qualityFirstDesc:
      'Insist on writing high-quality code, emphasizing test coverage and code reviews',
    growthMindset: 'Growth Mindset',
    growthMindsetDesc:
      'Embrace challenges and changes, viewing difficulties as growth opportunities rather than obstacles',

    // 技能亮點
    skillHighlightsTitle: 'Skill Highlights',
    dotnetExpert: '.NET Ecosystem<br>Expert',
    dotnetExpertYears: '15 Years Experience',
    dotnetExpertDesc:
      'From .NET Framework to .NET Core, complete Microsoft technology stack development experience',
    crossPlatformDev: 'Cross-Platform<br>Development Experience',
    crossPlatformDevYears: 'Web · App · System Integration',
    crossPlatformDevDesc:
      'Full-stack development capabilities with expertise in technical integration and architecture design across platforms',
    teamLeadership: 'Team Leadership',
    teamLeadershipYears: 'Leading 10-Person Team',
    teamLeadershipDesc:
      'Actual management experience, skilled in team collaboration, technical guidance, and project management',
    internationalExp: 'International Work Experience',
    internationalExpYears: 'Taiwan · Shanghai · Multi-location Collaboration',
    internationalExpDesc:
      'Cross-cultural communication skills, familiar with work cultures and business practices in different regions',

    // Experience Page
    experiencePageTitle: 'Work Experience',
    experiencePageSubtitle: 'Professional Background and Technical Growth Journey',
    educationTitle: 'Education',
    certificationsTitle: 'Professional Training & Certifications',

    // Work Experience
    workExp1Position: 'IT Director',
    workExp1Company: 'Ta-An Medical Laboratory',
    workExp1Period: 'July 2019 - Present',
    workExp1Description:
      'Responsible for overall IT system planning, management and maintenance at the medical laboratory, ensuring stable operation of medical information systems.',
    workExp1Resp1: 'Plan and manage medical laboratory IT system architecture',
    workExp1Resp2: 'Supervise system maintenance and security management',
    workExp1Resp3: 'Coordinate cross-departmental IT requirements and project execution',
    workExp1Resp4: 'Evaluate and implement new technology solutions',
    workExp1Resp5: 'Manage IT team and establish technical standards',

    workExp2Position: 'R&D Engineer',
    workExp2Company: 'TutorABC (Shanghai/Taiwan)',
    workExp2Period: 'June 2016 - July 2019',
    workExp2Description:
      'Responsible for R&D work on telesales/customer service CTI platform, focusing on improving system performance.',
    workExp2Resp1: 'Develop and maintain CTI phone platform functionality',
    workExp2Resp2: 'Optimize real-time monitoring command center system performance',
    workExp2Resp3: 'Collaborate with product team to improve user experience',
    workExp2Resp4: 'Conduct system testing and quality assurance',

    workExp3Position: 'IT Engineer',
    workExp3Company: 'Wufu Technology (Shanghai)',
    workExp3Period: 'August 2015 - June 2016',
    workExp3Description:
      'Responsible for enterprise information system development and maintenance, supporting business process automation needs.',
    workExp3Resp1: 'Develop enterprise internal management systems',
    workExp3Resp2: 'Maintain and optimize existing business systems',
    workExp3Resp3: 'Assist with IT infrastructure setup',
    workExp3Resp4: 'Provide technical support and system training',
    workExp3Resp5: 'Participate in business process analysis and improvement',

    workExp4Position: 'Programmer',
    workExp4Company: 'TOEIC - Zhongxin/Zhangfang Technology',
    workExp4Period: 'March 2012 - August 2015',
    workExp4Description:
      'Participated in e-commerce platform and related administrative process development, accumulating fundamental software development experience.',
    workExp4Resp1:
      'Develop and maintain exam registration website with shopping mall functionality',
    workExp4Resp2: 'Develop international volunteer system and registration platform',
    workExp4Resp3: 'Implement data processing and reporting functions',
    workExp4Resp4: 'Conduct system testing and debugging',
    workExp4Resp5: 'Assist with system deployment and maintenance',
    workExp4Resp6: 'Develop scholarship application system',

    // Education
    edu1Degree: 'Master of Information Science (Part-time Program)',
    edu1DegreeWithBreak: 'Master of Information Science<br>(Part-time Program)',
    edu1School: 'National Taipei University of Education',
    edu1Period: '2024 - 2026',
    edu1Description:
      'Major in Software Engineering, Artificial Intelligence and other core courses. Thesis: "An Empirical Study on Blood Test-Based Risk Prediction of Hypertension, Hyperglycemia, and Dyslipidemia"',

    edu2Degree: 'Bachelor of Information Engineering',
    edu2School: 'National Taipei University of Technology',
    edu2Period: '2005 - 2009',
    edu2Description:
      'Major in Software Engineering, Data Structures, Algorithms and other core courses.',

    edu3Degree: 'Electronics Department',
    edu3School: 'Taipei Municipal Muzha Industrial High School',
    edu3Period: '2002 - 2005',
    edu3Description:
      'Science track background with solid mathematics and physics foundation, began developing interest in programming.',

    // Professional Certifications
    cert1Name: 'ISO/IEC 27001 Lead Auditor',
    cert1FullName: 'Information Security Management Systems Lead Auditor Training Course',
    cert1Issuer: 'BSI British Standards Institution',
    cert1Category: 'Information Security',
    cert1Description:
      'Information Security Management Systems Lead Auditor Training Course, with deep understanding of ISO 27001 standards and audit capabilities',

    cert2Name: 'ISO 14971:2019',
    cert2FullName: 'Medical Device Risk Management Training Course',
    cert2Issuer: 'Professional Training Institution',
    cert2Category: 'Medical Devices',
    cert2Description:
      'Medical device risk management international standard training, specializing in medical device full lifecycle risk identification and management',

    cert3Name: 'ISO 13485:2016',
    cert3FullName:
      'Medical Devices Quality Management System Internal Auditor Training Course (ISO 13485:2016)',
    cert3Issuer: 'BSI British Standards Institution',
    cert3Category: 'Quality Management',
    cert3Description:
      'Medical device quality management system internal auditor training, familiar with ISO 13485 standard requirements and audit techniques',

    // Certification Dates
    cert1Date: '2023',
    cert2Date: '2022',
    cert3Date: '2021',

    // Technology Tags
    techDotNetMVC: '.NET Core',
    techSQLServer: 'Vue',
    techMedicalInfoSys: 'Medical Information Systems',
    techSecurityMgmt: 'Security Management',
    techWindowsServer: 'Claude Code',
    techJQuery: 'jQuery',
    techEntityFramework: 'Entity Framework',
    techMSSQL: 'MS SQL',
    techRedis: 'Redis',
    techCSharp: 'C#',
    techJavaScript: 'JavaScript',
    techIIS: 'IIS',

    // Leisure Page
    leisurePageTitle: 'Leisure Life',
    leisurePageSubtitle: 'The Art of Balancing Work and Life',

    // Hobbies
    drawing: 'Drawing',
    drawingDesc: 'Recording life through brushes, expressing emotions with colors',
    drawingReason:
      'Drawing allows me to calm down and observe the beauty of the world. Every stroke is a record of life and release of emotions. In the process of drawing, time seems to stand still, with only dialogue between me and the canvas.',

    creation: 'Creation',
    creationDesc: 'Unleashing imagination to create interesting ideas',
    creationReason:
      'Creation is pure joy, finding balance between conception and implementation. Every time I complete a work, the sense of achievement "I can do it too" is irreplaceable.',
    nfcCardProject: 'NFC Business Card',
    nfcCardProjectDesc: 'I designed the layout and turned it into a physical card with an NFC tag inside and a QR code on the back. Tap it with a phone and the contact details pop up, ready to save.',
    nfcDesign: 'Design',
    nfcDesignDesc: 'Front and back design of the card',
    nfcCard: 'Finished card',
    nfcCardDesc: 'The physical card',
    nfcTap: 'Tap',
    nfcTapDesc: 'Holding the card against the NFC area on the back of a phone',
    nfcContact: 'Contact pops up',
    nfcContactDesc: 'The contact screen after the phone reads the card (phone number and email masked)',
    arduinoProject: 'Getting Started with Arduino',
    arduinoProjectDesc: 'Working through an Arduino book step by step: wiring a breadboard, writing code to light up LEDs, and sketching circuits along the way.',
    arduinoHello: 'Hello World',
    arduinoHelloDesc: 'The first program: making the LED on the board light up',
    arduinoButton: 'Button and LEDs',
    arduinoButtonDesc: 'A button and LEDs wired on a breadboard, next to hand-drawn circuit sketches',
    socialCircleProject: 'Social Circle',
    socialCircleProjectDesc: 'An early small web project.',
    socialCircle: 'Social Circle',
    socialCircleDesc: 'The Social Circle icon',

    sports: 'Sports',
    sportsDesc: 'Maintaining healthy physique, challenging personal limits',
    sportsReason:
      'Sports make me feel the balance and vitality of body and mind. Every sweat is a challenge to myself, every breakthrough is exploration of limits. In sports, I find not just health, but inner peace and confidence.',

    music: 'Music',
    musicDesc: 'Enriching life with melodies, adjusting mood with rhythms',
    musicReason:
      'Music is the language of the soul, touching emotional depths that words cannot express. The focus and dedication when playing allow me to find tranquility in melodies and feel the beauty of life in harmonies. Music not only enriches my life but serves as an emotional outlet.',

    // Interactive Hints
    clickToView: 'Click to view works',
    whyLike: 'Why I like it:',
    sportsAchievements: 'Challenges Completed',
    sportsHighlights: 'Basketball Highlights',
    highlightsComingSoonTitle: 'Highlights in the works',
    highlightsComingSoonDesc: 'Our Friday games are scored with Scoreboard and recorded; edited highlight reels will appear here.',
    nowPlaying: 'Now Playing',
    trackList: 'Tracklist',
    musicPhotos: 'On Stage',
    recordingLabel: 'Recording',
    videoLabel: 'Video',
    highlightMidRange: 'Mid-Range Jumper',
    highlightLayup: 'Layup',
    highlightHalfCourt: 'Half-Court Highlights',

    // Gallery
    galleryTitle: 'Creative Showcase',
    galleryIntro: 'Here are some records of personal creations and hobby activities',

    // Category Titles
    drawingWorks: 'Drawing Works',
    drawingWorksDesc: 'Recording the growth journey of drawing practice and creation',
    musicWorks: 'Music Works',
    musicWorksDesc: 'Precious records of musical performances and shows',

    // Work Descriptions
    frogSketch: 'Frog Sketch',
    frogSketchDesc: 'Realistic frog sketch showcasing attention to detail',

    practiceDrawing6: 'Practice Drawing #6',
    practiceDrawing6Desc:
      'Drawing practice work, continuously exploring different drawing techniques',

    practiceDrawing5: 'Practice Drawing #5',
    practiceDrawing5Desc: 'Showing progress in line and shadow handling',

    motherPortrait: 'Mother Portrait',
    motherPortraitDesc: 'Warm mother portrait expressing love for family',

    practiceDrawing10: 'Practice Drawing #10',
    practiceDrawing10Desc: 'More mature practice work showing improvement in drawing skills',

    practiceDrawing3: 'Practice Drawing #3',
    practiceDrawing3Desc: 'Early practice work showing love and dedication to art',

    chickenFamily: 'Hen with Chicks',
    chickenFamilyDesc: 'Cute animal-themed creation full of life interest',

    pigSketch: 'Pig Sketch',
    pigSketchDesc: 'Lively and cute pig drawing showing mastery of animal forms',

    // Music Works
    companyPerformance: 'Company Annual Party Performance',
    companyPerformanceDesc:
      'Piano performance at company year-end gathering, sharing the beauty of music with colleagues',

    hotelPiano: 'Hotel Piano',
    hotelPianoDesc: 'Asked permission to play, wonderful time of improvised performance',

    violinPractice: 'Violin Practice',
    violinPracticeDesc:
      'Exploring different instruments expressions, challenging new musical territories',

    duetPiece1: '4-Hand Duet - Piece 1 - Great',
    duetPiece1Desc: 'Piano four-hand duet with eldest son, wonderful parent-child music time',

    duetPiece2: '4-Hand Duet - Piece 2 - Oh! Susanna',
    duetPiece2Desc: 'Continuing music practice with eldest son, developing rapport and technique',

    duetPiece3: '4-Hand Duet - Piece 3 - 321 Hey Hey',
    duetPiece3Desc: 'Sounds difficult but easy to play - a fun and interesting piece',

    rockRadish: 'Four-Hands Duet - Piece 4 - Rock Lolita',
    rockRadishDesc: 'A lively and interesting song',

    chopinNocturne: 'Chopin - Nocturne op.9 No.2',
    chopinNocturneDesc: 'One of Chopin\'s most iconic nocturnes, with a beautiful melody that whispers like the night, showcasing the delicacy and romance of piano solo performance',

    hisaishiSummer: 'Joe Hisaishi - Summer (Kikujiro)',
    hisaishiSummerDesc: "The theme from the film Kikujiro — a light, skipping melody with a laid-back swing feel, and Joe Hisaishi's best-known piano miniature",

    // Empty States
    emptyCategory: '🚧 Works in this category are coming soon, stay tuned!',
    comingSoon: 'Coming soon...',
    toBeUpdated: 'To be updated',

    // Lightbox/Image Viewer
    viewImage: 'Click to view',
    switchImages: '← → Switch images | ESC Close',
    youtubePlay: 'YouTube Play',

    // Work-Life Balance
    workLifeBalance: 'Work and Life Balance',
    workLifeBalanceIntro:
      'I believe excellent software engineers are not just technical experts, but well-rounded individuals. Through diverse hobbies, I can:',

    balanceBenefit1: 'Cultivate creative thinking and find new inspiration in programming',
    balanceBenefit2: 'Train keen observation and aesthetic sense through artistic creation',
    balanceBenefit3: 'Exercise keeps my body healthy and mind clear',
    balanceBenefit4: 'Music enhances my focus and sensitivity to rhythm',
    balanceBenefit5: 'Diverse experiences help me better understand different user needs',

    balanceQuote1:
      'Creativity comes from collisions between different fields; the combination of technology and art often produces the most amazing works.',
    balanceQuote2:
      'Healthy body and mind are the foundation of continuous creation; work efficiency and quality of life are equally important.',

    // Future Goals
    futureGoals: 'Future Goals',
    sportsChallenge: 'Sports Challenge',
    musicProduction: 'Music Production',

    divingLicense: 'Get diving license',
    keeluneSwim: '✅ Keelung Waimushan Long Distance Swimming',
    marathonRun: '✅ Pocari Run 4k',
    musicPerformance: 'Four-hand piano duet performance with eldest son on stage',

    // Portfolio Project Content
    project53Title: 'Badminton Coach',
    project53Description:
      "🏸 A beginner badminton course for elementary school kids that uses animation to make rules and movements easy to see. Lesson one teaches the serve in seven steps: the court, singles versus doubles, which side to stand on for each score, a keep-it-up warm-up, the backhand serve broken down with slow motion, recommended arcs and landing spots, and a serving game with adjustable power and angle. Shuttle flight is computed from gravity and air drag, and the same model drives the animations, the recommended targets and the game's scoring, so a weak serve hits the net, a strong one lands out, and the feedback explains why. The lesson order draws on the BWF Shuttle Time school lesson plans and New Taipei City's elementary badminton material, and the doubles serving order is tested against the example in the BWF manual. Built with Vue 3 and Vite, with players and court drawn in SVG by code, and no account or backend. Seven more lessons are listed in the course outline and still in preparation.",

    project52Title: 'Xiangqi Coach',
    project52Description:
      "♟️ Play Chinese chess against the computer, then learn how you tend to play, where you lose the most, and which habit to fix first. Across three difficulty levels, every move you make is compared with the engine's best move, scored by how much it gave away, and labelled as a hung piece, missed capture, missed mate, overlooked threat of mate, or slow move; clear mistakes are stopped first so you can take them back. After three games it ranks its advice by average points lost per game, with evidence and practice tips, and every game can be replayed, jumping straight to the next mistake. The engine uses no machine learning and is written from scratch in JavaScript: material and positional scoring plus alpha-beta search, quiescence search and a transposition table, running in a Web Worker so the board stays responsive, with move rules verified against published perft numbers. Built with Vue 3 and Vite, it needs no account or backend, keeps records only in the browser, and installs to a phone's home screen for offline play.",

    project51Title: 'Lumen Interiors Designer Portfolio',
    project51Description:
      "🏠 A portfolio site for interior designers, named after the Latin word for light. It works like a designer's résumé rather than a matchmaking platform, letting homeowners judge the fit before they ever meet. Unlike a typical portfolio, every project discloses floor area, building age, total budget, duration and construction logs, and reviews are left by homeowners through a private link that the designer cannot edit. Currently a prototype: a home page, project cards filtered by style (click a cover to open a lightbox gallery, arrow keys to browse), the service process with payment milestones, homeowner reviews, and a site-survey booking form. The photos are real finished projects; areas and budgets are still sample figures. Plain static HTML/CSS/JS with no build step, published by GitHub Pages straight from the main branch; photos are converted to WebP with thumbnails and stripped of EXIF so no GPS location leaks.",

    project50Title: 'In-Car Karaoke (Android Auto)',
    project50Description:
      '🚗 Karaoke on the Android Auto head unit: the Now Playing title shows the current lyric line in real time, the subtitle shows the next one, and the cover art carries the song title and artist. Android Auto does not let media apps draw their own screens, so it works through the media player instead: every 200 ms a binary search finds the current line from the playback position, and only when the line changes does it call replaceMediaItem to update metadata, so the audio never reloads, and the MediaSession pushes the change to the car. The Now Playing screen has a lyrics toggle, repeat, and ±0.5 s timing buttons remembered per song; playlists come from folders as tabs, ordered by an order.txt, including one for the kids. The phone has no UI at all; everything runs from the car. A helper script finds synced lyrics on LRCLIB and picks the one closest in length. Built with Kotlin and media3, with unit tests for LRC parsing, lyric sync and ordering, plus end-to-end tests on the DHU emulator and a real device. For personal sideloading only; songs and lyrics are copyrighted and never committed.',

    project49Title: 'juju LINE Personal Agent',
    project49Description:
      "🐦 A personal agent you talk to through LINE, powered by Hermes Agent and running on a Mac at home. It plays goalkeeper, not striker: it only takes on repetitive, low-risk tasks that need watching, adding one task at a time once the last one runs stably. Live today: a weekly GitHub repo patrol and low-battery alerts for the Mac; in family group chats it answers only when @-mentioned or called by name. With no fixed domain, LINE reaches it through a temporary Cloudflare tunnel, and a resident script updates the LINE webhook whenever the URL changes, reconnecting about 37 seconds after the Mac wakes. Dangerous commands wait for the owner's approval, 43 hard deny rules block what even approval can't unlock, and in this public repo secrets stay local, guarded by a pre-commit hook.",

    project48Title: 'Scoreboard Basketball Live Scoring',
    project48Description:
      '🏀 A real-time multi-device basketball scoreboard: phones, tablets, and TVs open the same URL to follow the same game, and points added on any device show up everywhere instantly, with undo and new-game support. The advanced mode adds an Android app: a phone on a tripod aimed at the hoop uses a YOLO model to detect made baskets and score automatically, checking ball trajectory, ball-to-rim size ratio, and net motion to cut false positives, and it queues scores while offline without double-counting. The web app uses Vite and Supabase Realtime, the app is built in Flutter, and the model runs on TensorFlow Lite; the detection logic is unit-tested, and GitHub Actions deploys, tests, and builds the APK on every push. Real-footage validation is in progress.',

    project47Title: 'ARAM Mayhem Pick Handbook',
    project47Description:
      "🃏 A pick-guide handbook for League of Legends' \"ARAM Mayhem\" mode. Stuck on the three-augment choice? It catalogs all 211 augments of the current 3.0 patch, sorted by real-match win rate and filterable by role, rarity, and tier; pick your champion and its 12 highest-value augments rise to the top with champion-specific win rates, or compare the three offered augments directly for a suggested pick order. It also distills seven data-driven pick principles, lists of underrated high-win-rate and overrated low-win-rate augments, silver/gold/prismatic odds for each of the four pick stages, and a patch 4.0 preview. A single HTML file with embedded data — works offline, zero build step — and honestly documents its data limitations (sample sizes, unconfirmed rarities), deployed on GitHub Pages.",

    project46Title: 'Overtime Tracker',
    project46Description:
      "⏱ A personal overtime tracker that turns legal and company limits into numbers you can read at a glance. Each cycle runs from the 21st to the 20th of the next month, checked against two caps at once — 54 hours per cycle and 138 hours across the latest three cycles — with the allowed remaining overtime taken as the smaller of the two. It supports planned-vs-actual tracking: days with actual hours use real values, the rest fall back to estimates; weekday overtime beyond 4 hours is flagged in red, with a 12-hour daily cap. Weeks with actual hours recorded collapse into a single total row that expands on click, and actual hours can only be entered for today or earlier. No login needed — the page opens read-only, and Ctrl+Shift-clicking the title toggles edit mode. A single HTML page on the front end, data stored in Supabase (anon-key access), deployed on GitHub Pages.",

    project45Title: 'Centrifuge Balance',
    project45Description:
      "⚗️ Load test tubes into a centrifuge and it only spins when balanced: a one-line rule with surprising answers. Tap slots to add or remove tubes; balanced setups spin up to 4,000 rpm, while unbalanced ones shake to a stop with a red arrow showing the heavy side. Ten levels add fixed tubes and broken slots, plus a free mode from 2 to 30 slots and hints. The math is a zero vector sum: an n-slot centrifuge can balance k tubes exactly when both k and n−k can be written as sums of n's prime factors, so a 12-slot rotor takes 5 tubes but not 1. It began as a single-HTML web game and was rebuilt in Flutter as an Android app, with the APK on GitHub Releases.",

    project44Title: 'honey-mishears',
    project44Description:
      "🎤 A voice-driven 2D companion app built on one joke: she always mishears you. Ask for a kiss (親一個) and she hears 清一個 — rolls up her sleeves and starts cleaning; ask for a hug (抱一個) and she hears 報一個 — puts on sunglasses and starts calling lottery numbers. The humour comes from how earnestly she gets it wrong, not from how clever she is, so the response logic deliberately uses no language model at all: once speech is transcribed it is plain keyword matching, with punctuation and whitespace stripped first and rules matched in file order, first hit wins. Every pun lives in mishear_rules.json, so adding one means adding a JSON entry (keywords, what she hears instead, animation trigger, effect, a pool of three lines) with no code change; a line is picked at random each time so it never feels canned. Character animation runs on a Rive state machine, with a hand-drawn Flutter placeholder standing in until the art lands and the state machine spec written up separately for the artist. Flutter 3.19 + speech_to_text, push-to-talk, microphone permission via permission_handler; the matching engine and the number generator are both unit-tested. The lottery screen carries a built-in 'for entertainment only, not predictive' notice — the line Play's content rating requires.",

    project43Title: 'Health Tracker',
    project43Description:
      '❤️ Log your weight and morning run once a day, chart them, and see whether the two are actually related. Daily weight with a 7-day average sits above a bar chart of daily distance, sharing one timeline instead of a confusing dual Y axis; charts export as PNG and data as Excel-friendly CSV. A correlation panel computes two Pearson coefficients: 7-day distance against weight, and against the weight change over the following week, the one closer to cause and effect. Built with Vue 3, Vite, and Chart.js, it stores data in its own Supabase schema so several apps can share one free project, and falls back to browser storage when no cloud is configured.',

    project42Title: 'laozi-reader',
    project42Description:
      "📖 A reader for the Tao Te Ching that does exactly two things: pair each line of the original with a plain-language reading, and let keywords jump across chapters. The source text is the public-domain Wang Bi recension; every gloss and note is written from scratch — classical commentaries (Wang Bi, Heshang Gong) and Mawangdui silk-text variants are quoted with attribution, modern translations not at all. Each chapter is one JSON file; the line is the alignment unit between original and gloss, and a line id (e.g. 1.3) doubles as the cross-chapter anchor, the keyword target, and the URL hash — keywords are attached to lines rather than chapters, so clicking 道 lands on the line instead of the chapter head. A validator covers what JSON Schema cannot express: whether the full text matches its own segmentation, whether every cross-reference resolves, and whether a keyword tagged to a line actually appears in that line. Static, framework-free; Python only builds indexes and checks data. All 81 chapters are drafted (355 lines, 436 notes, 30 cross-chapter keywords); chapters were added by following cross-references rather than in numerical order, so keywords and cross-references form a connected web. A lean reading mode shows only the original text and the chapter paraphrase.",

    project41Title: 'soundstage',
    project41Description:
      "🎵 A command-line tool that turns piano practice recordings into YouTube videos. Every upload used to mean the same manual routine of editing software, cover art, export, forms, and upload; now one publish command renders the video, reads metadata, signs in, uploads, and sets the thumbnail. Visuals can be a static cover or a full-song waveform with a playhead that moves with the music; titles and descriptions live in YAML and are length-checked locally, and uploads retry automatically on network drops. Built with Python 3.11 and Typer, it builds ffmpeg commands in pure functions that don't run anything, so many bugs where ffmpeg succeeds but the video comes out wrong can be caught by millisecond-fast unit tests.",

    project40Title: 'Boo Camp Halloween Group Camping',
    project40Description:
      "🎃 An event-info site for a 2026 Halloween group camping trip — the name puns on Halloween's \"Boo!\". It gathers everything usually scattered across group chats into one page: a countdown to camp opening, a schedule timeline, two nights of meals, the trick-or-treat activity, registration and payment status, a campsite distribution map and roster, an interactive packing checklist, and FAQs. Nine-tenths of the content is driven by a single data.js file, so updates never touch the HTML; privacy comes first — a robots meta tag keeps it out of search engines, no bank account numbers appear on the site (handled via the LINE group), and the campsite map omits age/gender info. A pure static site with zero build process: pushes to main auto-deploy to GitHub Pages within about a minute.",

    project39Title: 'Founder Cargo Website Revamp',
    project39Description:
      '🚢 A website-rebuild demo prototype for Founder Air & Sea Cargo (est. 1968), an international logistics company, and a first venture into freelance work. Starting from a full audit of the old site, it rebuilds the information architecture and visual design across five service pages (air freight, sea freight, import, logistics, project cargo), the Taiwan and China office network, key Europe, US, and Japan trade lanes, partners, news, and a contact inquiry form. Built with Vue 3, Vite, and Vue Router, with vue-i18n for Traditional Chinese, English, and Simplified Chinese, and responsive on mobile and desktop. The card links to both the old and new sites for a direct before-and-after comparison; source code is private.',
    project39Client: 'Founder Cargo',

    project38Title: 'Bard Comics',
    project38Description:
      "🎨 A creative project turning classic Shakespeare literature into comics — on the belief that \"novel readership is declining, but the stories themselves deserve to be preserved\" — with its first work adapting Macbeth. At its core is an automated image-generation pipeline: storyboards are written in JSON, frames are generated via OpenAI's gpt-image-1, then Pillow lays out dialogue and composites full comic pages. It includes a prompt-hash-based smart cache — editing dialogue doesn't require regenerating images, saving cost — and maintains character consistency through fixed character-trait tokens in the prompts (such as the first witch's single eye). Built with Python.",

    project37Title: 'Yeshi Pinball',
    project37Description:
      "🎯 A Taiwan night-market-style pinball web game. Players hold the mouse or spacebar to charge power, launching a ball up the right-side rail and through a curved top track into the pin field — too little power and it slides back down, so nailing the launch strength is the fun. Each round has 10 balls, scoring by which bottom slot they land in. Built with the Phaser 3 game framework and the Matter physics engine for collision and dynamics, with all logic in a single HTML file — launch power, bounciness, pin density, ball count, and score layout are all tunable. No build step, just open and play, deployed on GitHub Pages.",

    project36Title: 'TempoKid Rhythm Trainer for Kids',
    project36Description:
      "🥁 A beat-stability training game designed for children, helping kids build a sense of musical rhythm through interactive practice. The gameplay is simple: pick a tempo (starting around 80 BPM is recommended), listen to a 4-beat intro, then tap along to the beat while the system gives real-time accuracy feedback — hit 80%+ accuracy and you can try a faster tempo. The name combines \"Tempo\" and \"Kid,\" pointing to its role as a rhythm-training tool for children. Built with pure front-end HTML + JavaScript, using the Web Audio API to generate beats and measure tap accuracy — no framework, no build step, a single HTML file that runs on mobile and tablet browsers, deployed on GitHub Pages.",

    project35Title: 'Lab Report Generator',
    project35Description:
      "🧪 A lightweight medical lab report generator — an internal tool built for a company's clinical testing department. Users can manually enter subject information and test data, or import directly by copy-pasting from Excel or a LIS system (tab/comma separated). The system automatically flags out-of-range values against reference intervals with color coding (abnormal in red with H/L prefixes, normal in blue), supports complex reference-interval formats (e.g., 150-400, Male: 4.20-6.20, <200, ≥13), skips interpretation for non-numeric results, and allows group headers to categorize items. A4 PDF reports are exported via the browser's print function. It emphasizes a pure front-end design — all data is processed locally, never uploaded or transmitted — balancing privacy and convenience. Built with pure Vanilla JavaScript + HTML5 + CSS3, zero external dependencies, deployed on GitHub Pages.",

    project34Title: 'CoinCare 3D Charity Coin Box',
    project34Description:
      "💛 A 3D web experience blending gameplay and charity — \"whether you aim well or not, every coin is an act of kindness.\" Players toss coins at a nurse character swinging 180° left and right: land in her cup to build a combo, or miss and drop into the heart-shaped donation box below (which still counts as a donation). After 5 coins fill the cup, the nurse tips it to give water to a bedridden patient, who sits up and recovers; each healed patient speeds up the nurse's swing, ramping up difficulty. The swing follows a sine-based speed curve (slow at the ends, fast in the middle) for natural rhythm and skill depth. Built with Three.js, all 3D scenery (nurse, sickbed, donation box, coins) is procedurally generated primitives with no external models, paired with WebAudio API sound effects. A mobile-first portrait layout supports touch, mouse, and keyboard input. Fully static and dependency-free, deployed on GitHub Pages.",

    project33Title: 'Guren Kenki - Dungeon Trials',
    project33Description:
      '⚔️ A 2D top-down action game in a single HTML file: guide a swordfighter through a dungeon. The focus is impact: hitstop freeze frames, screen shake, knockback, crit numbers, and sword effects, plus haptic feedback on Android. Combat features an auto-targeting three-hit combo, a dash with invincibility frames, and a time-stopping special called Blade of Light. Progression is roguelite: you keep your level on death, elites and bosses drop swords and armor, and bosses with distinct attack patterns appear every 5 and 10 floors. It supports a touch joystick and keyboard and scales to any screen. Everything is drawn in Canvas code with zero dependencies, all original fan-made art, deployed on GitHub Pages.',

    project32Title: 'Pickup Board',
    project32Description:
      "🚸 A family pickup/drop-off board for kids' summer camps and after-school activities — solving the problem of handoff info living only in parents' heads, so parents and grandparents can see at a glance who drops off, who picks up, when, and where. The Today view shows one card per child with activity time, location, driver, and notes; the Week view gives a full-week overview; one tap generates a plain-text LINE version (today / tomorrow / this week) to paste into the family group chat; the admin view supports weekly recurrence with start/end dates, one entry per camp session. Built with React 19 + Vite, data stored in localStorage with an isolated storage layer ready for a future shared backend, deployed on GitHub Pages.",

    project31Title: 'Lucky Draw',
    project31Description:
      "🎲 A simple, good-looking number draw web app: set a range between 1 and 24, hit the draw button, and a random number is picked with a rolling-number animation. Features a no-repeat mode — drawn numbers won't appear again, with a prompt and one-tap reset once the pool is exhausted — plus a history of numbers drawn this round. Mobile-first responsive design with large, one-hand-friendly buttons, automatically following the system light/dark theme. A single static index.html with inline CSS/JS — no framework, no build step — deployed on GitHub Pages.",

    project30Title: 'ParkFee Community Parking Manager',
    project30Description:
      "🅿️ A tool that turns a community's annual scooter-parking allocation into a reproducible, auditable process, born from the real rules of a residential underground parking lot. It covers the full loop of registration, lottery, space assignment, payment, and e-Tag list export: phased allocation guarantees one space per household, oversubscription goes to a public lottery with a waitlist, and a fixed random seed makes every draw reproducible for committee oversight. In-browser license plate recognition fills in plates at registration and checks patrol photos against the roster, and photos never leave the device. Version 1 stores only unit and plate numbers, no personal data. Built with Vue 3, Vite, and Tailwind, with no backend and CSV import and export, deployed on GitHub Pages.",

    project29Title: 'GreenKeeper Lawn Mower Simulator',
    project29Description:
      '🌱 A web-based simulator demonstrating robotic lawn mower path planning, inspired by the coverage problem of robot vacuum cleaners. Simulates a mower\'s movement across a square yard while tracking and visualizing coverage in real time — mowed grass fades in color, making algorithm efficiency immediately visible. Features multiple coverage algorithms to compare (random bounce, systematic scanning, etc.), obstacle configuration, and analysis tools for evaluating different path strategies. Built with pure HTML5 + CSS3 + JavaScript: zero dependencies, just open the page and run. Auto-deployed to GitHub Pages via GitHub Actions. A lightweight, interactive educational project showcasing practical applications of path planning algorithms.',

    project28Title: 'Lessons After School',
    project28Description:
      '💡 A content project capturing workplace observations and life lessons. Starting from everyday scenarios and contrasting them with recurring workplace problems, it extracts transferable principles. School teaches knowledge, but life\'s real lessons often only become clear once you step into the workplace — current essays include "Three Levels of Asking for Help," "Summarize Before Asking," and "Getting to the Point." Built with VitePress, written in Markdown, deployed on GitHub Pages. The project follows the principle of long-term accumulation and slow growth — not chasing quantity, only recording the things truly understood.',

    project27Title: 'CubeLab Rubik\'s Cube Lab',
    project27Description:
      '🧊 An interactive Rubik\'s cube playground built together with my kid — a code experiment we explore while playing. Features a rotatable 3D cube and a speedcubing timer, letting users experience cube turning directly in the browser. Built with pure HTML5 + CSS3 + JavaScript: zero dependencies, no build pipeline, just open the page and play. Auto-deployed to GitHub Pages via GitHub Actions, so every push goes live instantly. Designed as a parent-child learning project, it grows iteratively from basic UI to richer interaction logic — a continuously evolving coding playground and a record of growing together.',

    project26Title: 'RoboEye CNN Age & Gender Recognition',
    project26Description:
      'A course project applying convolutional neural networks (CNN) to robot vision research. Captures live webcam feeds in the browser for real-time face detection with age and gender prediction. Features three models with different accuracy/efficiency tradeoffs: Caffe (classic 2015 8-category classifier), MobileNetV2 + DEX (lightweight regression model for precise 0-100 age prediction), and InsightFace Buffalo_l (high-accuracy large model). All inference runs entirely client-side in the browser — no data uploaded to any server, ensuring privacy. Displays real-time performance metrics including FPS and detected face count.',

    project25Title: 'Perf-Toolkit Performance Management',
    project25Description:
      'A performance management system designed for 5-15 person IT teams, covering the complete workflow from data collection to report generation. Features four core modules: Assessment Framework (weighted scoring across five dimensions), Milestone Tracking (annual work plans and monthly progress monitoring), Attendance Analysis (HR CSV import and statistical analysis), and Report Generator (manager, public, and individual versions). The system emphasizes that tools don\'t make decisions but provide data for human judgment. Uses lightweight JSON/CSV storage architecture with zero deployment cost, supports gradual adoption of individual modules, and defaults to data anonymization for privacy. Developed using Spec-Driven Development (SDD) methodology combined with AI collaboration.',
    project25Company: 'Ta-An United',

    project24Title: 'iBeer Virtual Beer',
    project24Description:
      '🍺 Tilt your phone to drink! A fun interactive virtual beer app that uses your phone\'s gyroscope and orientation sensors to simulate a realistic beer-drinking experience. Simply tilt your phone to watch the beer flow with gravity and foam gradually decrease, creating an authentic interactive effect. Built with pure HTML5 technology, utilizing the Device Orientation API to read phone tilt angles, combined with smooth CSS3 animation effects. Perfect for parties or leisure moments, bringing joy to friends. Lightweight design with no installation required - just open the webpage and use.',

    project23Title: 'Finger Roulette',
    project23Description:
      'An interactive multi-touch game designed for group decision-making. Multiple people place their fingers on the screen simultaneously, and after a countdown, one finger is randomly selected as the "winner" — perfect for deciding who pays, who goes first, and more. Features multi-touch support with unique color effects for each finger. Adjustable countdown timer (1-5 seconds) with rotating scan beam and particle explosion animations. Supports device vibration feedback and automatic reset when all fingers leave the screen. Built with pure HTML/CSS/JavaScript using Canvas 2D graphics, Touch Events API, and Vibration API — no framework dependencies required.',

    project22Title: 'Fullscreen Marquee',
    project22Description:
      'A simple and fun fullscreen marquee application that scrolls text across the screen. Perfect for events, presentations, store announcements, and more. Features customizable text content, scroll speed, and color settings with an intuitive interface. Built with pure HTML/CSS/JavaScript without any framework dependencies, making it lightweight and fast. Responsive design ensures perfect display on all devices.',

    project21Title: 'Wish Pool',
    project21Description:
      'A coin-toss wishing platform - Make your project wishes come true and support others\' dreams. A community-driven wish-sharing application where users can post personal wishes, send support to others\' wishes, and share the joy of wish fulfillment. Features anonymous wishing with star-scattering animation effects creating a warm atmosphere. Built with modern tech stack: Vue 3 + TypeScript + Vite + Pinia + Tailwind CSS 4, providing a smooth user experience. Turn dreams into reality through community power, giving every wish a chance to come true.',

    project20Title: 'HomeCalc Mortgage Calculator',
    project20Description:
      'A comprehensive home buying assistant from down payment savings to mortgage management. Provides precise equal principal and interest repayment calculations that match bank estimates. Features multi-plan comparison, visual charts showing principal and interest trends, and payment progress tracking. Built with Vue.js 3 Composition API and Chart.js, offering responsive cross-device interface. All calculations performed locally to protect user privacy. Currently in MVP phase, focusing on architecture design, calculation logic, and basic interface implementation. Perfect for those planning home purchases, helping make informed financial decisions.',

    project19Title: 'ReadTrack Reading Tracker',
    project19Description:
      '📚 A personal site for reading notes and tracking growth, aiming for real change through steady reading and reflection. Each book gets a Markdown write-up; the home page shows summary cards searchable by title, tag, and content, filterable by rating and sortable by date or rating, and each note is rendered on the fly with marked.js. It now holds 12 notes on books such as Rich Dad Poor Dad, The 5AM Club, and The 4-Hour Workweek, and two practical pages grew out of them: a 20/20/20 morning routine and an IT-team Scrum adoption guide. Deliberately framework-free, it is plain HTML, CSS, and JavaScript, deployed to GitHub Pages by GitHub Actions on every push.',

    project18Title: 'HeartHero',
    project18Description:
      'Defeat monsters with your heartbeat! An innovative fitness app that combines heart rate monitoring with gamification. Using Bluetooth heart rate devices, it transforms your real-time heartbeat into gaming combat power - the higher your heart rate, the stronger your attacks, making exercise fun and motivating. Developed using Spec-Driven Development (SDD) methodology, currently in specification phase. Plans to build a cross-platform PWA using Vue.js + Web Bluetooth API, allowing users to achieve fitness goals while enjoying gameplay. Perfect for people who dislike exercise but love gaming, cultivating exercise habits through gamification.',

    project17Title: 'LiveSheet Real-time Collaborative Spreadsheet',
    project17Description:
      'A real-time collaborative spreadsheet system built with .NET 8 + SignalR + Vue.js, enabling team members to simultaneously edit shared worksheets with a Google Sheets-like experience but self-hosted. Utilizes SignalR for sub-second real-time synchronization, supporting 5-10 concurrent editors with a familiar spreadsheet interface and workflow. Backend powered by ASP.NET Core 8 and Entity Framework Core (DB First approach), with persistent data storage in SQL Server to prevent data loss. The project follows a phased development approach, currently in Phase 0 (specification complete) and moving toward MVP development.',
    project17Company: 'Ta-An United',

    project16Title: 'Kids Time Control',
    project16Description:
      'A digital health management system grounded in child developmental psychology, helping parents guide children to develop intrinsic motivation and self-discipline through establishing routines, environmental design, and natural consequences. Avoids gamification and reward mechanisms that can undermine intrinsic motivation. Based on AAP (American Academy of Pediatrics) and WHO (World Health Organization) guidelines, emphasizing warm companionship and positive communication to help children aged 4-12 establish healthy digital usage habits. Built with cross-platform architecture (Vue.js parent management + Flutter child interaction), providing time management, usage analytics, and educational content recommendations.',

    project15Title: 'Fast-Trivia',
    project15Description:
      'Fast-Trivia is an interactive trivia quiz game application offering diverse question challenges with instant feedback. The game features a clean and intuitive design suitable for players of all ages. Through engaging quiz formats, it enhances the joy and efficiency of knowledge learning, making it the perfect choice for educational entertainment.',

    project14Title: 'Automated Work Progress Scheduler',
    project14Description:
      "📊 A system that turns each day's Git commits into a work log automatically. Every morning at 7:05, Windows Task Scheduler runs a Python script that scans my own commits across company GitLab and personal project folders, writes the previous day's report in Markdown and JSON, merges it into the dataset, and commits and pushes to GitHub, which redeploys the site. The Vue 3 and Chart.js dashboard filters by date range and sorts commits into features, bug fixes, refactors, and more; projects are split into work and personal side projects, and the public page shows work projects only. Daily logs date back to May 2025 and feed straight into weekly reports, monthly reports, and performance reviews.",

    project13Title: 'FridgeMaster',
    project13Description:
      'FridgeMaster Web version is a food ingredient management platform that allows users to quickly input and manage fridge food information via computer. The system proactively reminds users before ingredients expire and provides clear inventory views, categorization, and filtering tools to help users reduce waste and plan meals.',

    project12Title: 'Pomodoro Focus Timer',
    project12Description:
      'A focus timer application based on the classic Pomodoro Technique, building upon others\' creative inspiration. The Pomodoro Technique is a time management method that uses 25-minute focused work sessions followed by 5-minute breaks to enhance productivity and concentration. The application provides a clean, intuitive countdown interface, serving as a practical tool for improving work and study efficiency.',

    project11Title: 'CyclePulse',
    project11Description:
      'CyclePulse is an intelligent web application designed specifically for spinning workouts, providing personalized timing, intensity monitoring, and multiple training modes. Optimized for mobile phones placed horizontally on spinning bike handlebars, creating a professional training experience for fitness enthusiasts. Features custom training plans, real-time data tracking, and progress analysis.',

    project8Title: 'United Official Website Refactoring',
    project8Description:
      'Comprehensive refactoring project for the official website of United Medical Laboratory, using modern web technologies to enhance website performance and user experience. Redesigned visual style and information architecture, optimized mobile browsing experience, integrated medical service displays and contact information management functions, providing a more professional and user-friendly online platform for medical testing services.',
    project8Company: 'Ta-An United',

    project7Title: 'UCL Cloud System Refactoring',
    project7Description:
      '🧪 A redesigned front-end prototype for UCL Cloud, built while working at Ta-An Medical Laboratory to show what a public-facing service could look like. Visitors can search nearby clinical laboratories by keyword, region, and test type, with results listing address, phone, opening hours, and available tests, plus a detail page for each lab. A Health Assistant takes blood pressure, heart rate, blood sugar, triglycerides, height, weight, and waist size and produces a health report covering BMI, blood pressure, blood sugar, and more. The member center plans separate sign-ups for the public and for laboratories. Built with Vue 3, TypeScript, and Vite, with Vue Router and Pinia, deployed on GitHub Pages.',
    project7Company: 'Ta-An United',
    project7Year: 'Enterprise Project',

    project6Title: 'Jiayi Creative Project',
    project6Description:
      '🎮 A collection of small games made with my eldest son Jiayi: he comes up with the ideas and gameplay, and Dad writes the code, in an ongoing parent-child project. It includes 2248 number linking, a wrap-around Snake, 2048, tic-tac-toe, and Flappy Dragon, plus two fuller titles. Whirlwind Duel is a two-player spinning-top battler with element and type counters and a launch mini-game that sets your spin speed, and two phones can battle online by sharing a 4-digit room code. Shiba Breakfast Shop is a Rhythm Heaven-style game where you flip egg crepes and shake iced milk tea on the beat, then spend earnings to upgrade the shop and attract regulars. The front end is plain HTML, CSS, and JavaScript; online play runs on Node.js and Socket.IO.',

    project5Title: 'Personal Portfolio',
    project5Description:
      "🌐 A personal résumé / portfolio site built with Vue 3 + Vue Router — the very site you are viewing. It includes Home, About, Experience, Portfolio, Leisure, and Contact pages, with dark/light theme switching and instant Chinese/English bilingual toggling. The portfolio page offers keyword search, category filtering, project archiving, and dynamic sorting/labeling by each repo's latest GitHub update time; it also integrates voice narration, an EmailJS contact form, PWA offline support, and full SEO (Open Graph, sitemap, prerendering). Responsive design adapts to mobile and desktop, auto-deployed via GitHub Pages.",

    project4Title: 'Bordeaux Community Website',
    project4Description:
      '🏠 A community management platform for the Bordeaux Le Fei Manor residential community, centered on an e-voting system that lets residents take part in decisions without attending in person. Votes move through upcoming, open, and closed states; ballots are anonymous, duplicate votes are blocked at the database level, and results update in real time as bar charts, pie charts, heat maps, and a by-floor breakdown. It also brings together committee member profiles, meeting minutes visible only to logged-in residents, community rules with a viewer for the Condominium Management Act, shared facilities, and a community timeline. Built with Vue 3, Vue Router, Vuex, and Bootstrap 5 on Supabase (PostgreSQL, Realtime, Auth, RLS), deployed on GitHub Pages.',

    project3Title: 'Exam Service Center',
    project3Description:
      '📝 An exam registration website built and maintained while working as a programmer at Chun Shin Limited (2012–2015). Test takers can create an account, browse upcoming sessions, and register online for the TOEIC Listening & Reading, Speaking & Writing, and Bridge tests, as well as TOEFL ITP and TOEFL Junior, with extra registration rounds for popular sessions. The site also integrates an online store for study materials and limited-time offers, sharing one checkout cart with exam registration, and after the test candidates can request score reports and certificates. Registration, payment, and score services all live on one platform, which still serves test takers today.',
    project3Company: 'Chun Shin Limited',
    project3Year: 'Previous Company Project',

    project2Title: 'Taipei Golf Association',
    project2Description:
      "⛳ The official website of the Taipei Golf Association, an early freelance project. Built around the association's tournament work, it has six sections: home, about, news, matches, photo album, and contact. The matches section gathers each tournament, such as the Taipei Zhongzheng Cup and Youth Cup championships and the city's national games team qualifiers, with rules, registered player lists, and results for each event, and last-minute notices like weather postponements are posted in the same place. The home page also curates outside golf news so members can follow the association in one place. The site is still live, and the association publishes new tournaments on it every year.",
    project2Client: 'Taipei Golf Association',
    project2Year: 'Freelance Project',

    project9Title: 'CharMon (字樂園)',
    project9Description:
      'Interactive Chinese learning application for children aged 4-12, combining Pokémon-themed teaching, stroke practice, and phonetic symbol learning. Features A4 printable worksheets and parental management functions. Through gamified learning, children can master Chinese fundamentals in an engaging and fun way.',

    project10Title: 'Water Tracker',
    project10Description:
      'A zero-pressure hydration tracking app designed for people who dont like drinking water. Target users are those who barely drink water, consuming less than 1000ml daily. Core concept: start small (250ml), soup, tea, coffee all count. Features include no-pressure reminders, celebrating small progress, and friendly encouragement to make drinking water easy and enjoyable.',

    // Contact Page
    contactPageTitle: 'Contact Me',
    contactPageSubtitle:
      'Welcome to discuss technology, job opportunities, or any interesting ideas',

    // Contact Methods
    lineContact: 'Line',
    lineContactDesc: 'Instant messaging',
    lineContactButton: 'WeChat Contact',

    phoneContact: 'Phone',
    phoneNumber: '+886 986 642 519',
    phoneCallButton: 'Call',

    facebookContact: 'Facebook',
    facebookContactDesc: 'Social media contact',
    facebookViewButton: 'View Profile',

    primaryEmail: 'Primary Email',
    primaryEmailAddress: 'joechiboo@gmail.com',
    sendEmailButton: 'Send Email',

    backupEmail: 'Backup Email',
    backupEmailAddress: 'stst1239joe@hotmail.com',

    wechatContact: 'WeChat',
    wechatContactDesc: 'Instant messaging',
    wechatContactButton: 'WeChat Contact',

    // Contact Form
    sendMessage: 'Send Message',
    formName: 'Name',
    formEmail: 'Email',
    formSubject: 'Subject',
    formMessage: 'Message',
    formNameRequired: 'Please enter your name',
    formEmailRequired: 'Please enter your email',
    formEmailInvalid: 'Please enter a valid email format',
    formSubjectRequired: 'Please enter a subject',
    formMessageRequired: 'Please enter a message',
    formMessageTooShort: 'Message must have at least 10 characters',
    sendingMessage: 'Sending...',
    sendMessageButton: 'Send Message',

    // Work Status
    workStatus: 'Work Status',
    currentStatus: 'Current Status: Available for freelance projects (free or paid)',
    projectInterests:
      'I am looking for new challenges and opportunities, especially interested in the following types of projects:',
    interestFrontend: 'Frontend development projects (Vue.js)',
    interestFullstack: 'Full-stack web application development',
    interestDotNet: '.NET MVC / .NET Core',
    interestInnovation: 'Innovative technology projects',
    interestConsulting: 'Technical consulting and guidance',
    responseTime: 'Response Time: Usually reply within 24 hours',

    // Location Information
    locationInfo: 'Location Information',
    locationTaiwan: 'Taiwan',
    locationDesc: 'Based in Taiwan, can accommodate different time zone work arrangements',
    timezone: 'Time Zone: UTC+8 (Taipei Time)',
    workingHours: 'Working Hours: Flexible arrangement, can accommodate team needs',
    remoteWork: 'Remote Work: Supports remote collaboration',
    bestContactTime: 'Best Contact Time',
    weekdays: 'Monday to Friday',
    weekdaysTime: '09:00 - 18:00',
    emergencyContact: 'Emergency Contact',
    emergencyTime: 'Anytime welcome',
  },
}

// 從 localStorage 獲取保存的語言設定
const initLanguage = () => {
  const savedLanguage = localStorage.getItem('language')
  if (savedLanguage && translations[savedLanguage]) {
    currentLanguage.value = savedLanguage
  } else {
    // 檢查瀏覽器語言偏好
    const browserLang = navigator.language.toLowerCase()
    currentLanguage.value = browserLang.startsWith('zh') ? 'zh' : 'en'
  }
}

// 切換語言
const toggleLanguage = () => {
  currentLanguage.value = currentLanguage.value === 'zh' ? 'en' : 'zh'
}

// 獲取翻譯文本
const t = (key) => {
  return translations[currentLanguage.value]?.[key] || key
}

// 監聽語言變化並保存到 localStorage
watch(currentLanguage, (newValue) => {
  localStorage.setItem('language', newValue)
})

export function useLanguage() {
  return {
    currentLanguage,
    toggleLanguage,
    initLanguage,
    t,
    translations,
  }
}
