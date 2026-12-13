import { getRelativeLocaleUrl } from 'astro:i18n';
import type { Lang } from '../lib/taxonomy';

export const LANGS: Lang[] = ['zh', 'en'];
export const other = (l: Lang): Lang => (l === 'zh' ? 'en' : 'zh');

/** 界面文字 */
const UI = {
  siteTitle: { zh: '为梁杰财发声', en: 'Voices for Jacky Liang' },
  // 大标题里红色突出的名字
  heroName: { zh: '梁杰财', en: 'Jacky Liang' },
  heroPre: { zh: '为', en: 'Voices for' },
  heroPost: { zh: '发声', en: '' },
  // 副标题里加粗的全名
  fullName: { zh: '梁杰财（Jie Cai “Jacky” Liang）', en: 'Jie Cai “Jacky” Liang (梁杰财)' },
  siteSub: {
    zh: '记录为{name}公开发声的名人、政治人物、组织与企业',
    en: 'A record of public figures, politicians, organizations and companies who spoke out for {name}',
  },
  statTotal: { zh: '已收录', en: 'Listed' },
  statStatements: { zh: '次发声', en: 'Statements' },
  statVerified: { zh: '已核实', en: 'Verified' },
  statDonated: { zh: '公开捐款（美元）', en: 'Public donations (USD)' },
  search: { zh: '搜索名字、发言内容……', en: 'Search names or quotes…' },
  ethnicity: { zh: '族裔', en: 'Heritage' },
  category: { zh: '身份', en: 'Background' },
  platform: { zh: '平台', en: 'Platform' },
  status: { zh: '核实', en: 'Status' },
  reset: { zh: '清除筛选', en: 'Clear filters' },
  sort: { zh: '排序', en: 'Sort' },
  sortFirst: { zh: '最早发声', en: 'Earliest first' },
  sortLatest: { zh: '最近发声', en: 'Most recent' },
  showing: { zh: '显示 {n} / {total}', en: 'Showing {n} of {total}' },
  empty: { zh: '没有符合条件的条目', en: 'No matching entries' },
  originalPost: { zh: '原帖', en: 'Original post' },
  originalStatement: { zh: '原声明', en: 'Original statement' },
  archive: { zh: '存档', en: 'Archive' },
  archivePending: { zh: '存档中', en: 'Archive pending' },
  archivePendingTip: { zh: '存档暂未完成，内容以截图为准', en: 'No archived snapshot yet; see the screenshot' },
  noOriginal: { zh: '暂无原帖链接', en: 'No original link yet' },
  source: { zh: '报道', en: 'Source' },
  action: { zh: '行动', en: 'Action' },
  translation: { zh: '译文（非官方）', en: 'Translation (unofficial)' },
  excerpt: { zh: '节选', en: 'Excerpt' },
  excerptTip: { zh: '节选自原文，完整内容请看原帖', en: 'Excerpt; see the original post for the full text' },
  details: { zh: '查看详情', en: 'Details' },
  allStatements: { zh: '共 {n} 次发声 · 查看全部 →', en: '{n} statements · see all →' },
  back: { zh: '← 返回名录', en: '← Back to list' },
  statements: { zh: '发声记录', en: 'Statements' },
  screenshot: { zh: '截图', en: 'Screenshot' },
  note: { zh: '备注', en: 'Note' },
  footer: {
    zh: '每条记录都附出处。标为“待核实”的内容尚未对照原帖确认，引用前请先核实。发现错误或要补充，请在 GitHub 提交。',
    en: 'Every entry cites its sources. Items marked “Pending” have not yet been checked against the original post. To report an error or add an entry, open an issue on GitHub.',
  },
} satisfies Record<string, Record<Lang, string>>;

export const t = (lang: Lang, key: keyof typeof UI, vars: Record<string, string | number> = {}) =>
  UI[key][lang].replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

/** 说明性文字：当前语言优先，没有就用另一种语言 */
export const pick = (obj: Partial<Record<Lang, string>> | undefined, lang: Lang) =>
  obj?.[lang] ?? obj?.[other(lang)] ?? '';

/** 人名：当前语言的名字在前，另一种语言在括号里 */
export const displayName = (name: { en: string; zh?: string }, lang: Lang) => {
  if (!name.zh) return { main: name.en, sub: '' };
  return lang === 'zh' ? { main: name.zh, sub: name.en } : { main: name.en, sub: name.zh };
};

/** 带 base 的站内链接 */
export const href = (lang: Lang, path = '') => getRelativeLocaleUrl(lang, path);

export const fmtDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
