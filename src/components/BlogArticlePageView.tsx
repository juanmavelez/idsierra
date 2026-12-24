import { useEffect, useState } from 'react';
import { Check, Copy, MapPin, ThumbsUp } from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { BLOG_ARTICLES, SERVICES } from '../data/siteData';
import type { AppRoute, BlogArticle, ServiceItem } from '../types/site';
import { getBlogTopicTextClass } from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { buttonClass, ForwardArrow, TextLink } from './Button';
import { PageHeader } from './PageHeader';
import { TopicSchematic } from './TechnicalVisuals';

interface BlogArticlePageViewProps {
  article: BlogArticle;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onAskTechnician: (service: ServiceItem | undefined, articleTitle: string) => void;
}

const longDate = new Intl.DateTimeFormat('es-ES', {
  timeZone: 'UTC',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const HELPFUL_STORAGE_KEY = 'idsierra_helpful_articles';

function readHelpfulMap(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(HELPFUL_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export function BlogArticlePageView({
  article,
  onNavigate,
  onAskTechnician,
}: BlogArticlePageViewProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [helpfulMap, setHelpfulMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setHelpfulMap(readHelpfulMap());
  }, []);

  const isHelpful = Boolean(helpfulMap[article.slug]);
  const relatedService = SERVICES.find((s) => s.id === article.relatedServiceId);
  const relatedArticles = BLOG_ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 2);
  const relatedZones = article.relatedZoneSlugs
    .map((slug) => SERVICE_ZONES.find((z) => z.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const handleToggleHelpful = () => {
    const next = { ...helpfulMap, [article.slug]: !isHelpful };
    setHelpfulMap(next);
    try {
      window.localStorage.setItem(HELPFUL_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleCopyCommand = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      <PageHeader
        crumbs={[
          { label: 'Inicio', route: { page: 'home' } },
          { label: 'Blog', route: { page: 'blog' } },
          { label: article.topic },
        ]}
        onNavigate={onNavigate}
        label={
          <span className="text-[15px] font-normal text-[#475569]">
            <span className={`font-bold ${getBlogTopicTextClass(article.topic)}`}>
              {article.topic}
            </span>
            {' · '}
            <time dateTime={article.isoDate}>{article.publishedDate}</time>
            {article.updatedAt !== article.isoDate && (
              <>
                {' · '}
                Actualizado el{' '}
                <time dateTime={article.updatedAt}>
                  {longDate.format(new Date(`${article.updatedAt}T00:00:00Z`))}
                </time>
              </>
            )}
            {' · '}
            <span className="tabular-nums">{article.readingMinutes} min de lectura</span>
            {' · '}
            Nivel {article.difficulty.toLowerCase()}
          </span>
        }
        title={article.title}
        lead={article.excerpt}
        secondaryLead={
          <>
            Por <span className="font-bold text-[#0F172A]">{article.author}</span> ·{' '}
            {article.authorRole}
          </>
        }
      />

      <article className="bg-white">
        <div className="max-w-[820px] mx-auto px-5 md:px-8 pt-8 md:pt-12 pb-14 md:pb-24">
          <TopicSchematic topic={article.topic} slug={article.slug} />

          <div className="mt-10 space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-2xl md:text-[28px] leading-tight tracking-[-0.02em] font-bold text-[#0F172A]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[17px] text-[#334155] leading-8">
                    {paragraph}
                  </p>
                ))}
                {section.steps && (
                  <ol className="pt-1 space-y-3 m-0 p-0 list-none">
                    {section.steps.map((step, idx) => (
                      <li
                        key={step}
                        className="flex items-start gap-3.5 text-[17px] text-[#334155] leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#2563EB] text-white font-display text-[15px] font-extrabold shrink-0"
                        >
                          {idx + 1}
                        </span>
                        <span className="pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                )}
                {section.command && (
                  <div className="mt-3 rounded-2xl overflow-hidden bg-[#F1F5F9]">
                    <div className="px-5 py-2 flex items-center justify-between gap-3 text-[15px] font-semibold text-[#0F172A]">
                      <span>{section.command.label}</span>
                      <button
                        type="button"
                        onClick={() => handleCopyCommand(section.command!.code)}
                        className="inline-flex items-center gap-1.5 min-h-11 text-[#1D4ED8] hover:text-[#1E40AF] font-bold transition-colors cursor-pointer"
                      >
                        {copiedCode === section.command.code ? (
                          <>
                            <Check className="w-4 h-4 text-[#047857]" aria-hidden="true" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            <span>Copiar comando</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="px-5 pb-5 text-[15px] font-mono overflow-x-auto text-[#0F172A]">
                      <code>{section.command.code}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}

            <div className="rounded-[20px] bg-[#ECFDF5] px-7 py-6">
              <div className="text-base font-bold text-[#065F46]">Nuestro consejo</div>
              <p className="mt-1.5 text-[17px] text-[#0F172A] leading-relaxed">
                {article.summaryTip}
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t-2 border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleToggleHelpful}
              aria-pressed={isHelpful}
              className={`inline-flex items-center gap-2 min-h-11 px-5 text-[15px] font-semibold rounded-full transition-colors cursor-pointer w-fit ${
                isHelpful
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
              }`}
            >
              <ThumbsUp className="w-4 h-4" aria-hidden="true" />
              <span>{isHelpful ? 'Marcada como útil' : '¿Te ha resultado útil?'}</span>
            </button>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {relatedService && (
                <TextLink
                  route={{ page: 'service', slug: relatedService.id }}
                  onNavigate={onNavigate}
                >
                  Ver el servicio
                </TextLink>
              )}
              <button
                type="button"
                onClick={() => onAskTechnician(relatedService, article.title)}
                className={buttonClass({ kind: 'primary', size: 'lg' })}
              >
                <span>Hablar con un técnico</span>
                <ForwardArrow />
              </button>
            </div>
          </div>

          {relatedZones.length > 0 && (
            <div className="mt-12 pt-8 border-t-2 border-[#E2E8F0]">
              <h2 className="text-xl font-bold text-[#0F172A]">
                Zonas a las que vamos
              </h2>
              <ul className="mt-2 flex flex-wrap gap-x-7">
                {relatedZones.map((zone) => (
                  <li key={zone.slug}>
                    <AppLink
                      route={{ page: 'zone', slug: zone.slug }}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-2 min-h-11 text-base font-bold text-[#047857] hover:text-[#065F46] transition-colors"
                    >
                      <MapPin className="w-[18px] h-[18px]" strokeWidth={2.2} aria-hidden="true" />
                      <span>{zone.name}</span>
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-12 pt-8 border-t-2 border-[#E2E8F0]">
            <h2 className="text-xl font-bold text-[#0F172A]">Otras guías</h2>
            <ul className="mt-4 border-t-2 border-[#E2E8F0] divide-y-2 divide-[#E2E8F0]">
              {relatedArticles.map((related) => (
                <li key={related.slug}>
                  <AppLink
                    route={{ page: 'article', slug: related.slug }}
                    onNavigate={onNavigate}
                    className="block py-5 hover:text-[#1D4ED8] transition-colors"
                  >
                    <span className="block text-[15px] text-[#475569]">
                      <span className={`font-bold ${getBlogTopicTextClass(related.topic)}`}>
                        {related.topic}
                      </span>{' '}
                      · {related.readingMinutes} min
                    </span>
                    <span className="mt-1 block text-lg font-bold leading-snug">
                      {related.title}
                    </span>
                  </AppLink>
                </li>
              ))}
            </ul>
            <TextLink route={{ page: 'blog' }} onNavigate={onNavigate} className="mt-4">
              Ver todas las guías
            </TextLink>
          </div>
        </div>
      </article>
    </>
  );
}
