import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';

export type Lang = 'zh' | 'en';
export type Label = Record<Lang, string>;

export interface Taxonomy {
  categories: Record<string, Label>;
  ethnicities: Record<string, Label>;
  platforms: Record<string, Label>;
  languages: Record<string, Label>;
  statuses: Record<string, Label>;
}

// 在 Node 里读取（content.config.ts 和页面构建时都在 Node 里运行）
export const taxonomy: Taxonomy = parse(
  readFileSync(resolve(process.cwd(), 'data/taxonomy.yaml'), 'utf8'),
);

/** 把某一组选项的 key 变成 z.enum 需要的元组 */
export const keysOf = (group: keyof Taxonomy) =>
  Object.keys(taxonomy[group]) as [string, ...string[]];

/** 机构类身份；不属于这几类的都算个人 */
export const INSTITUTIONS = ['organization', 'company', 'government'];

export const label = (group: keyof Taxonomy, key: string, lang: Lang) =>
  taxonomy[group][key]?.[lang] ?? key;
