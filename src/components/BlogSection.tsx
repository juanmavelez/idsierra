import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/siteData';
import type { AppRoute, BlogArticle, BlogTopic } from '../types/site';
import { getBlogTopicPillClass } from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { SafeLineText } from './SafeLineText';
import { ScrollableTabs } from './ScrollableTabs';
import { TopicSchematic } from './TechnicalVisuals';

interface BlogSectionProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onOpenArticle: (article: BlogArticle) => void;
  headingAs?: 'h1' | 'h2';
  variant?: 'home' | 'full';
}

const TOPICS: BlogTopic[] = [
  'Todos',
  'Hardware',
  'Redes Wi-Fi',
  'Seguridad',
  'Windows',
  'Mantenimiento',
];

export function BlogSection({
  onNavigate,
  headingAs = 'h2',
  variant = 'full',
}: BlogSectionProps) {
  const HeadingTag = headingAs;
  const [activeTopic, setActiveTopic] = useState<BlogTopic>('Todos');
  const [query, setQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesTopic = activeTopic === 'Todos' || article.topic === activeTopic;
      if (!matchesTopic) return false;
      if (!normalized) return true;
      return (
        article.title.toLowerCase().includes(normalized) ||
        article.excerpt.toLowerCase().includes(normalized) ||
        article.topic.toLowerCase().includes(normalized)
      );
    });
  }, [activeTopic, query]);

  if (variant === 'home') {
    const leadArticle = BLOG_ARTICLES[0];
    const secondaryArticles = BLOG_ARTICLES.slice(1, 3);

    return (
      <section
        id="blog"
        aria-labelledby="blog-heading"
        className="py-16 md:py-20 bg-[#F8FAFC] border-t border-[#E2E8F0]"
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#047857]">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Guías técnicas del taller</span>
              </div>
              <HeadingTag
                id="blog-heading"
                className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-[#0F172A]"
              >
                Blog de soporte técnico
              </HeadingTag>
              <p className="mt-2.5 text-base text-[#475569] leading-relaxed">
                Guías paso a paso para diagnosticar discos SSD, cobertura Wi-Fi y copias de
                seguridad antes de llamar al técnico.
              </p>
            </div>
            <AppLink
              route={{ page: 'blog' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              <span>Ver las {BLOG_ARTICLES.length} guías y buscador</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>

          <article className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E8F0] rounded-2xl overflow-hidden bg-white">
            <div className="lg:col-span-5">
              <TopicSchematic topic={leadArticle.topic} />
            </div>
            <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#475569]">
                  <span
                    className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getBlogTopicPillClass(
                      leadArticle.topic
                    )}`}
                  >
                    {leadArticle.topic}
                  </span>
                  <time dateTime={leadArticle.isoDate}>{leadArticle.publishedDate}</time>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{leadArticle.readingMinutes} min de lectura</span>
                </div>
                <h3 className="mt-3 text-xl md:text-2xl font-semibold tracking-tight text-[#0F172A] leading-snug">
                  <AppLink
                    route={{ page: 'article', slug: leadArticle.slug }}
                    onNavigate={onNavigate}
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    {leadArticle.title}
                  </AppLink>
                </h3>
                <p className="mt-2.5 text-[15px] text-[#475569] leading-relaxed">
                  {leadArticle.excerpt}
                </p>
              </div>
              <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                <span className="text-sm text-[#475569]">
                  Nivel {leadArticle.difficulty.toLowerCase()} · Incluye comando PowerShell
                </span>
                <AppLink
                  route={{ page: 'article', slug: leadArticle.slug }}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
                >
                  <span>Leer guía</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>
              </div>
            </div>
          </article>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryArticles.map((article) => (
              <article
                key={article.slug}
                className="p-6 border border-[#E2E8F0] rounded-2xl bg-white hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-[#475569]">
                    <span
                      className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getBlogTopicPillClass(
                        article.topic
                      )}`}
                    >
                      {article.topic}
                    </span>
                    <time dateTime={article.isoDate}>{article.publishedDate}</time>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.readingMinutes} min</span>
                  </div>
                  <h3 className="mt-3 text-lg md:text-xl font-semibold tracking-tight text-[#0F172A] leading-snug">
                    <AppLink
                      route={{ page: 'article', slug: article.slug }}
                      onNavigate={onNavigate}
                      className="hover:text-[#2563EB] transition-colors"
                    >
                      <SafeLineText text={article.title} />
                    </AppLink>
                  </h3>
                  <p className="mt-2 text-[15px] text-[#475569] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-[#475569]">
                    Nivel {article.difficulty.toLowerCase()}
                  </span>
                  <AppLink
                    route={{ page: 'article', slug: article.slug }}
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
                  >
                    <span>Leer guía</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </AppLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const showLead = activeTopic === 'Todos' && !query.trim() && filteredArticles.length > 0;
  const leadArticle = showLead ? filteredArticles[0] : null;
  const restArticles = showLead ? filteredArticles.slice(1) : filteredArticles;

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="py-16 md:py-20 bg-white border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <HeadingTag
              id="blog-heading"
              className="text-3xl md:text-4xl font-semibold tracking-tight text-[#0F172A]"
            >
              Blog de soporte técnico
            </HeadingTag>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              Guías paso a paso escritas por nuestro equipo técnico para resolver incidencias
              frecuentes de Windows, redes Wi-Fi, copias de seguridad y mantenimiento.
            </p>
          </div>

          <search className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar guía o error"
              aria-label="Buscar artículos del blog técnico"
              className="w-full h-11 pl-10 pr-9 text-[15px] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:bg-white focus:border-[#2563EB] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpiar búsqueda del blog"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </search>
        </div>

        <div className="mb-10">
          <ScrollableTabs
            items={TOPICS}
            activeItem={activeTopic}
            onSelect={setActiveTopic}
            ariaLabel="Filtrar guías técnicas por tema"
          />
        </div>

        {filteredArticles.length === 0 ? (
          <div className="py-16 px-6 text-center border border-[#E2E8F0] rounded-xl bg-[#F8FAFC]">
            <p className="text-base font-medium text-[#0F172A]">
              No hay guías que coincidan con “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveTopic('Todos');
              }}
              className="mt-4 px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              Ver todas las guías
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {leadArticle && (
              <article className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E8F0] rounded-2xl overflow-hidden bg-[#F8FAFC]">
                <div className="lg:col-span-5">
                  <TopicSchematic topic={leadArticle.topic} />
                </div>
                <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-[#475569]">
                      <span
                        className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getBlogTopicPillClass(
                          leadArticle.topic
                        )}`}
                      >
                        {leadArticle.topic}
                      </span>
                      <time dateTime={leadArticle.isoDate}>{leadArticle.publishedDate}</time>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{leadArticle.readingMinutes} min de lectura</span>
                    </div>
                    <h2 className="mt-3 text-2xl md:text-[28px] font-semibold tracking-tight text-[#0F172A] leading-snug">
                      <AppLink
                        route={{ page: 'article', slug: leadArticle.slug }}
                        onNavigate={onNavigate}
                        className="hover:text-[#2563EB] transition-colors"
                      >
                        {leadArticle.title}
                      </AppLink>
                    </h2>
                    <p className="mt-3 text-base text-[#334155] leading-relaxed">
                      {leadArticle.excerpt}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                    <div className="text-sm text-[#475569]">
                      Por <span className="font-medium text-[#0F172A]">{leadArticle.author}</span> ·{' '}
                      Nivel {leadArticle.difficulty.toLowerCase()}
                    </div>
                    <AppLink
                      route={{ page: 'article', slug: leadArticle.slug }}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Leer guía</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </AppLink>
                  </div>
                </div>
              </article>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restArticles.map((article) => (
                <article
                  key={article.slug}
                  className="p-6 border border-[#E2E8F0] rounded-2xl bg-[#F8FAFC] hover:bg-white hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center gap-2 text-sm text-[#475569]">
                      <span
                        className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getBlogTopicPillClass(
                          article.topic
                        )}`}
                      >
                        {article.topic}
                      </span>
                      <time dateTime={article.isoDate}>{article.publishedDate}</time>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#0F172A] leading-snug">
                      <AppLink
                        route={{ page: 'article', slug: article.slug }}
                        onNavigate={onNavigate}
                        className="hover:text-[#2563EB] transition-colors"
                      >
                        <SafeLineText text={article.title} />
                      </AppLink>
                    </h3>
                    <p className="mt-2 text-[15px] text-[#475569] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-sm">
                    <span className="text-[#475569] tabular-nums">
                      {article.readingMinutes} min · {article.difficulty}
                    </span>
                    <AppLink
                      route={{ page: 'article', slug: article.slug }}
                      onNavigate={onNavigate}
                      className="font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
                    >
                      Abrir guía →
                    </AppLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
