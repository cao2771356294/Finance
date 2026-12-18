(() => {
  "use strict";

  const NVSTLY_REPO = "nvstly/icons";
  const GLOBAL_REPO = "wenjinliuu/global-stock-logos";
  const DEFAULT_BRANCH = "main";
  const PAGE_SIZE = 72;

  const STORAGE_KEYS = {
    theme: "nvstly_explorer_theme",
    favorites: "nvstly_explorer_favorites",
    cdn: "nvstly_explorer_cdn_v2",
    bgMode: "nvstly_explorer_bg",
    density: "nvstly_explorer_density",
    cachedNvstly: "nvstly_explorer_live_index"
  };

  // Traditional -> Simplified Chinese map for HK / Taiwan financial search
  const T2S_TRAD =
    "萬與專業叢東絲兩嚴喪個豐臨為麗舉麼義烏樂喬習鄉書買亂爭於虧雲亞產親億僅從侖倉儀們價眾優會傘偉傳傷倫偽佇體餘佛作傭併來例供依俠侶側偵偶偷備傢傑儲兒兌黨蘭關興茲養內冊寫軍農冠沖決況凍淨涼凌減幾鳳憑凱擊函鑿劉則剛創刪別判利刮制刷劑劍剝劇勸辦務動勵勁勞勢勳勻匯匱區醫華協單賣衛卻廠廳歷厲壓厭廁廂廈廚參雙發變敘疊葉號司嘆籲合吉後向嚇呂嗎噸聽啟吳吸吹呆員嗆嗚響啞嘓國圖團圓園圍聖場塊堅壇壩壞壟壘墾壁壯壽夠夢夥夾奪奮獎奧婦媽孫學寧實審寬寶寵將專尊尋對導爾塵尚嘗層屬崗島峽峰崇嶺嶽嶢巡帥師帳帶幀幫幣幹並廣莊慶廬庫應底店廟廢開異棄張強彈歸當錄彥彩徹徑復微德憶志忘忙忠快念忽懷態惱愛憂憑憲懇懶懸戲戰戶房拋承技抑抓投抗折搶護報擔擬擁擇擊擋操據擠擦擱擴擺攀改攻放政故效敘教敏救敗數整敵斂斷曠暢暫會服朗望朝術機殺雜權條楊傑極構槍楓樞標樣樹橋檔檢欄歡歐欲欺款歌歷歸歲殘殼毀畢氣氫氧漢潔濟濕濱灘燈靈災煙燒營燦爐焦熱燃爺牆版牌牽犧狀猶獨獄獅獸獻玄率環現璽理球瓊電畫疇疊療監盤盡睜瞞瞧礦碼磚礎礙社禮禱祿禍禦離種積稱移稅穩窮竊競筆築簽簡籌籃籍粉糧粵精緊約級紀純綱納縱紛紙紋紡線練組細織終紹經結繞繪給絡絕統絳絹綁綜綠維綿網羅罰罷罵羈義群羥聯聰聲職聽肅膚腸腫腦腳脫臉騰艦艙藝節範榮藥藍藏處蟲融衛補裝製複襲見觀規視覽覺計訂認討讓議訊記講許論設訪證評識訴詞譯試詩誠話誕詢該詳語誤說請諸諾讀調談誼謀謂謝謠謹譜警護譽變貝貞負財貢貧貨販貪貫責貯貴貸費貼賀資賈賄賃賂賑賒賦賭贖賞賜賠賴賺賽贊贈贏趕趨躍車軌軒轉輪軟轟輕載較輔輛輩輝輯輸轄輿辭農運近遠違連遲適選遺遼邁還這進達遙鄰鄭酒醫醬釋重野量針釘釣鈣鈍鈔鐘鈉鋼欽鈞鉤鈕鈺錢鉗鑽鐵鈴鉑鉛鉚銅鋁銘銀鑄鋪鏈銷鎖鍋鋒錯錫鑼錦鍵鍾鎮鏡長門閃閉問閏閒間悶閘鬧聞閥閣閱閹閻閾闊隊陽陰陣階際陸陳險隨隱隸隻雋難霧露霸靈靜韋韓頁頂頃項順須頑顧頓頒頌預領頗頸頻顆題額顏願類顯風飄飛飯飲飾飽飼餅養餌餐館馬馳驅駁駐駕駿騎驗騙騷驟骨體髮鬆鬥鬧鬱魚魯鮮鯨鳥鳳鳴鴻鵝鷹麥麵黃點齊齋齒齡龍龜";
  const T2S_SIMP =
    "万与专业丛东丝两严丧个丰临为丽举么义乌乐乔习乡书买乱争于亏云亚产亲亿仅从仑仓仪们价众优会伞伟传伤伦伪伫体余佛作佣并来例供依侠侣侧侦偶偷备家杰储儿兑党兰关兴兹养内册写军农冠冲决况冻净凉凌减几凤凭凯击函凿刘则刚创删别判利刮制刷剂剑剥剧劝办务动励劲劳势勋匀汇匮区医华协单卖卫却厂厅历厉压厌厕厢厦厨参双发变叙叠叶号司叹吁合吉后向吓吕吗吨听启吴吸吹呆员呛呜响哑啯国图团圆园围圣场块坚坛坝坏垄垒垦壁壮寿够梦伙夹夺奋奖奥妇妈孙学宁实审宽宝宠将专尊寻对导尔尘尚尝层属岗岛峡峰崇岭岳峣巡帅师帐带帧帮币干并广庄庆庐库应底店庙废开异弃张强弹归当录彦彩彻径复微德忆志忘忙忠快念忽怀态恼爱忧凭宪恳懒悬戏战户房抛承技抑抓投抗折抢护报担拟拥择击挡操据挤擦搁扩摆攀改攻放政故效叙教敏救败数整敌敛断旷畅暂会服朗望朝术机杀杂权条杨杰极构枪枫枢标样树桥档检栏欢欧欲欺款歌历归岁残壳毁毕气氢氧汉洁济湿滨滩灯灵灾烟烧营灿炉焦热燃爷墙版牌牵牺状犹独狱狮兽献玄率环现玺理球琼电画畴叠疗监盘尽睁瞒瞧矿码砖础碍社礼祷禄祸御离种积称移税稳穷窃竞笔筑签简筹篮籍粉粮粤精紧约级纪纯纲纳纵纷纸纹纺线练组细织终绍经结绕绘给络绝统绛绢绑综绿维绵网罗罚罢骂羁义群羟联聪声职听肃肤肠肿脑脚脱脸腾舰舱艺节范荣药蓝藏处虫融卫补装制复袭见观规视览觉计订认讨让议讯记讲许论设访证评识诉词译试诗诚话诞询该详语误说请诸诺读调谈谊谋谓谢谣谨谱警护誉变贝贞负财贡贫货贩贪贯责贮贵贷费贴贺资贾贿赁赂赈赊赋赌赎赏赐赔赖赚赛赞赠赢赶趋跃车轨轩转轮软轰轻载较辅辆辈辉辑输辖舆辞农运近远违连迟适选遗辽迈还这进达遥邻郑酒医酱释重野量针钉钓钙钝钞钟钠钢钦钧钩钮钰钱钳钻铁铃铂铅铆铜铝铭银铸铺链销锁锅锋错锡锣锦键钟镇镜长门闪闭问闰闲间闷闸闹闻阀阁阅阉阎阈值阔队阳阴阵阶际陆陈险随隐隶只隽难雾露霸灵静韦韩页顶顷项顺须顽顾顿颁颂预领颇颈频颗题额颜愿类显风飘飞饭饮饰饱饲饼养饵餐馆马驰驱驳驻驾骏骑验骗骚骤骨体发松斗闹郁鱼鲁鲜鲸鸟凤鸣鸿鹅鹰麦面黄点齐斋齿龄龙龟";

  const T2S_MAP = new Map();
  for (let i = 0; i < Math.min(T2S_TRAD.length, T2S_SIMP.length); i++) {
    if (T2S_TRAD[i] !== T2S_SIMP[i]) T2S_MAP.set(T2S_TRAD[i], T2S_SIMP[i]);
  }
  Object.entries({
    "騰": "腾", "訊": "讯", "團": "团", "亞": "亚", "實": "实", "業": "业", "銀": "银",
    "醫": "医", "藥": "药", "車": "车", "電": "电", "網": "网", "國": "国", "華": "华",
    "聯": "联", "龍": "龙", "創": "创", "達": "达", "豐": "丰", "匯": "汇", "廣": "广",
    "東": "东", "萬": "万", "億": "亿", "產": "产", "資": "资", "寶": "宝", "樂": "乐",
    "長": "长", "農": "农", "鐵": "铁", "銅": "铜", "鋁": "铝", "礦": "矿", "鋼": "钢",
    "積": "积", "臺": "台", "灣": "湾", "鴻": "鸿", "緯": "纬", "碩": "硕", "發": "发",
    "運": "运", "郵": "邮", "儲": "储", "險": "险", "證": "证", "雙": "双", "環": "环",
    "藍": "蓝", "綠": "绿", "紅": "红", "黃": "黄", "買": "买", "賣": "卖", "開": "开",
    "關": "关", "門": "门", "問": "问", "間": "间", "點": "点", "線": "线", "數": "数",
    "據": "据", "軟": "软", "機": "机", "構": "构", "標": "标", "準": "准", "權": "权",
    "條": "条", "來": "来", "氣": "气"
  }).forEach(([t, s]) => T2S_MAP.set(t, s));

  function normalizeText(str) {
    if (!str) return "";
    let out = "";
    const lower = str.toLowerCase();
    for (let i = 0; i < lower.length; i++) {
      const ch = lower[i];
      out += T2S_MAP.get(ch) || ch;
    }
    return out;
  }

  const CATEGORY_META = {
    us: { label: "美股", short: "STOCK", badgeClass: "cat-us" },
    hongkong: { label: "港股", short: "HKEX", badgeClass: "cat-hongkong" },
    china: { label: "A股", short: "A股", badgeClass: "cat-china" },
    world: { label: "全球", short: "GLOBAL", badgeClass: "cat-world" },
    crypto: { label: "加密货币", short: "CRYPTO", badgeClass: "cat-crypto" },
    exchange: { label: "交易所", short: "EXCH", badgeClass: "cat-exchange" },
    forex: { label: "外汇 & 贵金属", short: "FOREX", badgeClass: "cat-forex" }
  };

  const WORLD_MARKETS = {
    taiwan: { label: "台股 TW", short: "TW" },
    japan: { label: "日股 JP", short: "JP" },
    korea: { label: "韩股 KR", short: "KR" },
    uk: { label: "英股 UK", short: "UK" },
    germany: { label: "德股 DE", short: "DE" },
    france: { label: "法股 FR", short: "FR" },
    australia: { label: "澳股 AU", short: "AU" },
    canada: { label: "加股 CA", short: "CA" },
    singapore: { label: "新加坡 SG", short: "SG" },
    in: { label: "印度 IN", short: "IN" },
    switzerland: { label: "瑞士 CH", short: "CH" },
    sweden: { label: "瑞典 SE", short: "SE" },
    italy: { label: "意股 IT", short: "IT" },
    spain: { label: "西股 ES", short: "ES" },
    netherlands: { label: "荷兰 NL", short: "NL" },
    finland: { label: "芬兰 FI", short: "FI" },
    denmark: { label: "丹麦 DK", short: "DK" },
    brand: { label: "科技品牌", short: "BRAND" }
  };

  // Keep landing order identical to the clean dark-theme NVSTly showcase
  const LANDING_ORDER = [
    "crypto:BTC", "crypto:ETH", "crypto:SOL", "crypto:USDT", "crypto:BNB", "crypto:XRP", "crypto:DOGE", "crypto:USDC",
    "us:NVDA", "us:AAPL", "us:TSLA", "us:MSFT", "us:GOOGL", "us:AMZN", "us:META", "us:TSM",
    "us:AMD", "us:AVGO", "us:NFLX", "us:PLTR", "us:COIN", "us:MSTR", "us:BABA",
    "exchange:binance", "exchange:okx", "exchange:bybit", "exchange:coinbase", "exchange:bitget", "exchange:kraken", "exchange:gate.io",
    "forex:USD", "forex:EUR", "forex:GBP", "forex:JPY", "forex:HKD", "forex:XAU", "forex:XAG", "forex:CHF",
    "hongkong:1810", "hongkong:700", "hongkong:9988", "hongkong:3690", "hongkong:1211", "hongkong:981", "hongkong:9992", "hongkong:1024",
    "china:600519", "china:300750", "china:002594", "china:601318", "china:600036",
    "crypto:ADA", "crypto:AVAX", "crypto:SUI", "crypto:TON", "crypto:LINK", "crypto:UNI", "crypto:AAVE", "crypto:PEPE", "crypto:ARB", "crypto:OP"
  ];

  const HK_CN_RANK = [
    "hongkong:1810", "hongkong:700", "hongkong:9988", "hongkong:3690", "hongkong:1211",
    "hongkong:981", "hongkong:9992", "hongkong:1024", "hongkong:941", "hongkong:388",
    "hongkong:2318", "hongkong:1299", "hongkong:9633", "hongkong:9618", "hongkong:9999",
    "hongkong:9888", "hongkong:2015", "hongkong:9868", "hongkong:9866", "hongkong:9961",
    "hongkong:9626", "hongkong:5", "hongkong:883", "hongkong:1398", "hongkong:939",
    "hongkong:3968", "hongkong:2020", "hongkong:992", "hongkong:175", "hongkong:2269",
    "hongkong:2899", "hongkong:2800", "hongkong:3033",
    "china:600519", "china:300750", "china:002594", "china:601318", "china:600036",
    "china:601398", "china:600900", "china:000858", "china:601899", "china:000333",
    "china:600276", "china:688981", "china:000001", "china:601857", "china:600030",
    "china:300059", "china:510300", "china:588000",
    "taiwan:2330", "taiwan:2317", "taiwan:2454", "japan:7203", "japan:6758", "japan:7974",
    "korea:005930", "korea:000660"
  ];

  const LANDING_RANK = new Map();
  LANDING_ORDER.forEach((k, i) => LANDING_RANK.set(k, i));
  HK_CN_RANK.forEach((k, i) => {
    if (!LANDING_RANK.has(k)) LANDING_RANK.set(k, 120 + i);
  });

  const state = {
    nvstlyBranch: DEFAULT_BRANCH,
    nvstlyCommit: "",
    globalUpdatedAt: "",
    mergedDupCount: 0,
    sourceLabel: "内置全量去重索引",
    allIcons: [],
    filteredIcons: [],
    renderedCount: 0,
    category: "all",
    submarket: "all",
    query: "",
    letter: "",
    sort: "popular",
    cdn: localStorage.getItem(STORAGE_KEYS.cdn) || "auto",
    bgMode: localStorage.getItem(STORAGE_KEYS.bgMode) || "dark",
    density: localStorage.getItem(STORAGE_KEYS.density) || "comfortable",
    favorites: loadFavorites(),
    modalIndex: -1,
    modalVariantIdx: 0,
    modalBg: "dark",
    modalSize: 160,
    exportFormat: "urls"
  };

  // DOM References
  const $ = (id) => document.getElementById(id);
  const els = {
    brandReset: $("brandReset"),
    syncBtn: $("syncBtn"),
    themeToggle: $("themeToggle"),
    repoStatusText: $("repoStatusText"),
    statTotal: $("statTotal"),
    statStocks: $("statStocks"),
    statCrypto: $("statCrypto"),
    statOther: $("statOther"),
    searchInput: $("searchInput"),
    searchClear: $("searchClear"),
    sortSelect: $("sortSelect"),
    cdnSelect: $("cdnSelect"),
    bgModeGroup: $("bgModeGroup"),
    densityGroup: $("densityGroup"),
    submarketBar: $("submarketBar"),
    alphaBar: $("alphaBar"),
    resultsSummary: $("resultsSummary"),
    exportFavBtn: $("exportFavBtn"),
    clearFavBtn: $("clearFavBtn"),
    resetFiltersBtn: $("resetFiltersBtn"),
    iconGrid: $("iconGrid"),
    emptyState: $("emptyState"),
    emptyTitle: $("emptyTitle"),
    emptyDesc: $("emptyDesc"),
    emptyResetBtn: $("emptyResetBtn"),
    loadMoreWrap: $("loadMoreWrap"),
    scrollSentinel: $("scrollSentinel"),
    loadMoreBtn: $("loadMoreBtn"),
    footerIndexTime: $("footerIndexTime"),
    backToTop: $("backToTop"),
    toastContainer: $("toastContainer"),
    // Inspector Modal
    inspectorModal: $("inspectorModal"),
    modalCatBadge: $("modalCatBadge"),
    modalTitle: $("modalTitle"),
    modalAlias: $("modalAlias"),
    modalVariantGroup: $("modalVariantGroup"),
    modalPrevBtn: $("modalPrevBtn"),
    modalNextBtn: $("modalNextBtn"),
    modalFavBtn: $("modalFavBtn"),
    modalCloseBtn: $("modalCloseBtn"),
    modalStage: $("modalStage"),
    modalImg: $("modalImg"),
    modalDimensions: $("modalDimensions"),
    modalBgGroup: $("modalBgGroup"),
    modalSizeGroup: $("modalSizeGroup"),
    modalDownloadBtn: $("modalDownloadBtn"),
    modalGithubLink: $("modalGithubLink"),
    codeRawLabel: $("codeRawLabel"),
    codeJsdelivrLabel: $("codeJsdelivrLabel"),
    codeRaw: $("codeRaw"),
    codeJsdelivr: $("codeJsdelivr"),
    codeHtml: $("codeHtml"),
    codeMd: $("codeMd"),
    codeCss: $("codeCss"),
    modalPathNote: $("modalPathNote"),
    // Export Modal
    exportModal: $("exportModal"),
    exportCloseBtn: $("exportCloseBtn"),
    exportFormatGroup: $("exportFormatGroup"),
    exportTextarea: $("exportTextarea"),
    exportCopyBtn: $("exportCopyBtn"),
    exportDownloadBtn: $("exportDownloadBtn")
  };

  function loadFavorites() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.favorites);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify([...state.favorites]));
    } catch {
      // Ignore storage quota errors
    }
  }

  function encodeSeg(str) {
    return encodeURIComponent(str);
  }

  // Variant URL helpers
  function getVariantRawUrl(v) {
    if (v.source === "custom") {
      const rel = `custom_icons/${encodeSeg(v.file)}`;
      try {
        return new URL(rel, window.location.href).href;
      } catch {
        return rel;
      }
    }
    if (v.source === "global") {
      return `https://raw.githubusercontent.com/${GLOBAL_REPO}/main/logos/${v.market}/${encodeSeg(v.file)}`;
    }
    return `https://raw.githubusercontent.com/${NVSTLY_REPO}/${state.nvstlyBranch}/${v.folder}/${encodeSeg(v.file)}`;
  }

  function getVariantJsdelivrUrl(v) {
    if (v.source === "custom") return `custom_icons/${encodeSeg(v.file)}`;
    if (v.source === "global") {
      return `https://cdn.jsdelivr.net/gh/${GLOBAL_REPO}@main/logos/${v.market}/${encodeSeg(v.file)}`;
    }
    return `https://cdn.jsdelivr.net/gh/${NVSTLY_REPO}@${state.nvstlyBranch}/${v.folder}/${encodeSeg(v.file)}`;
  }

  function getVariantActiveUrl(v) {
    if (v.source === "custom") return `custom_icons/${encodeSeg(v.file)}`;
    if (state.cdn === "jsdelivr") return getVariantJsdelivrUrl(v);
    if (state.cdn === "raw") return getVariantRawUrl(v);
    return v.source === "global" ? getVariantJsdelivrUrl(v) : getVariantRawUrl(v);
  }

  function getVariantCopyUrl(v) {
    if (v.source === "custom") return getVariantRawUrl(v);
    return getVariantActiveUrl(v);
  }

  function getVariantFallbackUrl(v) {
    if (v.source === "custom") return `custom_icons/${encodeSeg(v.file)}`;
    const primary = getVariantActiveUrl(v);
    const raw = getVariantRawUrl(v);
    return primary === raw ? getVariantJsdelivrUrl(v) : raw;
  }

  function getVariantGithubUrl(v) {
    if (v.source === "custom") return `custom_icons/${encodeSeg(v.file)}`;
    if (v.source === "global") {
      return `https://github.com/${GLOBAL_REPO}/blob/main/logos/${v.market}/${encodeSeg(v.file)}`;
    }
    return `https://github.com/${NVSTLY_REPO}/blob/${state.nvstlyBranch}/${v.folder}/${encodeSeg(v.file)}`;
  }

  function formatCompanyTitle(raw) {
    if (!raw) return "";
    if (raw === raw.toUpperCase() && /[A-Z]{3}/.test(raw)) {
      return raw
        .toLowerCase()
        .replace(/\b([a-z])/g, (m) => m.toUpperCase())
        .replace(/\b(Inc|Corp|Ltd|Plc|Llc|Lp|Co|Nv|Sa|Se|Ag|Ab|Holdings|Group|Bancorp|Financial)\b/gi, (w) => {
          const upper = w.toUpperCase();
          if (["LLC", "LP", "NV", "SA", "SE", "AG", "AB"].includes(upper)) return upper;
          return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
        });
    }
    return raw;
  }

  function stripExtension(filename) {
    return filename.replace(/\.[^.]+$/, "");
  }

  /* ========================================================================
     Smart Deduplicated Multi-Source Builder
     - Merges overlapping US stocks (3,443) & Crypto (402) into 1 clean card
     - Prefers transparent dark-theme NVSTly PNG as default preview
     - Keeps Global SVG as instant 2nd variant inside Inspector Modal
     ======================================================================== */
  function buildAllIcons(nvstlyData, globalTsv, globalMeta, globalFeatured) {
    const aliases = window.NVSTLY_ALIASES || {};
    const tickerNames = window.NVSTLY_TICKER_NAMES || {};
    const customList = Array.isArray(window.NVSTLY_CUSTOM_ICONS) ? window.NVSTLY_CUSTOM_ICONS : [];

    const featuredRank = new Map();
    if (Array.isArray(globalFeatured)) {
      globalFeatured.forEach((f, idx) => {
        if (f && f.market && f.symbol) featuredRank.set(`${f.market}:${f.symbol}`, 220 + idx);
      });
    }
    if (globalMeta && Array.isArray(globalMeta.cryptoOrder)) {
      globalMeta.cryptoOrder.forEach((k, idx) => {
        const parts = k.split("/");
        if (parts.length === 2) featuredRank.set(`${parts[0]}:${parts[1]}`, 140 + idx);
      });
    }
    if (globalMeta && Array.isArray(globalMeta.etfOrder)) {
      globalMeta.etfOrder.forEach((k, idx) => {
        const parts = k.split("/");
        if (parts.length === 2) featuredRank.set(`${parts[0]}:${parts[1]}`, 190 + idx);
      });
    }

    const list = [];
    // Lookup maps for deduplication (keyed by upper symbol for US & Crypto, and base code for HKEX)
    const usBySymbol = new Map();
    const cryptoBySymbol = new Map();
    const hkByCode = new Map();
    const pendingHkRmb = [];
    let mergedCount = 0;

    // 1. Add nvstly/icons first (primary transparent dark-theme PNGs)
    if (nvstlyData && nvstlyData.categories) {
      const nvCats = [
        { key: "ticker", cat: "us", folder: "ticker_icons", badge: "STOCK", badgeClass: "cat-us" },
        { key: "crypto", cat: "crypto", folder: "crypto_icons", badge: "CRYPTO", badgeClass: "cat-crypto" },
        { key: "exchange", cat: "exchange", folder: "exchange_icons", badge: "EXCH", badgeClass: "cat-exchange" },
        { key: "forex", cat: "forex", folder: "forex_icons", badge: "FOREX", badgeClass: "cat-forex" }
      ];

      nvCats.forEach(({ key, cat, folder, badge, badgeClass }) => {
        const files = Array.isArray(nvstlyData.categories[key]) ? nvstlyData.categories[key] : [];
        const catAliases = aliases[key] || {};

        for (let i = 0; i < files.length; i++) {
          const file = files[i];
          const symbol = stripExtension(file);
          const symUpper = symbol.toUpperCase();
          const rankKey = `${cat}:${symbol}`;
          const id = `${cat}:${symbol}`;
          const manualAlias = catAliases[symbol] || "";
          const secName = key === "ticker" ? formatCompanyTitle(tickerNames[symUpper] || "") : "";
          const alias = manualAlias || secName;
          const extra = manualAlias && secName ? ` ${secName}` : "";
          const firstChar = symbol.charAt(0).toUpperCase();
          const letterBucket = /^[A-Z]$/.test(firstChar) ? firstChar : "0-9";
          const rank = LANDING_RANK.has(rankKey)
            ? LANDING_RANK.get(rankKey)
            : manualAlias
              ? 650 + i
              : secName
                ? 5000 + i
                : 15000 + i;

          const record = {
            id,
            category: cat,
            market: cat === "us" ? "us" : cat,
            symbol,
            displaySymbol: symbol,
            symbolLower: symbol.toLowerCase(),
            rawSymLower: symbol.toLowerCase(),
            alias,
            aliasNorm: normalizeText(`${alias}${extra}`),
            searchKey: normalizeText(`${symbol} ${alias}${extra} ${cat} png`),
            badgeText: badge,
            badgeClass,
            letterBucket,
            rank,
            variants: [
              {
                source: "nvstly",
                label: "透明 PNG",
                ext: "PNG",
                folder,
                market: cat,
                file
              }
            ]
          };

          list.push(record);
          if (cat === "us") usBySymbol.set(symUpper, record);
          else if (cat === "crypto") cryptoBySymbol.set(symUpper, record);
        }
      });

      state.nvstlyBranch = nvstlyData.branch || DEFAULT_BRANCH;
      state.nvstlyCommit = nvstlyData.commit || "";
    }

    // 2. Merge or add wenjinliuu/global-stock-logos (40,912 SVGs)
    if (typeof globalTsv === "string" && globalTsv.length > 0) {
      const lines = globalTsv.split("\n");
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (!line) continue;
        const parts = line.split("\t");
        if (parts.length < 3) continue;
        const market = parts[0];
        const rawSym = parts[1];
        const ext = (parts[2] || "svg").toLowerCase();
        const exchange = parts[3] || "";
        const zh = parts[4] || "";
        const en = parts[5] || "";
        const asset = parts[6] || "stock";

        if (!market || !rawSym || market === "market") continue;

        const symUpper = rawSym.toUpperCase();
        const file = `${rawSym}.${ext}`;
        const svgVariant = {
          source: "global",
          label: "矢量 SVG",
          ext: ext.toUpperCase(),
          market,
          file
        };

        // Smart Deduplication for US stocks & Crypto already in nvstly/icons
        let existing =
          market === "us"
            ? usBySymbol.get(symUpper) || usBySymbol.get(symUpper.replace(/\./g, "-"))
            : market === "crypto"
              ? cryptoBySymbol.get(symUpper)
              : null;

        // Also match US preferred dash-stripped edge case (e.g., CTA-A <-> CTAA)
        if (!existing && market === "us" && /^[A-Z]+$/.test(symUpper)) {
          for (const [nvSym, nvRec] of usBySymbol.entries()) {
            if (nvSym.includes("-") && nvSym.replace(/-/g, "") === symUpper) {
              existing = nvRec;
              break;
            }
          }
        }

        if (existing) {
          existing.variants.push(svgVariant);
          mergedCount++;
          // For crypto aliases curated specifically in aliases.js, keep our clear disambiguation
          const gAlias = zh && en ? `${zh} · ${en}` : zh || en;
          if (!existing.alias && gAlias) {
            existing.alias = gAlias;
          }
          if (gAlias) {
            const normGAlias = normalizeText(gAlias);
            if (!existing.aliasNorm.includes(normGAlias)) {
              existing.aliasNorm = `${existing.aliasNorm} ${normGAlias}`.trim();
              existing.searchKey = `${existing.searchKey} ${normGAlias} svg`;
            }
          }
          continue;
        }

        // Defer HKEX 8xxxx RMB dual-counter (-R / -WR / -SWR) entries so we can merge them cleanly
        if (market === "hongkong" && /^8\d{4}$/.test(rawSym) && /-(?:R|WR|SWR)$/i.test(zh)) {
          pendingHkRmb.push({ rawSym, ext, exchange, zh, en, svgVariant, rowIdx: i });
          continue;
        }

        // Non-overlapping entry (HK, A-share, World, extra US stocks, extra Crypto)
        let cat = "world";
        let badgeText = WORLD_MARKETS[market]?.short || market.toUpperCase();
        let badgeClass = "cat-world";
        let displaySymbol = rawSym;
        let extraCodes = "";

        if (market === "hongkong") {
          cat = "hongkong";
          badgeText = "HKEX";
          badgeClass = "cat-hongkong";
          if (/^\d+$/.test(rawSym)) {
            const p4 = rawSym.padStart(4, "0");
            const p5 = rawSym.padStart(5, "0");
            displaySymbol = `${p4}.HK`;
            extraCodes = ` ${p4} ${p5} ${p4}.hk ${p5}.hk 港股`;
          } else {
            displaySymbol = `${rawSym}.HK`;
            extraCodes = " 港股";
          }
        } else if (market === "china") {
          cat = "china";
          const suffix = exchange === "SSE" ? "SH" : exchange === "SZSE" ? "SZ" : "";
          badgeText = exchange || "A股";
          badgeClass = "cat-china";
          displaySymbol = suffix ? `${rawSym}.${suffix}` : rawSym;
          extraCodes = suffix
            ? ` ${rawSym} ${rawSym}.${suffix.toLowerCase()} ${suffix.toLowerCase()}${rawSym}${suffix === "SH" ? ` ${rawSym}.ss` : ""} ${exchange} a股`
            : ` ${exchange} a股`;
        } else if (market === "us") {
          cat = "us";
          badgeText = asset === "etf" ? "ETF" : "STOCK";
          badgeClass = "cat-us";
          if (rawSym.includes(".")) {
            extraCodes = ` ${rawSym.replace(/\./g, "-")} ${rawSym.replace(/\./g, "")}`;
          }
        } else if (market === "crypto") {
          cat = "crypto";
          badgeText = "CRYPTO";
          badgeClass = "cat-crypto";
        } else if (market === "taiwan") {
          badgeText = "TW";
          displaySymbol = `${rawSym}.TW`;
          extraCodes = ` ${rawSym} ${rawSym}.tw 台股`;
        }

        const rankKey = `${market}:${rawSym}`;
        const manualCryptoAlias = market === "crypto" && aliases.crypto ? aliases.crypto[symUpper] || "" : "";
        const gAlias = zh && en ? `${zh} · ${en}` : zh || en;
        const alias = manualCryptoAlias || gAlias;
        const extraAlias = manualCryptoAlias && gAlias ? ` ${gAlias}` : "";
        const firstChar = displaySymbol.charAt(0).toUpperCase();
        const letterBucket = /^[A-Z]$/.test(firstChar) ? firstChar : "0-9";

        let rank = 20000 + i;
        if (LANDING_RANK.has(rankKey)) {
          rank = LANDING_RANK.get(rankKey);
        } else if (featuredRank.has(rankKey)) {
          rank = featuredRank.get(rankKey);
        } else if (zh) {
          rank = 8000 + i;
        }

        const normAlias = normalizeText(`${alias}${extraAlias}`);

        const rec = {
          id: `${market}:${rawSym}`,
          category: cat,
          market,
          symbol: rawSym,
          displaySymbol,
          symbolLower: displaySymbol.toLowerCase(),
          rawSymLower: rawSym.toLowerCase(),
          alias,
          aliasNorm: normAlias,
          searchKey: normalizeText(`${rawSym} ${displaySymbol}${extraCodes} ${alias}${extraAlias} ${market} ${exchange} svg`),
          badgeText,
          badgeClass,
          letterBucket,
          rank,
          variants: [svgVariant]
        };

        list.push(rec);
        if (market === "hongkong") hkByCode.set(rawSym, rec);
      }

      // Resolve deferred HKEX 8xxxx RMB dual-counters: merge ONLY when base HKD ticker exists & matches same issuer
      for (let i = 0; i < pendingHkRmb.length; i++) {
        const item = pendingHkRmb[i];
        const baseCode = String(parseInt(item.rawSym.slice(1), 10));
        const baseRec = hkByCode.get(baseCode);
        const rmbPrefix = normalizeText(item.zh.replace(/-(?:R|WR|SWR)$/i, "")).slice(0, 2);
        const baseMatchesIssuer = baseRec && rmbPrefix && baseRec.aliasNorm.includes(rmbPrefix);

        if (baseMatchesIssuer) {
          baseRec.rmbCounter = `${item.rawSym}.HK`;
          baseRec.searchKey += ` ${item.rawSym} ${item.rawSym}.hk ${normalizeText(item.zh)}`;
          mergedCount++;
        } else {
          // Independent RMB security (e.g., RMB treasury bond 86618.HK) — keep as standalone accurate entry
          const displaySymbol = `${item.rawSym}.HK`;
          const alias = item.zh && item.en ? `${item.zh} · ${item.en}` : item.zh || item.en;
          list.push({
            id: `hongkong:${item.rawSym}`,
            category: "hongkong",
            market: "hongkong",
            symbol: item.rawSym,
            displaySymbol,
            symbolLower: displaySymbol.toLowerCase(),
            rawSymLower: item.rawSym.toLowerCase(),
            alias,
            aliasNorm: normalizeText(alias),
            searchKey: normalizeText(`${item.rawSym} ${displaySymbol} 港股 ${alias} hkex svg`),
            badgeText: "HKEX",
            badgeClass: "cat-hongkong",
            letterBucket: "0-9",
            rank: 18000 + item.rowIdx,
            variants: [item.svgVariant]
          });
        }
      }

      state.globalUpdatedAt = (globalMeta && globalMeta.updatedAt) || "";
    }

    // 3. Add local custom brand SVGs under "world" (submarket: "brand")
    for (let i = 0; i < customList.length; i++) {
      const item = customList[i];
      const file = item.file;
      const symbol = item.symbol || stripExtension(file);
      const alias = item.alias || "";
      const firstChar = symbol.charAt(0).toUpperCase();
      const letterBucket = /^[A-Z]$/.test(firstChar) ? firstChar : "0-9";

      list.push({
        id: `brand:${symbol}`,
        category: "world",
        market: "brand",
        symbol,
        displaySymbol: symbol,
        symbolLower: symbol.toLowerCase(),
        rawSymLower: symbol.toLowerCase(),
        alias,
        aliasNorm: normalizeText(alias),
        searchKey: normalizeText(`${symbol} ${alias} brand 科技品牌 svg`),
        badgeText: "BRAND",
        badgeClass: "cat-custom",
        letterBucket,
        rank: 500 + i,
        variants: [
          {
            source: "custom",
            label: "矢量 SVG",
            ext: file.toLowerCase().endsWith(".svg") ? "SVG" : "PNG",
            folder: "custom_icons",
            market: "brand",
            file
          }
        ]
      });
    }

    state.mergedDupCount = mergedCount;
    state.allIcons = list;
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    const theme = saved === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEYS.theme, next);
    showToast(next === "dark" ? "已切换至暗黑金融风" : "已切换至清爽亮色模式");
  }

  function initAlphabetBar() {
    const frag = document.createDocumentFragment();
    for (let code = 65; code <= 90; code++) {
      const ch = String.fromCharCode(code);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "alpha-btn";
      btn.dataset.letter = ch;
      btn.textContent = ch;
      frag.appendChild(btn);
    }
    els.alphaBar.appendChild(frag);
  }

  function renderSubmarketBar() {
    const counts = {};
    for (let i = 0; i < state.allIcons.length; i++) {
      const ic = state.allIcons[i];
      if (ic.category === "world") {
        counts[ic.market] = (counts[ic.market] || 0) + 1;
      }
    }

    const totalWorld = Object.values(counts).reduce((a, b) => a + b, 0);
    const frag = document.createDocumentFragment();

    const makeBtn = (key, label, cnt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `submarket-btn${state.submarket === key ? " active" : ""}`;
      b.dataset.submarket = key;
      b.innerHTML = `${label} <span class="submarket-count">${cnt.toLocaleString()}</span>`;
      return b;
    };

    frag.appendChild(makeBtn("all", "全部海外市场", totalWorld));
    Object.keys(WORLD_MARKETS).forEach((mKey) => {
      if (counts[mKey]) {
        frag.appendChild(makeBtn(mKey, WORLD_MARKETS[mKey].label, counts[mKey]));
      }
    });

    els.submarketBar.innerHTML = "";
    els.submarketBar.appendChild(frag);
  }

  function updateStatsAndCounts() {
    const counts = {
      all: state.allIcons.length,
      us: 0,
      hongkong: 0,
      china: 0,
      world: 0,
      crypto: 0,
      exchange: 0,
      forex: 0,
      favorites: 0
    };

    for (let i = 0; i < state.allIcons.length; i++) {
      const ic = state.allIcons[i];
      if (ic.category in counts) counts[ic.category]++;
      if (state.favorites.has(ic.id)) counts.favorites++;
    }

    els.statTotal.textContent = counts.all.toLocaleString();
    els.statStocks.textContent = (counts.us + counts.hongkong + counts.china + counts.world).toLocaleString();
    els.statCrypto.textContent = counts.crypto.toLocaleString();
    els.statOther.textContent = `${counts.exchange} / ${counts.forex}`;

    document.querySelectorAll("[data-count]").forEach((el) => {
      const k = el.dataset.count;
      if (k in counts) el.textContent = counts[k].toLocaleString();
    });

    const parts = [];
    if (state.nvstlyCommit) parts.push(`NVSTly ${state.nvstlyCommit.slice(0, 7)}`);
    if (state.globalUpdatedAt) parts.push(`Global ${state.globalUpdatedAt}`);
    els.footerIndexTime.textContent = `索引版本: ${parts.join(" · ") || "—"}`;
    els.repoStatusText.textContent = `${state.sourceLabel} · 共 ${counts.all.toLocaleString()} 个独立金融图标（已智能合并 ${state.mergedDupCount.toLocaleString()} 个双格式标的）`;
  }

  function applyControlsUI() {
    els.cdnSelect.value = state.cdn;
    els.sortSelect.value = state.sort;

    els.iconGrid.classList.remove("bg-dark", "bg-checker", "bg-light");
    els.iconGrid.classList.add(`bg-${state.bgMode}`);
    els.bgModeGroup.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.bg === state.bgMode);
    });

    els.iconGrid.classList.remove("density-compact", "density-comfortable", "density-large");
    els.iconGrid.classList.add(`density-${state.density}`);
    els.densityGroup.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.density === state.density);
    });

    els.submarketBar.classList.toggle("hidden", state.category !== "world");
  }

  function computeMatchScore(icon, tokens, normQ, strippedNumQ) {
    if (icon.symbolLower === normQ || (icon.rawSymLower && icon.rawSymLower === normQ)) return 1000;
    if (strippedNumQ && icon.rawSymLower && icon.rawSymLower === strippedNumQ && icon.market === "hongkong") return 980;
    if (icon.symbolLower.startsWith(normQ) || (icon.rawSymLower && icon.rawSymLower.startsWith(normQ))) {
      return 860 - Math.min(80, icon.symbolLower.length);
    }
    if (icon.aliasNorm && icon.aliasNorm.indexOf(normQ) !== -1) {
      return icon.aliasNorm.startsWith(normQ) ? 800 : 740;
    }
    if (icon.symbolLower.indexOf(normQ) !== -1) return 600 - Math.min(60, icon.symbolLower.length);

    for (let i = 0; i < tokens.length; i++) {
      if (icon.searchKey.indexOf(tokens[i]) === -1) return 0;
    }
    return 420;
  }

  function filterAndRender() {
    const rawQ = state.query.trim();
    const normQ = normalizeText(rawQ);
    const tokens = normQ ? normQ.split(/\s+/).filter(Boolean) : [];
    const strippedNumQ = /^0+\d+$/.test(normQ) ? normQ.replace(/^0+/, "") : "";

    const cat = state.category;
    const submarket = state.submarket;
    const letter = state.letter;

    const scored = [];
    const list = state.allIcons;

    for (let i = 0; i < list.length; i++) {
      const icon = list[i];

      if (cat === "favorites") {
        if (!state.favorites.has(icon.id)) continue;
      } else if (cat !== "all") {
        if (icon.category !== cat) continue;
        if (cat === "world" && submarket !== "all" && icon.market !== submarket) continue;
      }

      if (letter && icon.letterBucket !== letter) continue;

      if (normQ) {
        const score = computeMatchScore(icon, tokens, normQ, strippedNumQ);
        if (score <= 0) continue;
        scored.push({ icon, score });
      } else {
        scored.push({ icon, score: 0 });
      }
    }

    if (normQ) {
      scored.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (a.icon.rank !== b.icon.rank) return a.icon.rank - b.icon.rank;
        return a.icon.displaySymbol.localeCompare(b.icon.displaySymbol);
      });
    } else if (state.sort === "popular") {
      scored.sort((a, b) => {
        if (a.icon.rank !== b.icon.rank) return a.icon.rank - b.icon.rank;
        return a.icon.displaySymbol.localeCompare(b.icon.displaySymbol);
      });
    } else if (state.sort === "az") {
      scored.sort((a, b) => a.icon.displaySymbol.localeCompare(b.icon.displaySymbol));
    } else if (state.sort === "za") {
      scored.sort((a, b) => b.icon.displaySymbol.localeCompare(a.icon.displaySymbol));
    }

    state.filteredIcons = scored.map((s) => s.icon);
    state.renderedCount = 0;
    els.iconGrid.innerHTML = "";

    updateResultsBar();

    if (state.filteredIcons.length === 0) {
      els.emptyState.classList.remove("hidden");
      els.loadMoreBtn.classList.add("hidden");
      if (cat === "favorites" && state.favorites.size === 0) {
        els.emptyTitle.textContent = "收藏夹还是空的";
        els.emptyDesc.textContent = "点击任意图标卡片右上角的星标，即可收藏并批量导出链接。";
      } else {
        els.emptyTitle.textContent = "没有找到匹配的图标";
        els.emptyDesc.textContent = "试试切换分类、清空首字母筛选，或输入标准代码（如 BTC、AAPL、1810、0700、600519）。";
      }
      return;
    }

    els.emptyState.classList.add("hidden");
    renderNextBatch();
  }

  function updateResultsBar() {
    const total = state.filteredIcons.length;
    let catLabel =
      state.category === "all"
        ? "全部分类"
        : state.category === "favorites"
          ? "我的收藏"
          : CATEGORY_META[state.category].label;

    if (state.category === "world" && state.submarket !== "all") {
      catLabel = WORLD_MARKETS[state.submarket]?.label || state.submarket;
    }

    const parts = [`当前显示 <strong>${total.toLocaleString()}</strong> 个图标`, `范围：${catLabel}`];
    if (state.letter) parts.push(`首字母：${state.letter}`);
    if (state.query.trim()) parts.push(`关键词：“${escapeHtml(state.query.trim())}”`);
    els.resultsSummary.innerHTML = parts.join(" · ");

    const hasFilters = state.category !== "all" || Boolean(state.query.trim()) || Boolean(state.letter);
    els.resetFiltersBtn.classList.toggle("hidden", !hasFilters);

    const isFavTab = state.category === "favorites";
    els.exportFavBtn.classList.toggle("hidden", !(isFavTab && state.favorites.size > 0));
    els.clearFavBtn.classList.toggle("hidden", !(isFavTab && state.favorites.size > 0));
  }

  function createIconCard(icon, index) {
    const primary = icon.variants[0];
    const isFav = state.favorites.has(icon.id);
    const card = document.createElement("article");
    card.className = "icon-card";
    card.tabIndex = 0;
    card.dataset.index = String(index);
    card.dataset.id = icon.id;
    card.setAttribute("aria-label", `${icon.displaySymbol} ${icon.alias || icon.badgeText}`);

    const stage = document.createElement("div");
    stage.className = "card-stage";

    const img = document.createElement("img");
    img.className = "card-img";
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = icon.displaySymbol;
    img.src = getVariantActiveUrl(primary);
    img.addEventListener("error", () => {
      const attempt = Number(img.dataset.retry || "0");
      if (attempt === 0) {
        img.dataset.retry = "1";
        img.src = getVariantFallbackUrl(primary);
      } else if (attempt === 1 && icon.variants[1]) {
        img.dataset.retry = "2";
        img.src = getVariantActiveUrl(icon.variants[1]);
      } else if (attempt === 1) {
        img.dataset.retry = "2";
        setTimeout(() => {
          img.src = getVariantActiveUrl(primary);
        }, 700 + Math.floor(Math.random() * 500));
      } else {
        stage.classList.add("is-error");
      }
    });

    const fallback = document.createElement("span");
    fallback.className = "card-fallback-text";
    fallback.textContent = icon.displaySymbol.slice(0, 7);

    const actions = document.createElement("div");
    actions.className = `card-actions${isFav ? " has-fav" : ""}`;

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "card-act-btn";
    copyBtn.title = "一键复制图标链接";
    copyBtn.setAttribute("aria-label", `复制 ${icon.displaySymbol} 链接`);
    copyBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
    copyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      copyText(getVariantCopyUrl(primary), `已复制 ${icon.displaySymbol} 链接`);
    });

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = `card-act-btn${isFav ? " fav-active" : ""}`;
    favBtn.title = isFav ? "取消收藏" : "加入收藏";
    favBtn.setAttribute("aria-label", `收藏 ${icon.displaySymbol}`);
    favBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    favBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(icon, favBtn, actions);
    });

    actions.appendChild(copyBtn);
    actions.appendChild(favBtn);
    stage.appendChild(img);
    stage.appendChild(fallback);
    stage.appendChild(actions);

    const cardMeta = document.createElement("div");
    cardMeta.className = "card-meta";

    const topRow = document.createElement("div");
    topRow.className = "card-top-row";

    const sym = document.createElement("span");
    sym.className = "card-symbol";
    sym.textContent = icon.displaySymbol;
    sym.title = icon.displaySymbol;

    const badge = document.createElement("span");
    badge.className = `cat-dot ${icon.badgeClass}`;
    badge.textContent = icon.badgeText;

    topRow.appendChild(sym);
    topRow.appendChild(badge);

    const aliasEl = document.createElement("span");
    aliasEl.className = "card-alias";
    aliasEl.textContent = icon.alias || primary.file;
    aliasEl.title = icon.alias || primary.file;

    cardMeta.appendChild(topRow);
    cardMeta.appendChild(aliasEl);

    card.appendChild(stage);
    card.appendChild(cardMeta);

    card.addEventListener("click", () => openInspector(index));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openInspector(index);
      }
    });

    return card;
  }

  function renderNextBatch() {
    if (state.renderedCount >= state.filteredIcons.length) {
      els.loadMoreBtn.classList.add("hidden");
      return;
    }

    const end = Math.min(state.renderedCount + PAGE_SIZE, state.filteredIcons.length);
    const frag = document.createDocumentFragment();
    for (let i = state.renderedCount; i < end; i++) {
      frag.appendChild(createIconCard(state.filteredIcons[i], i));
    }
    els.iconGrid.appendChild(frag);
    state.renderedCount = end;

    const remaining = state.filteredIcons.length - state.renderedCount;
    if (remaining > 0) {
      els.loadMoreBtn.textContent = `加载更多（剩余 ${remaining.toLocaleString()} 个）`;
      els.loadMoreBtn.classList.remove("hidden");
    } else {
      els.loadMoreBtn.classList.add("hidden");
    }
  }

  function toggleFavorite(icon, btnEl, actionsEl) {
    const added = !state.favorites.has(icon.id);
    if (added) {
      state.favorites.add(icon.id);
      showToast(`已收藏 ${icon.displaySymbol}`);
    } else {
      state.favorites.delete(icon.id);
      showToast(`已取消收藏 ${icon.displaySymbol}`);
    }
    saveFavorites();
    updateStatsAndCounts();

    if (btnEl) {
      btnEl.classList.toggle("fav-active", added);
      btnEl.title = added ? "取消收藏" : "加入收藏";
      const svg = btnEl.querySelector("svg");
      if (svg) svg.setAttribute("fill", added ? "currentColor" : "none");
    }
    if (actionsEl) {
      actionsEl.classList.toggle("has-fav", added);
    }

    if (state.category === "favorites") {
      filterAndRender();
    }
  }

  /* ========================================================================
     Inspector Modal (with PNG / SVG Variant Switch for Merged Icons)
     ======================================================================== */
  function renderModalVariant(icon, vIdx) {
    const v = icon.variants[vIdx] || icon.variants[0];
    state.modalVariantIdx = vIdx;

    const rawUrl = getVariantRawUrl(v);
    const jsdUrl = getVariantJsdelivrUrl(v);
    const activeUrl = getVariantActiveUrl(v);
    const copyUrl = getVariantCopyUrl(v);

    els.modalDimensions.textContent = "加载中...";
    els.modalImg.alt = icon.displaySymbol;
    els.modalImg.style.width = `${state.modalSize}px`;
    els.modalImg.style.height = `${state.modalSize}px`;
    els.modalImg.onload = () => {
      if (v.ext === "SVG") {
        els.modalDimensions.textContent = "矢量无损 · SVG";
      } else if (els.modalImg.naturalWidth) {
        els.modalDimensions.textContent = `${els.modalImg.naturalWidth} × ${els.modalImg.naturalHeight} px · ${v.ext}`;
      }
    };
    els.modalImg.onerror = () => {
      if (!els.modalImg.dataset.retried) {
        els.modalImg.dataset.retried = "1";
        els.modalImg.src = getVariantFallbackUrl(v);
      } else {
        els.modalDimensions.textContent = "加载失败";
      }
    };
    delete els.modalImg.dataset.retried;
    els.modalImg.src = activeUrl;

    if (v.source === "custom") {
      els.codeRawLabel.innerHTML = '站点直链（GitHub Pages 部署后生效） <span class="tag-rec">推荐</span>';
      els.codeJsdelivrLabel.textContent = "项目相对路径";
      els.modalGithubLink.textContent = "打开原文件";
      els.modalPathNote.textContent = `本地扩展路径：custom_icons/${v.file}`;
    } else if (v.source === "global") {
      els.codeRawLabel.textContent = "GitHub Raw 直链";
      els.codeJsdelivrLabel.innerHTML = 'jsDelivr CDN 链接 <span class="tag-rec">推荐</span>';
      els.modalGithubLink.textContent = "GitHub 源文件";
      const rmbNote = icon.rmbCounter ? ` · 人民币双柜台：${icon.rmbCounter}` : "";
      els.modalPathNote.textContent = `仓库路径：${GLOBAL_REPO}/logos/${v.market}/${v.file}${rmbNote}`;
    } else {
      els.codeRawLabel.innerHTML = 'GitHub Raw 直链 <span class="tag-rec">推荐</span>';
      els.codeJsdelivrLabel.textContent = "jsDelivr CDN 链接";
      els.modalGithubLink.textContent = "GitHub 源文件";
      els.modalPathNote.textContent = `仓库路径：${NVSTLY_REPO}/${v.folder}/${v.file}`;
    }

    els.modalDownloadBtn.lastChild.textContent = ` 下载 ${v.ext} 原图`;
    els.codeRaw.textContent = rawUrl;
    els.codeJsdelivr.textContent = jsdUrl;
    els.codeHtml.textContent = `<img src="${copyUrl}" alt="${icon.displaySymbol}" width="64" height="64" loading="lazy" />`;
    els.codeMd.textContent = `![${icon.displaySymbol}](${copyUrl})`;
    els.codeCss.textContent = `background-image: url("${copyUrl}");`;
    els.modalGithubLink.href = getVariantGithubUrl(v);

    els.modalVariantGroup.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.variant) === vIdx);
    });
  }

  function openInspector(index) {
    if (index < 0 || index >= state.filteredIcons.length) return;
    state.modalIndex = index;
    const icon = state.filteredIcons[index];

    els.modalCatBadge.className = `cat-badge ${icon.badgeClass}`;
    els.modalCatBadge.textContent = icon.badgeText;
    els.modalTitle.textContent = icon.displaySymbol;
    els.modalAlias.textContent = icon.alias || "";

    // Show PNG / SVG toggle only when an icon has both merged sources
    els.modalVariantGroup.classList.toggle("hidden", icon.variants.length < 2);
    setModalBg(state.modalBg);
    renderModalVariant(icon, 0);

    const isFav = state.favorites.has(icon.id);
    els.modalFavBtn.classList.toggle("fav-active", isFav);
    els.modalPrevBtn.disabled = index <= 0;
    els.modalNextBtn.disabled = index >= state.filteredIcons.length - 1;

    els.inspectorModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeInspector() {
    els.inspectorModal.classList.add("hidden");
    document.body.style.overflow = "";
    state.modalIndex = -1;
  }

  function setModalBg(bg) {
    state.modalBg = bg;
    els.modalStage.classList.remove("bg-dark", "bg-checker", "bg-light");
    els.modalStage.classList.add(`bg-${bg}`);
    els.modalBgGroup.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.bg === bg);
    });
  }

  function setModalSize(px) {
    state.modalSize = Number(px) || 160;
    els.modalImg.style.width = `${state.modalSize}px`;
    els.modalImg.style.height = `${state.modalSize}px`;
    els.modalSizeGroup.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.size) === state.modalSize);
    });
  }

  async function downloadCurrentIcon() {
    if (state.modalIndex < 0) return;
    const icon = state.filteredIcons[state.modalIndex];
    const v = icon.variants[state.modalVariantIdx] || icon.variants[0];
    const url = getVariantActiveUrl(v);
    const filename = v.source === "global" ? `${v.market}_${v.file}` : v.file;
    try {
      showToast(`正在下载 ${filename}...`);
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const blob = await resp.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
      showToast(`已下载 ${filename}`);
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
      showToast("已在新标签页打开原图（可右键另存为）");
    }
  }

  /* ========================================================================
     Export Favorites Modal
     ======================================================================== */
  function getFavoriteIcons() {
    return state.allIcons.filter((ic) => state.favorites.has(ic.id));
  }

  function renderExportContent() {
    const favs = getFavoriteIcons();
    let output = "";
    if (state.exportFormat === "urls") {
      output = favs.map((ic) => getVariantCopyUrl(ic.variants[0])).join("\n");
    } else if (state.exportFormat === "json") {
      const map = {};
      favs.forEach((ic) => {
        const v0 = ic.variants[0];
        const entry = {
          market: ic.market,
          name: ic.alias,
          url: getVariantCopyUrl(v0)
        };
        if (ic.variants[1]) entry.svg = getVariantJsdelivrUrl(ic.variants[1]);
        map[ic.displaySymbol] = entry;
      });
      output = JSON.stringify(map, null, 2);
    } else if (state.exportFormat === "md") {
      const lines = ["| Code | Name | Market | URL |", "| --- | --- | --- | --- |"];
      favs.forEach((ic) => {
        const u = getVariantCopyUrl(ic.variants[0]);
        lines.push(`| \`${ic.displaySymbol}\` | ${ic.alias || "—"} | ${ic.badgeText} | ${u} |`);
      });
      output = lines.join("\n");
    }
    els.exportTextarea.value = output;
  }

  function openExportModal() {
    if (state.favorites.size === 0) return;
    renderExportContent();
    els.exportModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeExportModal() {
    els.exportModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  /* ========================================================================
     Live Sync from Upstream Repositories
     ======================================================================== */
  async function syncFromUpstream() {
    const iconSvg = els.syncBtn.querySelector(".sync-icon");
    els.syncBtn.disabled = true;
    iconSvg.classList.add("spinning");

    let nvstlyData = window.NVSTLY_ICONS_INDEX || null;
    let globalTsv = window.GLOBAL_LOGOS_TSV || "";
    let globalMeta = window.GLOBAL_LOGOS_META || null;
    let globalFeatured = window.GLOBAL_LOGOS_FEATURED || null;
    let syncedParts = [];

    try {
      const [gTsvRes, gMetaRes] = await Promise.all([
        fetch(`https://cdn.jsdelivr.net/gh/${GLOBAL_REPO}@main/data/catalog.tsv`),
        fetch(`https://cdn.jsdelivr.net/gh/${GLOBAL_REPO}@main/data/meta.json`)
      ]);
      if (gTsvRes.ok) {
        const rawTsv = await gTsvRes.text();
        globalTsv = rawTsv.replace(/^market\tsymbol[^\n]*\n/, "");
        syncedParts.push("Global Logos");
      }
      if (gMetaRes.ok) {
        globalMeta = await gMetaRes.json();
      }
    } catch {
      // Keep bundled global catalog
    }

    try {
      const nvResp = await fetch(`https://api.github.com/repos/${NVSTLY_REPO}/git/trees/${DEFAULT_BRANCH}?recursive=1`, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (nvResp.ok) {
        const data = await nvResp.json();
        const categories = { ticker: [], crypto: [], exchange: [], forex: [] };
        const folderToCat = {
          ticker_icons: "ticker",
          crypto_icons: "crypto",
          exchange_icons: "exchange",
          forex_icons: "forex"
        };
        (data.tree || []).forEach((item) => {
          if (item.type !== "blob") return;
          const slashIdx = item.path.indexOf("/");
          if (slashIdx <= 0) return;
          const dir = item.path.slice(0, slashIdx);
          const file = item.path.slice(slashIdx + 1);
          if (file.includes("/")) return;
          const cat = folderToCat[dir];
          if (cat && /\.(png|svg|webp|jpg|jpeg)$/i.test(file)) {
            categories[cat].push(file);
          }
        });
        Object.keys(categories).forEach((k) => categories[k].sort());
        nvstlyData = {
          repo: NVSTLY_REPO,
          branch: DEFAULT_BRANCH,
          commit: data.sha || "",
          generatedAt: new Date().toISOString(),
          categories
        };
        try {
          localStorage.setItem(STORAGE_KEYS.cachedNvstly, JSON.stringify(nvstlyData));
        } catch {
          // Ignore storage quota errors
        }
        syncedParts.push("NVSTly");
      }
    } catch {
      // Keep bundled nvstly index
    }

    if (syncedParts.length > 0) {
      state.sourceLabel = `已实时同步 (${syncedParts.join(" + ")})`;
      buildAllIcons(nvstlyData, globalTsv, globalMeta, globalFeatured);
      renderSubmarketBar();
      updateStatsAndCounts();
      filterAndRender();
      showToast(`同步成功！当前共 ${state.allIcons.length.toLocaleString()} 个独立图标`);
    } else {
      showToast("上游同步暂不可用，继续使用内置全量索引", true);
    }

    els.syncBtn.disabled = false;
    iconSvg.classList.remove("spinning");
  }

  /* ========================================================================
     Utilities
     ======================================================================== */
  async function copyText(text, successMsg = "已复制到剪贴板") {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(successMsg);
    } catch {
      showToast("复制失败，请手动选中复制", true);
    }
  }

  function showToast(message, isError = false) {
    const el = document.createElement("div");
    el.className = `toast${isError ? " toast-error" : ""}`;
    el.textContent = message;
    els.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2200);
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function resetAllFilters() {
    state.category = "all";
    state.submarket = "all";
    state.query = "";
    state.letter = "";
    els.searchInput.value = "";
    els.searchClear.classList.add("hidden");
    document.querySelectorAll(".category-tabs .tab").forEach((t) => {
      const active = t.dataset.category === "all";
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    els.alphaBar.querySelectorAll(".alpha-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.letter === "");
    });
    els.submarketBar.classList.add("hidden");
    filterAndRender();
  }

  /* ========================================================================
     Event Bindings
     ======================================================================== */
  function bindEvents() {
    els.themeToggle.addEventListener("click", toggleTheme);
    els.syncBtn.addEventListener("click", syncFromUpstream);

    els.brandReset.addEventListener("click", (e) => {
      e.preventDefault();
      resetAllFilters();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Debounced Search
    let searchTimer = null;
    els.searchInput.addEventListener("input", () => {
      const val = els.searchInput.value;
      els.searchClear.classList.toggle("hidden", !val);
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = val;
        filterAndRender();
      }, 90);
    });

    els.searchClear.addEventListener("click", () => {
      els.searchInput.value = "";
      state.query = "";
      els.searchClear.classList.add("hidden");
      els.searchInput.focus();
      filterAndRender();
    });

    // Quick Chips
    document.querySelectorAll(".quick-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const q = chip.dataset.query || "";
        els.searchInput.value = q;
        state.query = q;
        state.category = "all";
        state.submarket = "all";
        state.letter = "";
        els.searchClear.classList.remove("hidden");
        document.querySelectorAll(".category-tabs .tab").forEach((t) => {
          const active = t.dataset.category === "all";
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        els.alphaBar.querySelectorAll(".alpha-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.letter === "");
        });
        els.submarketBar.classList.add("hidden");
        filterAndRender();
      });
    });

    // Category Tabs
    document.querySelectorAll(".category-tabs .tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.category = tab.dataset.category;
        if (state.category !== "world") state.submarket = "all";
        document.querySelectorAll(".category-tabs .tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        els.submarketBar.classList.toggle("hidden", state.category !== "world");
        filterAndRender();
      });
    });

    // Sub-market Pills
    els.submarketBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".submarket-btn");
      if (!btn) return;
      state.submarket = btn.dataset.submarket;
      els.submarketBar.querySelectorAll(".submarket-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      filterAndRender();
    });

    // Sort & CDN
    els.sortSelect.addEventListener("change", () => {
      state.sort = els.sortSelect.value;
      filterAndRender();
    });

    els.cdnSelect.addEventListener("change", () => {
      state.cdn = els.cdnSelect.value;
      localStorage.setItem(STORAGE_KEYS.cdn, state.cdn);
      filterAndRender();
      const labels = { auto: "智能最佳直链", jsdelivr: "jsDelivr CDN", raw: "GitHub Raw 直链" };
      showToast(`已切换为 ${labels[state.cdn] || state.cdn}`);
    });

    // Stage Background Mode
    els.bgModeGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      state.bgMode = btn.dataset.bg;
      state.modalBg = state.bgMode;
      localStorage.setItem(STORAGE_KEYS.bgMode, state.bgMode);
      applyControlsUI();
    });

    // Density Mode
    els.densityGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      state.density = btn.dataset.density;
      localStorage.setItem(STORAGE_KEYS.density, state.density);
      applyControlsUI();
    });

    // Alphabet Bar
    els.alphaBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".alpha-btn");
      if (!btn) return;
      state.letter = btn.dataset.letter;
      els.alphaBar.querySelectorAll(".alpha-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      filterAndRender();
    });

    // Results Actions
    els.resetFiltersBtn.addEventListener("click", resetAllFilters);
    els.emptyResetBtn.addEventListener("click", resetAllFilters);
    els.loadMoreBtn.addEventListener("click", renderNextBatch);

    els.exportFavBtn.addEventListener("click", openExportModal);
    els.clearFavBtn.addEventListener("click", () => {
      if (state.favorites.size === 0) return;
      state.favorites.clear();
      saveFavorites();
      updateStatsAndCounts();
      filterAndRender();
      showToast("已清空全部收藏");
    });

    // Inspector Modal
    els.modalCloseBtn.addEventListener("click", closeInspector);
    els.inspectorModal.addEventListener("click", (e) => {
      if (e.target === els.inspectorModal) closeInspector();
    });
    els.modalPrevBtn.addEventListener("click", () => openInspector(state.modalIndex - 1));
    els.modalNextBtn.addEventListener("click", () => openInspector(state.modalIndex + 1));

    els.modalVariantGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn || state.modalIndex < 0) return;
      const icon = state.filteredIcons[state.modalIndex];
      renderModalVariant(icon, Number(btn.dataset.variant) || 0);
    });

    els.modalFavBtn.addEventListener("click", () => {
      if (state.modalIndex < 0) return;
      const icon = state.filteredIcons[state.modalIndex];
      toggleFavorite(icon);
      const isFav = state.favorites.has(icon.id);
      els.modalFavBtn.classList.toggle("fav-active", isFav);
      const card = els.iconGrid.querySelector(`[data-id="${CSS.escape(icon.id)}"]`);
      if (card) {
        const acts = card.querySelector(".card-actions");
        const favBtn = card.querySelectorAll(".card-act-btn")[1];
        if (acts) acts.classList.toggle("has-fav", isFav);
        if (favBtn) {
          favBtn.classList.toggle("fav-active", isFav);
          const svg = favBtn.querySelector("svg");
          if (svg) svg.setAttribute("fill", isFav ? "currentColor" : "none");
        }
      }
    });

    els.modalBgGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (btn) setModalBg(btn.dataset.bg);
    });

    els.modalSizeGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (btn) setModalSize(btn.dataset.size);
    });

    els.modalDownloadBtn.addEventListener("click", downloadCurrentIcon);

    document.querySelectorAll(".btn-copy-inline").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = $(btn.dataset.copyTarget);
        if (target) copyText(target.textContent, "已复制到剪贴板");
      });
    });

    // Export Modal
    els.exportCloseBtn.addEventListener("click", closeExportModal);
    els.exportModal.addEventListener("click", (e) => {
      if (e.target === els.exportModal) closeExportModal();
    });
    els.exportFormatGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      state.exportFormat = btn.dataset.fmt;
      els.exportFormatGroup.querySelectorAll(".seg-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderExportContent();
    });
    els.exportCopyBtn.addEventListener("click", () => {
      copyText(els.exportTextarea.value, "已复制全部收藏内容");
    });
    els.exportDownloadBtn.addEventListener("click", () => {
      const ext = state.exportFormat === "json" ? "json" : state.exportFormat === "md" ? "md" : "txt";
      const blob = new Blob([els.exportTextarea.value], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `nvstly-icons-favorites.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast(`已导出 nvstly-icons-favorites.${ext}`);
    });

    // Global Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      const inInput = document.activeElement === els.searchInput || document.activeElement?.tagName === "TEXTAREA";

      if (e.key === "/" && !inInput && els.inspectorModal.classList.contains("hidden")) {
        e.preventDefault();
        els.searchInput.focus();
        els.searchInput.select();
        return;
      }

      if (e.key === "Escape") {
        if (!els.inspectorModal.classList.contains("hidden")) {
          closeInspector();
        } else if (!els.exportModal.classList.contains("hidden")) {
          closeExportModal();
        } else if (document.activeElement === els.searchInput && els.searchInput.value) {
          els.searchInput.value = "";
          state.query = "";
          els.searchClear.classList.add("hidden");
          filterAndRender();
        }
        return;
      }

      if (!els.inspectorModal.classList.contains("hidden")) {
        if (e.key === "ArrowLeft" && state.modalIndex > 0) {
          e.preventDefault();
          openInspector(state.modalIndex - 1);
        } else if (e.key === "ArrowRight" && state.modalIndex < state.filteredIcons.length - 1) {
          e.preventDefault();
          openInspector(state.modalIndex + 1);
        }
      }
    });

    // Back to Top
    window.addEventListener(
      "scroll",
      () => {
        els.backToTop.classList.toggle("hidden", window.scrollY < 480);
      },
      { passive: true }
    );
    els.backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Infinite Scroll Observer
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && state.renderedCount < state.filteredIcons.length) {
            renderNextBatch();
          }
        },
        { rootMargin: "360px 0px" }
      );
      observer.observe(els.scrollSentinel);
    }
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  async function init() {
    initTheme();
    initAlphabetBar();
    applyControlsUI();
    bindEvents();

    let nvstlyData = window.NVSTLY_ICONS_INDEX || null;
    try {
      const cachedRaw = localStorage.getItem(STORAGE_KEYS.cachedNvstly);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && cached.categories && (!nvstlyData || (cached.generatedAt || "") > (nvstlyData.generatedAt || ""))) {
          nvstlyData = cached;
        }
      }
    } catch {
      // Fallback to bundled index
    }

    const globalTsv = window.GLOBAL_LOGOS_TSV || "";
    const globalMeta = window.GLOBAL_LOGOS_META || null;
    const globalFeatured = window.GLOBAL_LOGOS_FEATURED || null;

    buildAllIcons(nvstlyData, globalTsv, globalMeta, globalFeatured);
    renderSubmarketBar();
    updateStatsAndCounts();
    filterAndRender();
  }

  init();
})();
