import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './taxonomy';
import { pick, other } from '../i18n/ui';

export type Entity = CollectionEntry<'entities'>;
export type Statement = Entity['data']['statements'][number];

/** 由多次发声推导出的汇总字段 */
export function summarize(e: Entity) {
  const s = [...e.data.statements].sort((a, b) => +b.date - +a.date);
  const statuses = s.map((x) => x.verification.status);
  const status = statuses.includes('disputed') ? 'disputed' : statuses.every((x) => x === 'verified') ? 'verified' : 'pending';
  return {
    statements: s,
    latest: s[0].date,
    first: s[s.length - 1].date, // 第一次发声
    platforms: [...new Set(s.map((x) => x.platform))],
    status,
    donation: s.reduce((n, x) => n + (x.donation_usd ?? 0), 0),
  };
}

export async function getEntities() {
  const all = await getCollection('entities');
  return all
    .map((e) => ({ entry: e, ...summarize(e) }))
    // 默认排序：最早发声的在前
    .sort((a, b) => +a.first - +b.first || a.entry.data.name.en.localeCompare(b.entry.data.name.en));
}

/** 引用展示：永远显示原文；原文语言与当前语言不同且有译文时，附上译文 */
export function quoteView(s: Statement, lang: Lang) {
  if (!s.quote) return null;
  const translation = s.quote_lang !== lang ? s.translations?.[lang] : undefined;
  return { original: s.quote, lang: s.quote_lang, excerpt: s.excerpt, translation };
}

/** 构建时提醒缺翻译的说明文字（不阻止发布） */
export function missingTranslations(entities: Entity[]) {
  const out: string[] = [];
  for (const e of entities) {
    const check = (label: string, obj?: Partial<Record<Lang, string>>) => {
      if (obj && (!obj.zh || !obj.en)) out.push(`${e.id}: ${label} 缺 ${!obj.zh ? 'zh' : 'en'}`);
    };
    if (e.data.role) check('role', e.data.role);
    e.data.statements.forEach((s, i) => check(`statements[${i}].action`, s.action));
  }
  return out;
}

export { pick, other };
