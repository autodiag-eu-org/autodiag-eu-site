import type { ReactNode } from 'react';
import type { LegalContent } from '@/content/legal';

/** **gras**, adresses e-mail et vercel.com cliquables */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|[\w.]+@[\w-]+\.\w+|\bvercel\.com\b)/).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i} className="text-white">{part.slice(2, -2)}</strong>;
    if (part.includes('@')) return <a key={i} href={`mailto:${part}`} className="text-cyan hover:underline">{part}</a>;
    if (part === 'vercel.com') return <a key={i} href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-cyan hover:underline">{part}</a>;
    return part;
  });
}

function blocks(lines: string[]): ReactNode[] {
  const out: ReactNode[] = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l === '[[') {
      const end = lines.indexOf(']]', i);
      out.push(<div key={i} className="rounded-2xl border border-border bg-glass p-6 backdrop-blur-md">{blocks(lines.slice(i + 1, end))}</div>);
      i = end;
    } else if (l.startsWith('- ') || l.startsWith('1. ')) {
      const mark = l.startsWith('- ') ? '- ' : '1. ';
      const items: string[] = [];
      while (lines[i]?.startsWith(mark)) items.push(lines[i++].slice(mark.length));
      i--;
      const List = mark === '- ' ? 'ul' : 'ol';
      out.push(<List key={i} className={`mt-3 list-inside space-y-2 ${mark === '- ' ? 'list-disc' : 'list-decimal'}`}>{items.map((t) => <li key={t}>{inline(t)}</li>)}</List>);
    } else if (l.startsWith('### ')) {
      out.push(<h3 key={i} className="mb-2 font-semibold text-white">{l.slice(4)}</h3>);
    } else if (l.startsWith('~~')) {
      out.push(<p key={i} className="pt-4 text-sm text-secondary/60">{l.slice(2)}</p>);
    } else out.push(<p key={i} className="mt-3 first:mt-0">{inline(l)}</p>);
  }
  return out;
}

export function LegalText({ content }: { content: LegalContent }) {
  const lines = content.body.split('\n').map((l) => l.trim()).filter(Boolean);
  const sections: { heading: string | null; lines: string[] }[] = [];
  for (const l of lines) {
    if (l.startsWith('## ')) sections.push({ heading: l.slice(3), lines: [] });
    else { if (!sections.length) sections.push({ heading: null, lines: [] }); sections[sections.length - 1].lines.push(l); }
  }
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold sm:text-4xl">{content.title}</h1>
      <div className="space-y-8 text-secondary leading-relaxed">
        {sections.map((s) => (
          <section key={s.heading ?? 'intro'}>
            {s.heading && <h2 className="mb-4 text-xl font-semibold text-white">{s.heading}</h2>}
            <div className="space-y-4">{blocks(s.lines)}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
