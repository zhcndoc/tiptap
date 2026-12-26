import type { PageTag } from '@/lib/page-schema';

export type TagLook = 'neutral' | 'primary' | 'warning';

/** Text, look and optional tooltip and link of one page label. */
export type TagLabel = { text: string; look: TagLook; tooltip?: string; href?: string };

/** The tag type that each inherited plan adds to a latest page. */
export const inheritedPlanTags = {
  'Pilot program': 'restricted',
  'Add-on': 'addon',
  Business: 'business',
  Team: 'team',
  Start: 'start',
  Paid: 'paid',
  'Open source': 'mit',
} as const satisfies Record<string, PageTag['type']>;

/** The tag type that each inherited status adds to a latest page. */
export const inheritedStatusTags = {
  Deprecated: 'deprecated',
  Alpha: 'alpha',
  Beta: 'beta',
} as const satisfies Record<string, PageTag['type']>;

const pricingUrl = 'https://tiptap.dev/pricing';
const pilotProgramUrl = 'https://tiptap.dev/contact-sales?form=pilot-program';
const templateNote = '使用此模板须遵守我们的 Pro 许可证和服务条款。';

/** The label for one tag, or null for a tag that shows nothing. */
export function tagLabel(
  tag: PageTag,
  version: 'latest' | 'v2',
  isTemplate: boolean,
): TagLabel | null {
  return version === 'latest' ? latestTagLabel(tag, isTemplate) : v2TagLabel(tag);
}

/** Latest labels: texts, tooltips and links as in the current docs' page header. */
function latestTagLabel(tag: PageTag, isTemplate: boolean): TagLabel | null {
  const tip = (fallback: string) => tag.tooltip || fallback;
  const license = isTemplate ? templateNote : '';
  const plan = (text: string, look: TagLook, tooltip: string, href = pricingUrl) => ({
    text,
    look,
    tooltip: tip(tooltip),
    href,
  });
  switch (tag.type) {
    case 'paid':
      return plan('付费', 'neutral', '此功能需要付费使用。');
    case 'start':
    case 'beginStart':
      return plan(
        'Start 套餐',
        'neutral',
        `包含在 Start、Team、Business 和 Enterprise 套餐中。${license}`,
      );
    case 'team':
      return plan('Team 套餐', 'neutral', `包含在 Team、Business 和 Enterprise 套餐中。${license}`);
    case 'business':
      return plan('Business 套餐', 'neutral', '包含在 Business 和 Enterprise 套餐中。');
    case 'addon':
      return plan('付费附加组件', 'neutral', '可添加到付费套餐。');
    case 'restricted':
      return plan(
        tag.label || '试用计划',
        'primary',
        '联系我们的团队加入试用计划。',
        pilotProgramUrl,
      );
    case 'mit':
    case 'pro':
      return { text: '开源', look: 'primary', tooltip: tip('采用 MIT 许可证，可免费使用。') };
    case 'alpha':
      return { text: 'Alpha', look: 'primary', tooltip: tip('功能可用，但 API 将会更改。') };
    case 'beta':
      return { text: 'Beta', look: 'primary', tooltip: tip('功能可用，但 API 可能会更改。') };
    case 'experiment':
      return { text: '实验性功能', look: 'neutral', tooltip: tip('可能会更改或移除。') };
    case 'new':
      return { text: '新增', look: 'primary', tooltip: tag.tooltip };
    case 'deprecated':
      return {
        text: '已弃用',
        look: 'warning',
        tooltip: tip('即将移除。请使用本页列出的替代方案。'),
      };
    case 'version':
      return { text: tag.label || '版本', look: 'neutral', tooltip: tag.tooltip };
    default:
      return null;
  }
}

/** v2 labels. */
function v2TagLabel(tag: PageTag): TagLabel | null {
  const tip = (fallback?: string) => tag.tooltip || fallback;
  switch (tag.type) {
    case 'pro':
      return {
        text: 'Pro 扩展',
        look: 'primary',
        tooltip: tip('Pro 扩展需要订阅 Tiptap。'),
      };
    case 'beginStart':
      return { text: 'Start 及以上套餐可用', look: 'neutral', tooltip: tip() };
    case 'start':
      return { text: 'Start 套餐可用', look: 'neutral', tooltip: tip() };
    case 'addon':
      return {
        text: '付费附加组件',
        look: 'neutral',
        tooltip: tip('将此附加组件添加到您的订阅'),
      };
    case 'mit':
      return {
        text: '免费可用',
        look: 'primary',
        tooltip: tip('按照 MIT 许可证免费使用。'),
      };
    case 'team':
      return { text: 'Team 套餐可用', look: 'neutral', tooltip: tip() };
    case 'business':
      return {
        text: 'Business 套餐',
        look: 'neutral',
        tooltip: tip('订阅 Business 或 Enterprise 套餐期间可集成和使用。'),
      };
    case 'ai':
      return { text: 'Content AI', look: 'neutral', tooltip: tip() };
    case 'collaboration':
      return { text: '协作', look: 'neutral', tooltip: tip() };
    case 'documents':
      return { text: '文档', look: 'neutral', tooltip: tip() };
    case 'editor':
      return { text: '编辑器', look: 'neutral', tooltip: tip() };
    case 'new':
      return { text: '新增', look: 'primary', tooltip: tip() };
    case 'beta':
      return { text: 'Beta', look: 'primary', tooltip: tip() };
    case 'alpha':
      return { text: 'Alpha', look: 'primary', tooltip: tip() };
    case 'experiment':
      return { text: '实验性功能', look: 'neutral', tooltip: tip() };
    case 'restricted':
      return {
        text: tag.label || '试用计划',
        look: 'primary',
        tooltip: tip('联系我们的团队加入试用计划。'),
        href: pilotProgramUrl,
      };
    case 'deprecated':
      return {
        text: '已弃用',
        look: 'warning',
        tooltip: tip(
          '此扩展将于 2026 年弃用，由 AI 工具包取代。',
        ),
      };
    case 'version':
      return { text: tag.label || '版本', look: 'neutral', tooltip: tip() };
    default:
      return null;
  }
}

/** The incident severity label, shown for `high` and `critical` only. */
export function severityLabel(severity?: string): TagLabel | null {
  if (severity !== 'high' && severity !== 'critical') return null;
  return {
    text: `严重程度：${severity === 'critical' ? '严重' : '高'}`,
    look: 'warning',
  };
}
