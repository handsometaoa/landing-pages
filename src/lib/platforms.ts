/** 把产品 platform 文案映射成 Phosphor 图标名 */
export function platformIcon(value: string): string {
    const v = value.toLowerCase();
    if (v.includes('windows')) return 'windows-logo';
    if (v.includes('mac') || v.includes('ios')) return 'apple-logo';
    if (v.includes('android')) return 'android-logo';
    if (v.includes('utools')) return 'puzzle-piece';
    if (v.includes('chrome') || v.includes('edge') || v === 'web') return 'globe';
    return 'device-mobile';
}
