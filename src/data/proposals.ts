// Build-time proposal manifest.
//
// SSoT = the <ProposalLayout> props inside each hand-authored page under
// src/pages/proposal/migrated/*.astro. We read those pages' raw source at
// build time and extract their metadata, so the homepage listing can never
// drift from the pages themselves (no separate hand-maintained manifest).

const sources = import.meta.glob('../pages/proposal/migrated/*.astro', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export interface ProposalMeta {
  slug: string;
  title: string;
  description: string;
  status: string;
  ownerAgent: string;
  updatedAt: string;
}

// Pull a `name="value"` string prop out of the <ProposalLayout ...> opening tag.
// The leading (^|\s) anchor prevents `title` from matching inside `showTitle`.
function prop(tag: string, name: string): string {
  const match = tag.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*"([^"]*)"`, 'm'));
  return match ? match[1] : '';
}

function openingTag(src: string): string {
  const start = src.indexOf('<ProposalLayout');
  if (start === -1) return '';
  const end = src.indexOf('>', start);
  return end === -1 ? src.slice(start) : src.slice(start, end);
}

export const proposals: ProposalMeta[] = Object.entries(sources)
  .map(([path, src]) => {
    const slug = path.split('/').pop()!.replace(/\.astro$/, '');
    const tag = openingTag(src);
    return {
      slug,
      title: prop(tag, 'title') || slug,
      description: prop(tag, 'description'),
      status: prop(tag, 'status'),
      ownerAgent: prop(tag, 'ownerAgent'),
      updatedAt: prop(tag, 'updatedAt'),
    };
  })
  .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));