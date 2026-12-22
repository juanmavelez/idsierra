import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, MapPin, ThumbsUp } from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { BLOG_ARTICLES, SERVICES } from '../data/siteData';
import type { AppRoute, BlogArticle, ServiceItem } from '../types/site';
import { getBlogTopicPillClass } from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { ResilientImage } from './ResilientImage';

interface BlogArticlePageViewProps {
  article: BlogArticle;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onAskTechnician: (service: ServiceItem | undefined, articleTitle: string) => void;
}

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
    <div className="bg-white">
      <article className="max-w-[820px] mx-auto px-5 md:px-8 py-12 md:py-16">
        <nav
          aria-label="Migas de pan"
          className="text-sm text-slate-500 mb-6 flex flex-wrap items-center gap-2"
        >
          <AppLink
            route={{ page: 'home' }}
            onNavigate={onNavigate}
            className="hover:text-slate-900 hover:underline underline-offset-4"
          >
            Inicio
          </AppLink>
          <span aria-hidden="true">/</span>
          <AppLink
            route={{ page: 'blog' }}
            onNavigate={onNavigate}
            className="hover:text-slate-900 hover:underline underline-offset-4"
          >
            Blog técnico
          </AppLink>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-medium">{article.topic}</span>
        </nav>

        <header>
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <span
              className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getBlogTopicPillClass(
                article.topic
              )}`}
            >
              {article.topic}
            </span>
            <time dateTime={article.isoDate}>{article.publishedDate}</time>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.readingMinutes} min de lectura</span>
            <span aria-hidden="true">·</span>
            <span>Nivel {article.difficulty.toLowerCase()}</span>
          </div>

          <h1 className="mt-3 text-[clamp(1.85rem,3.4vw,2.6rem)] font-bold tracking-tight text-slate-900 leading-tight">
            {article.title}
          </h1>

          <p className="mt-4 text-lg text-slate-600 leading-relaxed">{article.excerpt}</p>

          <div className="mt-5 pt-4 border-t border-[#DDE5F4] text-sm text-slate-500">
            Por <span className="font-medium text-slate-900">{article.author}</span> ·{' '}
            {article.authorRole}
          </div>
        </header>

        {article.image && (
          <div className="mt-8 aspect-[16/9] rounded-xl overflow-hidden border border-[#DDE5F4] bg-[#E8EEF9]">
            <ResilientImage
              src={article.image}
              alt={article.imageAlt || article.title}
              fallbackLabel={article.title}
              loading="eager"
              fetchPriority="high"
              width={1000}
              height={563}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="mt-10 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-slate-900">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base text-slate-700 leading-7">
                  {paragraph}
                </p>
              ))}
              {section.steps && (
                <ol className="pt-1 space-y-2.5 pl-1">
                  {section.steps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-base text-slate-700 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-semibold text-[#4338CA] tabular-nums pt-1.5 shrink-0">
                        {idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              )}
              {section.command && (
                <div className="mt-3 border border-[#312E81] rounded-lg overflow-hidden bg-[#1E1B4B] text-slate-100">
                  <div className="px-4 py-2 bg-[#17153B] border-b border-[#312E81] flex items-center justify-between gap-2 text-sm text-indigo-200">
                    <span>{section.command.label}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyCommand(section.command!.code)}
                      className="inline-flex items-center gap-1.5 text-indigo-100 hover:text-white transition-colors cursor-pointer"
                    >
                      {copiedCode === section.command.code ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#6EE7B7]" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar comando</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 text-sm font-mono overflow-x-auto">
                    <code>{section.command.code}</code>
                  </pre>
                </div>
              )}
            </section>
          ))}

          <div className="p-5 bg-[#EEF2FF] border border-[#C7D2FE] rounded-xl">
            <div className="text-sm font-semibold text-[#312E81]">
              Recomendación de ID Sierra
            </div>
            <p className="mt-1.5 text-[15px] text-slate-700 leading-relaxed">
              {article.summaryTip}
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#DDE5F4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleToggleHelpful}
            aria-pressed={isHelpful}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer w-fit ${
              isHelpful
                ? 'bg-[#1E1B4B] text-white border-[#1E1B4B]'
                : 'bg-white text-slate-700 border-[#DDE5F4] hover:bg-[#F4F7FC]'
            }`}
          >
            <ThumbsUp className="w-4 h-4" aria-hidden="true" />
            <span>{isHelpful ? 'Marcada como útil' : '¿Te ha resultado útil?'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {relatedService && (
              <AppLink
                route={{ page: 'service', slug: relatedService.id }}
                onNavigate={onNavigate}
                className="px-4 py-2 text-sm font-medium text-[#312E81] bg-[#EEF2FF] hover:bg-[#E0E7FF] border border-[#C7D2FE] rounded-lg transition-colors"
              >
                Ver servicio relacionado
              </AppLink>
            )}
            <button
              type="button"
              onClick={() => onAskTechnician(relatedService, article.title)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors cursor-pointer"
            >
              <span>Consultar con un técnico</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {relatedZones.length > 0 && (
          <div className="mt-10 pt-8 border-t border-[#DDE5F4]">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">
              Zonas donde realizamos este servicio
            </h2>
            <div className="flex flex-wrap gap-3">
              {relatedZones.map((zone) => (
                <AppLink
                  key={zone.slug}
                  route={{ page: 'zone', slug: zone.slug }}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#3730A3] bg-[#EEF2FF] hover:bg-[#E0E7FF] border border-[#C7D2FE] rounded-lg transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#4338CA]" aria-hidden="true" />
                  <span>{zone.name}</span>
                </AppLink>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 pt-8 border-t border-[#DDE5F4]">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">Otras guías relacionadas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedArticles.map((related) => (
              <AppLink
                key={related.slug}
                route={{ page: 'article', slug: related.slug }}
                onNavigate={onNavigate}
                className="block text-left p-4 border border-[#DDE5F4] rounded-lg hover:border-[#C7D2FE] hover:bg-[#F4F7FC] transition-colors"
              >
                <div className="text-sm text-slate-500">
                  {related.topic} · {related.readingMinutes} min
                </div>
                <div className="mt-1 text-[15px] font-semibold text-slate-900 leading-snug">
                  {related.title}
                </div>
              </AppLink>
            ))}
          </div>
          <AppLink
            route={{ page: 'blog' }}
            onNavigate={onNavigate}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Ver todas las guías del blog</span>
          </AppLink>
        </div>
      </article>
    </div>
  );
}
