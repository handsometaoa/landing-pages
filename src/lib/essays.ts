import { getCollection, type CollectionEntry } from 'astro:content';
import { withBase } from './site';

export type Essay = CollectionEntry<'essays'>;

/** 已发布随笔，按发布日期倒序 */
export async function getEssays(): Promise<Essay[]> {
    const all = await getCollection('essays', ({ data }) => !data.draft);
    return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function essayPath(slug: string): string {
    return withBase(`/essays/${slug}/`);
}

/** 2026.12.14，与站点其它等宽日期保持一致 */
export function formatEssayDate(date: Date): string {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`;
}

/** 粗略估算阅读时长：中文约 350 字/分钟，英文约 200 词/分钟，最少 1 分钟 */
export function essayMinutes(body: string | undefined): number {
    const text = (body ?? '')
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/[#>*_`~]/g, ' ');
    const cjk = text.match(/[\u3400-\u9fff]/g)?.length ?? 0;
    const words = text
        .replace(/[\u3400-\u9fff]/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;
    return Math.max(1, Math.round(cjk / 350 + words / 200));
}
