(() => {
  "use strict";

  const NVSTLY_REPO = "nvstly/icons";
  const GLOBAL_REPO = "wenjinliuu/global-stock-logos";
  const DEFAULT_BRANCH = "main";
  const PAGE_SIZE = 72;

  const STORAGE_KEYS = {
    theme: "nvstly_explorer_theme",
    lang: "nvstly_explorer_lang",
    favorites: "nvstly_explorer_favorites",
    cdn: "nvstly_explorer_cdn_v2",
    bgMode: "nvstly_explorer_bg",
    density: "nvstly_explorer_density",
    cachedNvstly: "nvstly_explorer_live_index"
  };

  /* ========================================================================
     Internationalization (ZH / EN)
     ======================================================================== */
  const I18N = {
    zh: {
      pageTitle: "NVSTly Icons Explorer — 全球金融标的图标检索与预览站",
      pageDesc: "聚合 nvstly/icons 与 global-stock-logos，覆盖美股、港股、A股、全球股市、加密货币、交易所与外汇 43,500+ 去重透明金融图标，支持中英文秒搜与一键复制直链。",
      "nav.brandTitle": "回到顶部并重置筛选",
      "nav.sync": "同步最新",
      "nav.syncTitle": "从上游仓库实时同步最新图标目录",
      "nav.themeTitle": "切换暗色 / 亮色主题",
      "nav.themeAria": "切换主题",
      "nav.sources": "数据源仓库",
      "hero.title": "美股 · 港A · 加密货币 · 交易所 · 外汇 图标检索站",
      "hero.desc": "专为深色交易界面与金融应用打造。支持代码及简繁中英文名称秒搜、画布底色预览、一键复制直链 / CDN / HTML / Markdown 代码与 PNG / SVG 原图下载。",
      "hero.statusBundled": "内置全量去重索引",
      "hero.statusSynced": "已实时同步 ({parts})",
      "hero.statusLine": "{source} · 共 {total} 个独立金融图标（已智能合并 {merged} 个双格式标的）",
      "stats.total": "独立图标总数",
      "stats.stocks": "美股 / 港A / 全球",
      "stats.crypto": "加密货币",
      "stats.other": "交易所 / 外汇",
      "dock.aria": "搜索与筛选工具栏",
      "search.placeholder": "搜索代码或中英文名称，如 BTC、NVDA、小米、1810、腾讯、0700、茅台、binance...",
      "search.clearAria": "清空搜索",
      "chips.aria": "热门快捷搜索",
      "chips.label": "热门:",
      "tabs.aria": "图标分类",
      "tabs.all": "全部",
      "tabs.us": "美股",
      "tabs.hongkong": "港股",
      "tabs.china": "A股",
      "tabs.world": "全球",
      "tabs.crypto": "加密",
      "tabs.exchange": "交易所",
      "tabs.forex": "外汇",
      "tabs.favorites": "收藏",
      "cat.all": "全部分类",
      "cat.favorites": "我的收藏",
      "cat.us": "美股",
      "cat.hongkong": "港股",
      "cat.china": "A股",
      "cat.world": "全球",
      "cat.crypto": "加密货币",
      "cat.exchange": "交易所",
      "cat.forex": "外汇 & 贵金属",
      "sort.title": "排序方式",
      "sort.popular": "推荐优先",
      "sort.az": "名称 A → Z",
      "sort.za": "名称 Z → A",
      "cdn.title": "图片加载与复制的链接源",
      "cdn.aria": "CDN 源",
      "cdn.auto": "智能最佳直链",
      "cdn.raw": "GitHub Raw 直链",
      "cdn.jsdelivr": "jsDelivr CDN",
      "bg.aria": "图标底色",
      "bg.dark": "深色",
      "bg.darkTitle": "深色预览底",
      "bg.checker": "透明格",
      "bg.checkerTitle": "透明棋盘格",
      "bg.light": "浅色",
      "bg.lightTitle": "浅色预览底",
      "density.aria": "卡片密度",
      "density.compact": "小",
      "density.compactTitle": "紧凑网格",
      "density.comfortable": "中",
      "density.comfortableTitle": "标准网格",
      "density.large": "大",
      "density.largeTitle": "大图标网格",
      "submarket.aria": "全球子市场筛选",
      "submarket.all": "全部海外市场",
      "alpha.aria": "首字母快速定位",
      "results.showing": "当前显示 <strong>{total}</strong> 个图标",
      "results.scope": "范围：{scope}",
      "results.letter": "首字母：{letter}",
      "results.keyword": "关键词：“{query}”",
      "results.exportFav": "导出收藏链接",
      "results.clearFav": "清空收藏",
      "results.resetFilters": "重置筛选",
      "card.copyTitle": "一键复制图标链接",
      "card.copyAria": "复制 {symbol} 链接",
      "card.favAdd": "加入收藏",
      "card.favRemove": "取消收藏",
      "card.favAria": "收藏 {symbol}",
      "empty.favTitle": "收藏夹还是空的",
      "empty.favDesc": "点击任意图标卡片右上角的星标，即可收藏并批量导出链接。",
      "empty.searchTitle": "没有找到匹配的图标",
      "empty.searchDesc": "试试切换分类、清空首字母筛选，或输入标准代码（如 BTC、AAPL、1810、0700、600519）。",
      "empty.resetAll": "重置全部筛选条件",
      "grid.loadMore": "加载更多图标",
      "grid.loadMoreRemaining": "加载更多（剩余 {count} 个）",
      "footer.sourcedFrom": "图标资源来自开源项目",
      "footer.indexVersion": "索引版本: {version}",
      "footer.shortcuts": '提示：按 <kbd>/</kbd> 快速搜索 · 弹窗内按 <kbd>←</kbd> <kbd>→</kbd> 切换图标',
      "modal.variantAria": "切换图标版本",
      "modal.variantPng": "透明 PNG",
      "modal.variantSvg": "矢量 SVG",
      "modal.prevTitle": "上一个 (←)",
      "modal.prevAria": "上一个图标",
      "modal.nextTitle": "下一个 (→)",
      "modal.nextAria": "下一个图标",
      "modal.favTitle": "加入/取消收藏",
      "modal.favAria": "收藏",
      "modal.closeTitle": "关闭 (Esc)",
      "modal.closeAria": "关闭窗口",
      "modal.loading": "加载中...",
      "modal.vectorSvg": "矢量无损 · SVG",
      "modal.loadFailed": "加载失败",
      "modal.bgAria": "弹窗预览底色",
      "modal.bgDark": "深色底",
      "modal.bgChecker": "透明棋盘",
      "modal.bgLight": "浅色底",
      "modal.sizeAria": "预览尺寸",
      "modal.sizeFull": "原大",
      "modal.download": "下载 {ext} 原图",
      "modal.exportPng": "导出 PNG",
      "modal.pngSizeAria": "PNG 导出分辨率",
      "modal.githubSource": "GitHub 源文件",
      "modal.openFile": "打开原文件",
      "modal.recommended": "推荐",
      "modal.siteDirectLabel": "站点直链（GitHub Pages 部署后生效）",
      "modal.relativePathLabel": "项目相对路径",
      "modal.rawLabel": "GitHub Raw 直链",
      "modal.jsdelivrLabel": "jsDelivr CDN 链接",
      "modal.htmlLabel": "HTML <img> 标签",
      "modal.mdLabel": "Markdown",
      "modal.cssLabel": "CSS background-image",
      "modal.copy": "复制",
      "modal.localPath": "本地扩展路径：custom_icons/{file}",
      "modal.repoPath": "仓库路径：{path}",
      "modal.rmbNote": " · 人民币双柜台：{counter}",
      "export.title": "导出已收藏图标",
      "export.urls": "纯链接列表",
      "export.json": "JSON 映射表",
      "export.md": "Markdown 表格",
      "export.copyAll": "复制全部内容",
      "export.download": "下载文件",
      "backToTop": "回到顶部",
      "toast.langSwitched": "已切换为简体中文",
      "toast.themeDark": "已切换至暗黑金融风",
      "toast.themeLight": "已切换至清爽亮色模式",
      "toast.copied": "已复制到剪贴板",
      "toast.copiedSymbol": "已复制 {symbol} 链接",
      "toast.copiedFavorites": "已复制全部收藏内容",
      "toast.copyFailed": "复制失败，请手动选中复制",
      "toast.favAdded": "已收藏 {symbol}",
      "toast.favRemoved": "已取消收藏 {symbol}",
      "toast.favCleared": "已清空全部收藏",
      "toast.cdnSwitched": "已切换为 {label}",
      "toast.downloading": "正在下载 {filename}...",
      "toast.downloaded": "已下载 {filename}",
      "toast.exportingPng": "正在渲染 {size}px PNG...",
      "toast.exportPngFailed": "PNG 导出失败，请先下载 SVG 原图",
      "toast.openedInNewTab": "已在新标签页打开原图（可右键另存为）",
      "toast.exported": "已导出 {filename}",
      "toast.syncSuccess": "同步成功！当前共 {count} 个独立图标",
      "toast.syncFailed": "上游同步暂不可用，继续使用内置全量索引"
    },
    en: {
      pageTitle: "NVSTly Icons Explorer — Global Financial Ticker Icons",
      pageDesc: "Aggregates nvstly/icons and global-stock-logos with 43,500+ deduplicated transparent icons for US, HK, China A-shares, global equities, crypto, exchanges, and forex.",
      "nav.brandTitle": "Back to top and reset filters",
      "nav.sync": "Sync",
      "nav.syncTitle": "Sync latest icon catalog from upstream repositories",
      "nav.themeTitle": "Toggle dark / light theme",
      "nav.themeAria": "Toggle theme",
      "nav.sources": "Sources",
      "hero.title": "Global Stocks · Crypto · Exchanges · Forex Icons",
      "hero.desc": "Crafted for dark trading UIs and financial apps. Instant ticker & multilingual search, canvas background previews, one-click URL / CDN / HTML / Markdown snippets, and PNG / SVG downloads.",
      "hero.statusBundled": "Bundled deduplicated index",
      "hero.statusSynced": "Live synced ({parts})",
      "hero.statusLine": "{source} · {total} unique financial icons ({merged} dual-format tickers merged)",
      "stats.total": "Unique Icons",
      "stats.stocks": "US / HK / CN / Global",
      "stats.crypto": "Crypto",
      "stats.other": "Exchanges / Forex",
      "dock.aria": "Search and filter toolbar",
      "search.placeholder": "Search ticker or name, e.g. BTC, NVDA, Xiaomi, 1810, Tencent, 0700, Moutai, binance...",
      "search.clearAria": "Clear search",
      "chips.aria": "Popular quick searches",
      "chips.label": "Hot:",
      "tabs.aria": "Icon categories",
      "tabs.all": "All",
      "tabs.us": "US",
      "tabs.hongkong": "HK",
      "tabs.china": "China A",
      "tabs.world": "Global",
      "tabs.crypto": "Crypto",
      "tabs.exchange": "Exchanges",
      "tabs.forex": "Forex",
      "tabs.favorites": "Favorites",
      "cat.all": "All Categories",
      "cat.favorites": "Favorites",
      "cat.us": "US Stocks",
      "cat.hongkong": "HK Stocks",
      "cat.china": "China A-Shares",
      "cat.world": "Global",
      "cat.crypto": "Crypto",
      "cat.exchange": "Exchanges",
      "cat.forex": "Forex & Metals",
      "sort.title": "Sort order",
      "sort.popular": "Popular",
      "sort.az": "Name A → Z",
      "sort.za": "Name Z → A",
      "cdn.title": "Image loading and copy URL source",
      "cdn.aria": "CDN Source",
      "cdn.auto": "Smart Auto CDN",
      "cdn.raw": "GitHub Raw",
      "cdn.jsdelivr": "jsDelivr CDN",
      "bg.aria": "Preview background",
      "bg.dark": "Dark",
      "bg.darkTitle": "Dark background",
      "bg.checker": "Checker",
      "bg.checkerTitle": "Transparent checkerboard",
      "bg.light": "Light",
      "bg.lightTitle": "Light background",
      "density.aria": "Grid density",
      "density.compact": "S",
      "density.compactTitle": "Compact grid",
      "density.comfortable": "M",
      "density.comfortableTitle": "Comfortable grid",
      "density.large": "L",
      "density.largeTitle": "Large grid",
      "submarket.aria": "Global sub-market filter",
      "submarket.all": "All Global Markets",
      "alpha.aria": "Filter by starting letter",
      "results.showing": "Showing <strong>{total}</strong> icons",
      "results.scope": "Scope: {scope}",
      "results.letter": "Letter: {letter}",
      "results.keyword": 'Query: "{query}"',
      "results.exportFav": "Export Favorites",
      "results.clearFav": "Clear",
      "results.resetFilters": "Reset Filters",
      "card.copyTitle": "Copy icon URL",
      "card.copyAria": "Copy {symbol} URL",
      "card.favAdd": "Add to favorites",
      "card.favRemove": "Remove from favorites",
      "card.favAria": "Favorite {symbol}",
      "empty.favTitle": "No favorites yet",
      "empty.favDesc": "Click the star icon on any card to bookmark icons and export links in bulk.",
      "empty.searchTitle": "No matching icons found",
      "empty.searchDesc": "Try switching categories, clearing the letter filter, or searching a ticker (e.g. BTC, AAPL, 1810, 0700, 600519).",
      "empty.resetAll": "Reset All Filters",
      "grid.loadMore": "Load More Icons",
      "grid.loadMoreRemaining": "Load More ({count} remaining)",
      "footer.sourcedFrom": "Icons sourced from",
      "footer.indexVersion": "Index: {version}",
      "footer.shortcuts": 'Tips: Press <kbd>/</kbd> to search · Use <kbd>←</kbd> <kbd>→</kbd> in modal to navigate',
      "modal.variantAria": "Switch icon format",
      "modal.variantPng": "Transparent PNG",
      "modal.variantSvg": "Vector SVG",
      "modal.prevTitle": "Previous (←)",
      "modal.prevAria": "Previous icon",
      "modal.nextTitle": "Next (→)",
      "modal.nextAria": "Next icon",
      "modal.favTitle": "Toggle favorite",
      "modal.favAria": "Favorite",
      "modal.closeTitle": "Close (Esc)",
      "modal.closeAria": "Close modal",
      "modal.loading": "Loading...",
      "modal.vectorSvg": "Vector · SVG",
      "modal.loadFailed": "Failed to load",
      "modal.bgAria": "Preview background",
      "modal.bgDark": "Dark",
      "modal.bgChecker": "Checker",
      "modal.bgLight": "Light",
      "modal.sizeAria": "Preview size",
      "modal.sizeFull": "Full",
      "modal.download": "Download {ext}",
      "modal.exportPng": "Export PNG",
      "modal.pngSizeAria": "PNG export resolution",
      "modal.githubSource": "GitHub Source",
      "modal.openFile": "Open File",
      "modal.recommended": "Recommended",
      "modal.siteDirectLabel": "Direct URL (after GitHub Pages deploy)",
      "modal.relativePathLabel": "Relative Path",
      "modal.rawLabel": "GitHub Raw URL",
      "modal.jsdelivrLabel": "jsDelivr CDN URL",
      "modal.htmlLabel": "HTML <img> Tag",
      "modal.mdLabel": "Markdown",
      "modal.cssLabel": "CSS background-image",
      "modal.copy": "Copy",
      "modal.localPath": "Local asset path: custom_icons/{file}",
      "modal.repoPath": "Repo path: {path}",
      "modal.rmbNote": " · RMB dual-counter: {counter}",
      "export.title": "Export Favorite Icons",
      "export.urls": "URL List",
      "export.json": "JSON Map",
      "export.md": "Markdown Table",
      "export.copyAll": "Copy All",
      "export.download": "Download",
      "backToTop": "Back to top",
      "toast.langSwitched": "Switched to English",
      "toast.themeDark": "Switched to dark theme",
      "toast.themeLight": "Switched to light theme",
      "toast.copied": "Copied to clipboard",
      "toast.copiedSymbol": "Copied {symbol} URL",
      "toast.copiedFavorites": "Copied all favorites",
      "toast.copyFailed": "Copy failed. Please copy manually.",
      "toast.favAdded": "Added {symbol} to favorites",
      "toast.favRemoved": "Removed {symbol} from favorites",
      "toast.favCleared": "Cleared all favorites",
      "toast.cdnSwitched": "Switched to {label}",
      "toast.downloading": "Downloading {filename}...",
      "toast.downloaded": "Downloaded {filename}",
      "toast.exportingPng": "Rendering {size}px PNG...",
      "toast.exportPngFailed": "PNG export failed. Please download the SVG instead.",
      "toast.openedInNewTab": "Opened in new tab (right-click to save)",
      "toast.exported": "Exported {filename}",
      "toast.syncSuccess": "Synced! {count} unique icons available",
      "toast.syncFailed": "Upstream sync unavailable, using bundled index"
    }
  };

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get("lang") || "").toLowerCase();
      if (qLang === "en" || qLang === "zh") return qLang;
    } catch {
      // Ignore URL parsing errors
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      if (saved === "en" || saved === "zh") return saved;
    } catch {
      // Ignore storage errors
    }
    const navLang = (navigator.language || "").toLowerCase();
    return navLang.startsWith("zh") ? "zh" : "en";
  }

  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.zh;
    let str = dict[key] !== undefined ? dict[key] : I18N.zh[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k]));
      });
    }
    return str;
  }

  const CUSTOM_EN_ALIASES = {
    HUAWEI: "Huawei · Tech Brand",
    BYTEDANCE: "ByteDance · Tech Brand",
    "DJI-TECH": "DJI · Tech Brand",
    ALIPAY: "Alipay / Ant Group · FinTech",
    WECHAT: "WeChat · Tencent Ecosystem",
    OPPO: "OPPO · Tech Brand",
    "VIVO-TECH": "vivo · Tech Brand",
    STRIPE: "Stripe · FinTech Brand"
  };

  const ALIAS_EN_OVERRIDES = {
    MATIC: "Polygon (legacy ticker, migrated to POL)",
    POL: "Polygon (formerly MATIC)",
    MKR: "Maker (upgraded to Sky / SKY)",
    SKY: "Sky (formerly Maker / MKR)",
    RNDR: "Render (legacy ticker, migrated to RENDER)",
    RENDER: "Render (formerly RNDR)",
    S: "Sonic (formerly Fantom / FTM)",
    SONIC: "Sonic SVM (Solana Ecosystem)",
    FTM: "Fantom (upgraded to Sonic / S)",
    DAI: "Dai Stablecoin",
    "1000SATS": "SATS Ordinals",
    XYZ: "Block (formerly Square / SQ)",
    SQ: "Block (legacy ticker, renamed to XYZ)",
    FB: "Meta (legacy ticker, renamed to META)",
    V: "Visa",
    GRAB: "Grab Holdings",
    AMC: "AMC Entertainment"
  };

  function extractEnglishAlias(symbol, manualAlias, fallbackEn) {
    if (ALIAS_EN_OVERRIDES[symbol]) return ALIAS_EN_OVERRIDES[symbol];
    if (!manualAlias) return fallbackEn || "";
    const segments = manualAlias
      .split("·")
      .map((s) => s.trim())
      .filter(Boolean);
    const enParts = segments
      .filter((s) => /[A-Za-z]/.test(s))
      .map((s) =>
        s
          .replace(/（[^）]*）/g, "")
          .replace(/[\u4e00-\u9fff]+/g, "")
          .replace(/\s{2,}/g, " ")
          .replace(/^[\s/·-]+|[\s/·-]+$/g, "")
          .trim()
      )
      .filter(Boolean);
    if (enParts.length > 0) return enParts.join(" · ");
    return fallbackEn || manualAlias;
  }

  function getDisplayAlias(icon) {
    if (state.lang === "en") return icon.aliasEn || icon.alias || "";
    return icon.alias || icon.aliasEn || "";
  }

  function getDisplayBadge(icon) {
    if (state.lang === "en" && icon.badgeText === "A股") return "CN";
    return icon.badgeText;
  }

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
    us: { labelKey: "cat.us", short: "STOCK", badgeClass: "cat-us" },
    hongkong: { labelKey: "cat.hongkong", short: "HKEX", badgeClass: "cat-hongkong" },
    china: { labelKey: "cat.china", short: "A股", badgeClass: "cat-china" },
    world: { labelKey: "cat.world", short: "GLOBAL", badgeClass: "cat-world" },
    crypto: { labelKey: "cat.crypto", short: "CRYPTO", badgeClass: "cat-crypto" },
    exchange: { labelKey: "cat.exchange", short: "EXCH", badgeClass: "cat-exchange" },
    forex: { labelKey: "cat.forex", short: "FOREX", badgeClass: "cat-forex" }
  };

  const WORLD_MARKETS = {
    taiwan: { labelZh: "台股 TW", labelEn: "Taiwan TW", short: "TW" },
    japan: { labelZh: "日股 JP", labelEn: "Japan JP", short: "JP" },
    korea: { labelZh: "韩股 KR", labelEn: "Korea KR", short: "KR" },
    uk: { labelZh: "英股 UK", labelEn: "UK", short: "UK" },
    germany: { labelZh: "德股 DE", labelEn: "Germany DE", short: "DE" },
    france: { labelZh: "法股 FR", labelEn: "France FR", short: "FR" },
    australia: { labelZh: "澳股 AU", labelEn: "Australia AU", short: "AU" },
    canada: { labelZh: "加股 CA", labelEn: "Canada CA", short: "CA" },
    singapore: { labelZh: "新加坡 SG", labelEn: "Singapore SG", short: "SG" },
    in: { labelZh: "印度 IN", labelEn: "India IN", short: "IN" },
    switzerland: { labelZh: "瑞士 CH", labelEn: "Switzerland CH", short: "CH" },
    sweden: { labelZh: "瑞典 SE", labelEn: "Sweden SE", short: "SE" },
    italy: { labelZh: "意股 IT", labelEn: "Italy IT", short: "IT" },
    spain: { labelZh: "西股 ES", labelEn: "Spain ES", short: "ES" },
    netherlands: { labelZh: "荷兰 NL", labelEn: "Netherlands NL", short: "NL" },
    finland: { labelZh: "芬兰 FI", labelEn: "Finland FI", short: "FI" },
    denmark: { labelZh: "丹麦 DK", labelEn: "Denmark DK", short: "DK" },
    brand: { labelZh: "科技品牌", labelEn: "Tech Brands", short: "BRAND" }
  };

  function getMarketLabel(mKey) {
    const m = WORLD_MARKETS[mKey];
    if (!m) return mKey;
    return state.lang === "en" ? m.labelEn : m.labelZh;
  }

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
    lang: detectInitialLang(),
    nvstlyBranch: DEFAULT_BRANCH,
    nvstlyCommit: "",
    globalUpdatedAt: "",
    mergedDupCount: 0,
    sourceMode: "bundled",
    syncedParts: [],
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
    modalPngSize: 512,
    exportFormat: "urls"
  };

  // DOM References
  const $ = (id) => document.getElementById(id);
  const els = {
    brandReset: $("brandReset"),
    langSwitch: $("langSwitch"),
    syncBtn: $("syncBtn"),
    themeToggle: $("themeToggle"),
    repoStatusText: $("repoStatusText"),
    statTotal: $("statTotal"),
    statStocks: $("statStocks"),
    statCrypto: $("statCrypto"),
    statOther: $("statOther"),
    controlDock: $("controlDock"),
    searchInput: $("searchInput"),
    searchClear: $("searchClear"),
    quickChips: $("quickChips"),
    categoryTabs: $("categoryTabs"),
    sortControlGroup: $("sortControlGroup"),
    sortSelect: $("sortSelect"),
    cdnControlGroup: $("cdnControlGroup"),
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
    footerShortcuts: $("footerShortcuts"),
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
    modalDownloadLabel: $("modalDownloadLabel"),
    modalPngExportRow: $("modalPngExportRow"),
    modalPngSizeGroup: $("modalPngSizeGroup"),
    modalExportPngBtn: $("modalExportPngBtn"),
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
          const aliasEn = extractEnglishAlias(symbol, manualAlias, secName);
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
            aliasEn,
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
          if (!existing.aliasEn && (en || gAlias)) {
            existing.aliasEn = en || gAlias;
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
        const aliasEn = manualCryptoAlias ? extractEnglishAlias(symUpper, manualCryptoAlias, en) : en || zh;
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
          aliasEn,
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
          const aliasEn = item.en || item.zh;
          list.push({
            id: `hongkong:${item.rawSym}`,
            category: "hongkong",
            market: "hongkong",
            symbol: item.rawSym,
            displaySymbol,
            symbolLower: displaySymbol.toLowerCase(),
            rawSymLower: item.rawSym.toLowerCase(),
            alias,
            aliasEn,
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
      const aliasEn = CUSTOM_EN_ALIASES[symbol] || extractEnglishAlias(symbol, alias, symbol);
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
        aliasEn,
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

  function applyLanguage(lang, { persist = false, announce = false } = {}) {
    state.lang = lang === "en" ? "en" : "zh";
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
    document.title = t("pageTitle");

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("pageDesc"));

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEYS.lang, state.lang);
      } catch {
        // Ignore storage errors
      }
    }

    if (els.langSwitch) {
      els.langSwitch.querySelectorAll(".seg-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.lang === state.lang);
      });
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (key) el.textContent = t(key);
    });

    // Update dynamic titles, aria-labels, placeholders & chips
    els.brandReset.title = t("nav.brandTitle");
    els.syncBtn.title = t("nav.syncTitle");
    els.themeToggle.title = t("nav.themeTitle");
    els.themeToggle.setAttribute("aria-label", t("nav.themeAria"));
    if (els.controlDock) els.controlDock.setAttribute("aria-label", t("dock.aria"));
    els.searchInput.placeholder = t("search.placeholder");
    els.searchClear.setAttribute("aria-label", t("search.clearAria"));
    if (els.quickChips) {
      els.quickChips.setAttribute("aria-label", t("chips.aria"));
      els.quickChips.querySelectorAll(".chip").forEach((chip) => {
        const label = state.lang === "en" ? chip.dataset.labelEn : chip.dataset.labelZh;
        const query = state.lang === "en" ? chip.dataset.queryEn : chip.dataset.queryZh;
        if (label) chip.textContent = label;
        if (query) chip.dataset.query = query;
      });
    }
    if (els.categoryTabs) els.categoryTabs.setAttribute("aria-label", t("tabs.aria"));
    if (els.sortControlGroup) els.sortControlGroup.title = t("sort.title");
    els.sortSelect.setAttribute("aria-label", t("sort.title"));
    if (els.cdnControlGroup) els.cdnControlGroup.title = t("cdn.title");
    els.cdnSelect.setAttribute("aria-label", t("cdn.aria"));
    els.bgModeGroup.setAttribute("aria-label", t("bg.aria"));
    els.bgModeGroup.querySelectorAll(".seg-btn").forEach((b) => {
      if (b.dataset.bg === "dark") b.title = t("bg.darkTitle");
      else if (b.dataset.bg === "checker") b.title = t("bg.checkerTitle");
      else if (b.dataset.bg === "light") b.title = t("bg.lightTitle");
    });
    els.densityGroup.setAttribute("aria-label", t("density.aria"));
    els.densityGroup.querySelectorAll(".seg-btn").forEach((b) => {
      if (b.dataset.density === "compact") b.title = t("density.compactTitle");
      else if (b.dataset.density === "comfortable") b.title = t("density.comfortableTitle");
      else if (b.dataset.density === "large") b.title = t("density.largeTitle");
    });
    els.submarketBar.setAttribute("aria-label", t("submarket.aria"));
    els.alphaBar.setAttribute("aria-label", t("alpha.aria"));
    if (els.footerShortcuts) els.footerShortcuts.innerHTML = t("footer.shortcuts");
    els.backToTop.title = t("backToTop");
    els.backToTop.setAttribute("aria-label", t("backToTop"));

    // Modal controls labels
    els.modalVariantGroup.setAttribute("aria-label", t("modal.variantAria"));
    els.modalPrevBtn.title = t("modal.prevTitle");
    els.modalPrevBtn.setAttribute("aria-label", t("modal.prevAria"));
    els.modalNextBtn.title = t("modal.nextTitle");
    els.modalNextBtn.setAttribute("aria-label", t("modal.nextAria"));
    els.modalFavBtn.title = t("modal.favTitle");
    els.modalFavBtn.setAttribute("aria-label", t("modal.favAria"));
    els.modalCloseBtn.title = t("modal.closeTitle");
    els.modalCloseBtn.setAttribute("aria-label", t("modal.closeAria"));
    els.modalBgGroup.setAttribute("aria-label", t("modal.bgAria"));
    els.modalSizeGroup.setAttribute("aria-label", t("modal.sizeAria"));
    if (els.modalPngSizeGroup) els.modalPngSizeGroup.setAttribute("aria-label", t("modal.pngSizeAria"));
    els.exportCloseBtn.setAttribute("aria-label", t("modal.closeAria"));

    if (state.allIcons.length > 0) {
      renderSubmarketBar();
      updateStatsAndCounts();
      filterAndRender();
      if (!els.inspectorModal.classList.contains("hidden") && state.modalIndex >= 0 && state.filteredIcons[state.modalIndex]) {
        const icon = state.filteredIcons[state.modalIndex];
        els.modalCatBadge.textContent = getDisplayBadge(icon);
        els.modalAlias.textContent = getDisplayAlias(icon);
        renderModalVariant(icon, state.modalVariantIdx);
      }
      if (!els.exportModal.classList.contains("hidden")) {
        renderExportContent();
      }
    }

    if (announce) {
      showToast(t("toast.langSwitched"));
    }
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
    showToast(next === "dark" ? t("toast.themeDark") : t("toast.themeLight"));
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

    frag.appendChild(makeBtn("all", t("submarket.all"), totalWorld));
    Object.keys(WORLD_MARKETS).forEach((mKey) => {
      if (counts[mKey]) {
        frag.appendChild(makeBtn(mKey, getMarketLabel(mKey), counts[mKey]));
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
    els.footerIndexTime.textContent = t("footer.indexVersion", { version: parts.join(" · ") || "—" });
    const sourceText =
      state.sourceMode === "synced" && state.syncedParts.length > 0
        ? t("hero.statusSynced", { parts: state.syncedParts.join(" + ") })
        : t("hero.statusBundled");
    els.repoStatusText.textContent = t("hero.statusLine", {
      source: sourceText,
      total: counts.all.toLocaleString(),
      merged: state.mergedDupCount.toLocaleString()
    });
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
        els.emptyTitle.textContent = t("empty.favTitle");
        els.emptyDesc.textContent = t("empty.favDesc");
      } else {
        els.emptyTitle.textContent = t("empty.searchTitle");
        els.emptyDesc.textContent = t("empty.searchDesc");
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
        ? t("cat.all")
        : state.category === "favorites"
          ? t("cat.favorites")
          : t(CATEGORY_META[state.category].labelKey);

    if (state.category === "world" && state.submarket !== "all") {
      catLabel = getMarketLabel(state.submarket);
    }

    const parts = [
      t("results.showing", { total: total.toLocaleString() }),
      t("results.scope", { scope: catLabel })
    ];
    if (state.letter) parts.push(t("results.letter", { letter: state.letter }));
    if (state.query.trim()) parts.push(t("results.keyword", { query: escapeHtml(state.query.trim()) }));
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
    const displayAlias = getDisplayAlias(icon);
    const displayBadge = getDisplayBadge(icon);
    const card = document.createElement("article");
    card.className = "icon-card";
    card.tabIndex = 0;
    card.dataset.index = String(index);
    card.dataset.id = icon.id;
    card.setAttribute("aria-label", `${icon.displaySymbol} ${displayAlias || displayBadge}`);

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
    copyBtn.title = t("card.copyTitle");
    copyBtn.setAttribute("aria-label", t("card.copyAria", { symbol: icon.displaySymbol }));
    copyBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
    copyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      copyText(getVariantCopyUrl(primary), t("toast.copiedSymbol", { symbol: icon.displaySymbol }));
    });

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = `card-act-btn${isFav ? " fav-active" : ""}`;
    favBtn.title = isFav ? t("card.favRemove") : t("card.favAdd");
    favBtn.setAttribute("aria-label", t("card.favAria", { symbol: icon.displaySymbol }));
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
    badge.textContent = displayBadge;

    topRow.appendChild(sym);
    topRow.appendChild(badge);

    const aliasEl = document.createElement("span");
    aliasEl.className = "card-alias";
    aliasEl.textContent = displayAlias || primary.file;
    aliasEl.title = displayAlias || primary.file;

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
      els.loadMoreBtn.textContent = t("grid.loadMoreRemaining", { count: remaining.toLocaleString() });
      els.loadMoreBtn.classList.remove("hidden");
    } else {
      els.loadMoreBtn.classList.add("hidden");
    }
  }

  function toggleFavorite(icon, btnEl, actionsEl) {
    const added = !state.favorites.has(icon.id);
    if (added) {
      state.favorites.add(icon.id);
      showToast(t("toast.favAdded", { symbol: icon.displaySymbol }));
    } else {
      state.favorites.delete(icon.id);
      showToast(t("toast.favRemoved", { symbol: icon.displaySymbol }));
    }
    saveFavorites();
    updateStatsAndCounts();

    if (btnEl) {
      btnEl.classList.toggle("fav-active", added);
      btnEl.title = added ? t("card.favRemove") : t("card.favAdd");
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

    els.modalDimensions.textContent = t("modal.loading");
    els.modalImg.alt = icon.displaySymbol;
    els.modalImg.style.width = `${state.modalSize}px`;
    els.modalImg.style.height = `${state.modalSize}px`;
    els.modalImg.onload = () => {
      if (v.ext === "SVG") {
        els.modalDimensions.textContent = t("modal.vectorSvg");
      } else if (els.modalImg.naturalWidth) {
        els.modalDimensions.textContent = `${els.modalImg.naturalWidth} × ${els.modalImg.naturalHeight} px · ${v.ext}`;
      }
    };
    els.modalImg.onerror = () => {
      if (!els.modalImg.dataset.retried) {
        els.modalImg.dataset.retried = "1";
        els.modalImg.src = getVariantFallbackUrl(v);
      } else {
        els.modalDimensions.textContent = t("modal.loadFailed");
      }
    };
    delete els.modalImg.dataset.retried;
    els.modalImg.src = activeUrl;

    const recTag = `<span class="tag-rec">${t("modal.recommended")}</span>`;
    if (v.source === "custom") {
      els.codeRawLabel.innerHTML = `${t("modal.siteDirectLabel")} ${recTag}`;
      els.codeJsdelivrLabel.textContent = t("modal.relativePathLabel");
      els.modalGithubLink.textContent = t("modal.openFile");
      els.modalPathNote.textContent = t("modal.localPath", { file: v.file });
    } else if (v.source === "global") {
      els.codeRawLabel.textContent = t("modal.rawLabel");
      els.codeJsdelivrLabel.innerHTML = `${t("modal.jsdelivrLabel")} ${recTag}`;
      els.modalGithubLink.textContent = t("modal.githubSource");
      const rmbNote = icon.rmbCounter ? t("modal.rmbNote", { counter: icon.rmbCounter }) : "";
      els.modalPathNote.textContent = `${t("modal.repoPath", { path: `${GLOBAL_REPO}/logos/${v.market}/${v.file}` })}${rmbNote}`;
    } else {
      els.codeRawLabel.innerHTML = `${t("modal.rawLabel")} ${recTag}`;
      els.codeJsdelivrLabel.textContent = t("modal.jsdelivrLabel");
      els.modalGithubLink.textContent = t("modal.githubSource");
      els.modalPathNote.textContent = t("modal.repoPath", { path: `${NVSTLY_REPO}/${v.folder}/${v.file}` });
    }

    if (els.modalDownloadLabel) {
      els.modalDownloadLabel.textContent = t("modal.download", { ext: v.ext });
    }
    if (els.modalPngExportRow) {
      els.modalPngExportRow.classList.toggle("hidden", v.ext !== "SVG");
    }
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
    els.modalCatBadge.textContent = getDisplayBadge(icon);
    els.modalTitle.textContent = icon.displaySymbol;
    els.modalAlias.textContent = getDisplayAlias(icon);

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

  async function fetchTextWithFallback(primaryUrl, fallbackUrl) {
    const urls = fallbackUrl && fallbackUrl !== primaryUrl ? [primaryUrl, fallbackUrl] : [primaryUrl];
    let lastErr = null;
    for (const u of urls) {
      try {
        const resp = await fetch(u, { mode: "cors" });
        if (resp.ok) return await resp.text();
        lastErr = new Error(`HTTP ${resp.status}`);
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr || new Error("Fetch failed");
  }

  function prepareNormalizedSvg(svgText, targetSize) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgText, "image/svg+xml");
    const svgEl = doc.documentElement;
    if (!svgEl || svgEl.nodeName.toLowerCase() !== "svg") {
      return { svgStr: svgText, drawW: targetSize, drawH: targetSize };
    }

    if (!svgEl.getAttribute("xmlns")) {
      svgEl.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    }

    let vbW = 0;
    let vbH = 0;
    const vb = svgEl.getAttribute("viewBox");
    if (vb) {
      const nums = vb
        .trim()
        .split(/[\s,]+/)
        .map(Number);
      if (nums.length === 4 && nums[2] > 0 && nums[3] > 0) {
        vbW = nums[2];
        vbH = nums[3];
      }
    }

    const parseLen = (val) => {
      if (!val || /%$/.test(val.trim())) return 0;
      const n = parseFloat(val);
      return Number.isFinite(n) && n > 0 ? n : 0;
    };
    const attrW = parseLen(svgEl.getAttribute("width"));
    const attrH = parseLen(svgEl.getAttribute("height"));

    const srcW = vbW || attrW || targetSize;
    const srcH = vbH || attrH || targetSize;

    if (!vb && attrW > 0 && attrH > 0) {
      svgEl.setAttribute("viewBox", `0 0 ${attrW} ${attrH}`);
    }

    const scale = targetSize / Math.max(srcW, srcH);
    const drawW = Math.max(1, Math.round(srcW * scale));
    const drawH = Math.max(1, Math.round(srcH * scale));

    svgEl.setAttribute("width", String(drawW));
    svgEl.setAttribute("height", String(drawH));

    const serializer = new XMLSerializer();
    return { svgStr: serializer.serializeToString(svgEl), drawW, drawH };
  }

  function loadImageFromUrl(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Image load failed"));
      img.src = src;
    });
  }

  async function exportCurrentSvgAsPng() {
    if (state.modalIndex < 0) return;
    const icon = state.filteredIcons[state.modalIndex];
    const v = icon.variants[state.modalVariantIdx] || icon.variants[0];
    if (v.ext !== "SVG") return;

    const size = Number(state.modalPngSize) || 512;
    const baseName = stripExtension(v.source === "global" ? `${v.market}_${v.file}` : v.file);
    const outFilename = `${baseName}_${size}px.png`;

    if (els.modalExportPngBtn) els.modalExportPngBtn.disabled = true;
    showToast(t("toast.exportingPng", { size }));

    let svgBlobUrl = "";
    try {
      const svgText = await fetchTextWithFallback(getVariantActiveUrl(v), getVariantFallbackUrl(v));
      const { svgStr, drawW, drawH } = prepareNormalizedSvg(svgText, size);
      const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      svgBlobUrl = URL.createObjectURL(svgBlob);

      const img = await loadImageFromUrl(svgBlobUrl);
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, size, size);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      const w = drawW || img.naturalWidth || size;
      const h = drawH || img.naturalHeight || size;
      const offsetX = Math.round((size - w) / 2);
      const offsetY = Math.round((size - h) / 2);
      ctx.drawImage(img, offsetX, offsetY, w, h);

      const pngBlob = await new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Canvas toBlob failed"));
        }, "image/png");
      });

      const pngUrl = URL.createObjectURL(pngBlob);
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = outFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(pngUrl), 2000);
      showToast(t("toast.downloaded", { filename: outFilename }));
    } catch {
      showToast(t("toast.exportPngFailed"), true);
    } finally {
      if (svgBlobUrl) URL.revokeObjectURL(svgBlobUrl);
      if (els.modalExportPngBtn) els.modalExportPngBtn.disabled = false;
    }
  }

  async function downloadCurrentIcon() {
    if (state.modalIndex < 0) return;
    const icon = state.filteredIcons[state.modalIndex];
    const v = icon.variants[state.modalVariantIdx] || icon.variants[0];
    const url = getVariantActiveUrl(v);
    const filename = v.source === "global" ? `${v.market}_${v.file}` : v.file;
    try {
      showToast(t("toast.downloading", { filename }));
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
      showToast(t("toast.downloaded", { filename }));
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
      showToast(t("toast.openedInNewTab"));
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
          name: getDisplayAlias(ic),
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
        lines.push(`| \`${ic.displaySymbol}\` | ${getDisplayAlias(ic) || "—"} | ${getDisplayBadge(ic)} | ${u} |`);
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
      state.sourceMode = "synced";
      state.syncedParts = syncedParts;
      buildAllIcons(nvstlyData, globalTsv, globalMeta, globalFeatured);
      renderSubmarketBar();
      updateStatsAndCounts();
      filterAndRender();
      showToast(t("toast.syncSuccess", { count: state.allIcons.length.toLocaleString() }));
    } else {
      showToast(t("toast.syncFailed"), true);
    }

    els.syncBtn.disabled = false;
    iconSvg.classList.remove("spinning");
  }

  /* ========================================================================
     Utilities
     ======================================================================== */
  async function copyText(text, successMsg) {
    const msg = successMsg || t("toast.copied");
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
      showToast(msg);
    } catch {
      showToast(t("toast.copyFailed"), true);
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
    if (els.langSwitch) {
      els.langSwitch.addEventListener("click", (e) => {
        const btn = e.target.closest(".seg-btn");
        if (!btn) return;
        const nextLang = btn.dataset.lang;
        if (nextLang && nextLang !== state.lang) {
          applyLanguage(nextLang, { persist: true, announce: true });
        }
      });
    }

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
      const labels = { auto: t("cdn.auto"), jsdelivr: t("cdn.jsdelivr"), raw: t("cdn.raw") };
      showToast(t("toast.cdnSwitched", { label: labels[state.cdn] || state.cdn }));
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
      showToast(t("toast.favCleared"));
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

    if (els.modalPngSizeGroup) {
      els.modalPngSizeGroup.addEventListener("click", (e) => {
        const btn = e.target.closest(".seg-btn");
        if (!btn) return;
        state.modalPngSize = Number(btn.dataset.pngSize) || 512;
        els.modalPngSizeGroup.querySelectorAll(".seg-btn").forEach((b) => {
          b.classList.toggle("active", Number(b.dataset.pngSize) === state.modalPngSize);
        });
      });
    }

    if (els.modalExportPngBtn) {
      els.modalExportPngBtn.addEventListener("click", exportCurrentSvgAsPng);
    }

    document.querySelectorAll(".btn-copy-inline").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = $(btn.dataset.copyTarget);
        if (target) copyText(target.textContent, t("toast.copied"));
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
      copyText(els.exportTextarea.value, t("toast.copiedFavorites"));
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
      showToast(t("toast.exported", { filename: `nvstly-icons-favorites.${ext}` }));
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
    applyLanguage(state.lang);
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
