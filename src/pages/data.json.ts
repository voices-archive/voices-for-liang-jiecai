import type { APIRoute } from 'astro';
import { getEntities } from '../lib/entities';

/** 所有数据的 JSON 导出（/data.json），供他人引用或以后做图表 */
export const GET: APIRoute = async () => {
  const rows = await getEntities();
  const data = rows.map(({ entry, status, platforms, donation }) => ({
    id: entry.id,
    ...entry.data,
    statements: entry.data.statements.map(({ screenshot, ...s }) => ({ ...s, screenshot: screenshot?.src })),
    status,
    platforms,
    donation_usd: donation,
  }));
  return new Response(JSON.stringify({ generated: new Date().toISOString(), count: data.length, entities: data }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
