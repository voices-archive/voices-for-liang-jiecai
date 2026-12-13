import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** 只接受 http(s) 链接，防止 javascript: 等协议被渲染成可点击链接 */
const webUrl = z.url({ protocol: /^https?$/ });
import { keysOf, INSTITUTIONS } from './lib/taxonomy';

/*
 * 数据规则。每次 build 都会用这里的规则检查 data/entities/ 下的每个文件，
 * 不符合就报错、不发布。
 *
 * 每个实体一个文件夹：data/entities/<id>/index.yaml
 * 该实体的截图放在同一个文件夹里，在 yaml 里用 ./文件名 引用。
 */

const text = z
  .strictObject({ zh: z.string().min(1).optional(), en: z.string().min(1).optional() })
  .refine((t) => t.zh || t.en, { message: '至少填写 zh 或 en 其中一种' });

const statement = ({ image }: { image: any }) =>
  z
    .strictObject({
      date: z.coerce.date(),
      platform: z.enum(keysOf('platforms')),
      url: webUrl.optional(), // 原帖 / 原声明
      archive_url: webUrl.optional(), // archive.org 等存档
      archive_pending: z.boolean().default(false), // true = 存档还没拿到（X 常见），页面显示“存档中”
      screenshot: image().optional(), // 同文件夹里的截图
      quote: z.string().min(1).max(800).optional(), // 原文，原样保留
      quote_lang: z.enum(keysOf('languages')).optional(),
      excerpt: z.boolean().default(false), // true = 只摘录了部分原文，页面显示“节选”
      translations: z
        .strictObject({ zh: z.string().min(1).optional(), en: z.string().min(1).optional() })
        .optional(), // 非官方译文
      action: text.optional(), // 捐款、参加游行等行动的说明
      donation_usd: z.number().positive().optional(),
      sources: z.array(z.strictObject({ name: z.string(), url: webUrl })).default([]), // 报道来源
      verification: z.strictObject({
        status: z.enum(keysOf('statuses')),
        by: z.string().optional(),
        date: z.coerce.date().optional(),
        note: z.string().optional(),
      }),
    })
    .superRefine((s, ctx) => {
      if (s.excerpt && !s.quote)
        ctx.addIssue({ code: 'custom', path: ['excerpt'], message: '有 quote 才能标记 excerpt' });
      if (s.quote && !s.quote_lang)
        ctx.addIssue({ code: 'custom', path: ['quote_lang'], message: '有 quote 时必须填写 quote_lang' });
      if (s.quote_lang && s.translations && s.quote_lang in s.translations)
        ctx.addIssue({ code: 'custom', path: ['translations'], message: `译文不能和原文同为 ${s.quote_lang}` });
      if (!s.url && !s.archive_url && s.sources.length === 0)
        ctx.addIssue({ code: 'custom', path: ['sources'], message: '必须至少有一个出处：url、archive_url 或 sources' });
      if (s.archive_pending && s.archive_url)
        ctx.addIssue({ code: 'custom', path: ['archive_pending'], message: '已有 archive_url 时去掉 archive_pending' });
      if (!s.quote && !s.action)
        ctx.addIssue({ code: 'custom', path: ['quote'], message: 'quote 和 action 至少填一个' });
    });

const entities = defineCollection({
  loader: glob({
    pattern: '*/index.yaml',
    base: './data/entities',
    generateId: ({ entry }) => entry.split('/')[0], // 文件夹名就是 id
  }),
  schema: ({ image }) =>
    z
      .strictObject({
        name: z.strictObject({ en: z.string().min(1), zh: z.string().min(1).optional() }),
        category: z.array(z.enum(keysOf('categories'))).min(1), // 身份，可多选
        ethnicity: z.array(z.enum(keysOf('ethnicities'))).min(1).optional(),
        role: text.optional(), // 具体身份，写身份标签说不出来的信息，例如“纽约州州长”“BTS 队长”
        statements: z.array(statement({ image })).min(1),
      })
      .superRefine((e, ctx) => {
        const isPerson = e.category.some((c) => !INSTITUTIONS.includes(c));
        if (isPerson && !e.ethnicity)
          ctx.addIssue({ code: 'custom', path: ['ethnicity'], message: '个人必须填写 ethnicity（不确定就填 [unspecified]）' });
        if (!isPerson && e.ethnicity)
          ctx.addIssue({ code: 'custom', path: ['ethnicity'], message: '机构（organization / company / government）不填 ethnicity' });
      }),
});

export const collections = { entities };
