import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/siteData';
import type { AppRoute, BlogArticle, BlogTopic } from '../types/site';
import { getBlogTopicTextClass } from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { buttonClass, TextLink } from './Button';
import { SafeLineText } from './SafeLineText';
import { ScrollableTabs } from './ScrollableTabs';
import { SectionHeader } from './SectionHeader';
import { TopicSchematic } from './TechnicalVisuals';

interface BlogSectionProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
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

function ArticleMeta({
  article,
  withLevel = false,
}: {
  article: BlogArticle;
  withLevel?: boolean;
}) {
  return (
    <div className="text-[15px] text-[#475569]">
      <span className={`font-bold ${getBlogTopicTextClass(article.topic)}`}>{article.topic}</span>
      {' · '}
      <time dateTime={article.isoDate}>{article.publishedDate}</time>
      {' · '}
      <span className="tabular-nums">{article.readingMinutes} min</span>
      {withLevel && <> · Nivel {article.difficulty.toLowerCase()}</>}
    </div>
  );
}

export function BlogSection({ onNavigate, variant = 'full' }: BlogSectionProps) {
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
      <section id="blog" aria-labelledby="blog-heading" className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24">
          <SectionHeader
            className="mb-10"
            label="Guías del taller"
            id="blog-heading"
            title="Blog de soporte técnico"
            lead="Guías paso a paso para revisar tú mismo el disco, el Wi-Fi y las copias de seguridad antes de llamar al técnico."
            action={
              <TextLink route={{ page: 'blog' }} onNavigate={onNavigate}>
                Ver las {BLOG_ARTICLES.length} guías y buscador
              </TextLink>
            }
          />

          <div className="flex flex-wrap gap-x-10 gap-y-10">
            <article className="flex-[1.3_1_460px] min-w-0">
              <TopicSchematic topic={leadArticle.topic} slug={leadArticle.slug} />
              <div className="mt-5">
                <ArticleMeta article={leadArticle} />
              </div>
              <h3 className="mt-2.5 text-[28px] leading-[1.15] tracking-[-0.02em] font-bold">
                <AppLink
                  route={{ page: 'article', slug: leadArticle.slug }}
                  onNavigate={onNavigate}
                  className="hover:text-[#1D4ED8] transition-colors"
                >
                  {leadArticle.title}
                </AppLink>
              </h3>
              <p className="mt-3 text-[17px] leading-relaxed text-[#475569]">{leadArticle.excerpt}</p>
              <TextLink
                route={{ page: 'article', slug: leadArticle.slug }}
                onNavigate={onNavigate}
                className="mt-1"
              >
                Leer guía
              </TextLink>
            </article>

            <div className="flex-[1_1_380px] min-w-0 flex flex-col divide-y-2 divide-[#E2E8F0]">
              {secondaryArticles.map((article, index) => (
                <article
                  key={article.slug}
                  className={`${index === 0 ? 'pb-7' : 'pt-7'}`}
                >
                  <ArticleMeta article={article} />
                  <h3 className="mt-2.5 text-[22px] leading-tight tracking-[-0.015em] font-bold">
                    <AppLink
                      route={{ page: 'article', slug: article.slug }}
                      onNavigate={onNavigate}
                      className="hover:text-[#1D4ED8] transition-colors"
                    >
                      <SafeLineText text={article.title} />
                    </AppLink>
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#475569]">{article.excerpt}</p>
                  <TextLink
                    route={{ page: 'article', slug: article.slug }}
                    onNavigate={onNavigate}
                    className="mt-1"
                  >
                    Leer guía
                  </TextLink>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const showLead = activeTopic === 'Todos' && !query.trim() && filteredArticles.length > 0;
  const leadArticle = showLead ? filteredArticles[0] : null;
  const restArticles = showLead ? filteredArticles.slice(1) : filteredArticles;

  return (
    <section id="blog" aria-label="Guías del blog" className="bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-6 pb-14 md:pb-24">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 mb-10">
          <ScrollableTabs
            items={TOPICS}
            activeItem={activeTopic}
            onSelect={setActiveTopic}
            ariaLabel="Filtrar guías técnicas por tema"
          />
          <search className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-5 h-5 text-[#475569] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar guía o error"
              aria-label="Buscar guías del blog"
              className="w-full min-h-12 pl-11 pr-11 text-base bg-white border-2 border-[#94A3B8] rounded-xl text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpiar búsqueda del blog"
                className="absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </search>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="py-14 px-6 text-center rounded-3xl bg-[#F1F5F9]">
            <p className="text-lg font-bold text-[#0F172A]">
              No hay guías que coincidan con “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveTopic('Todos');
              }}
              className={`mt-5 ${buttonClass({ kind: 'nav', size: 'md' })}`}
            >
              Ver todas las guías
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {leadArticle && (
              <article className="flex flex-wrap items-center gap-x-12 gap-y-8">
                <div className="flex-[1_1_380px] min-w-0">
                  <TopicSchematic topic={leadArticle.topic} slug={leadArticle.slug} />
                </div>
                <div className="flex-[1.1_1_420px] min-w-0">
                  <ArticleMeta article={leadArticle} />
                  <h2 className="mt-3 text-[clamp(26px,2.6vw,34px)] leading-[1.15] tracking-[-0.02em] font-bold">
                    <AppLink
                      route={{ page: 'article', slug: leadArticle.slug }}
                      onNavigate={onNavigate}
                      className="hover:text-[#1D4ED8] transition-colors"
                    >
                      {leadArticle.title}
                    </AppLink>
                  </h2>
                  <p className="mt-3 text-[17px] leading-relaxed text-[#334155]">
                    {leadArticle.excerpt}
                  </p>
                  <p className="mt-3 text-[15px] text-[#475569]">
                    Por <span className="font-bold text-[#0F172A]">{leadArticle.author}</span> ·
                    Nivel {leadArticle.difficulty.toLowerCase()}
                  </p>
                  <TextLink
                    route={{ page: 'article', slug: leadArticle.slug }}
                    onNavigate={onNavigate}
                    className="mt-2"
                  >
                    Leer guía
                  </TextLink>
                </div>
              </article>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restArticles.map((article) => (
                <article
                  key={article.slug}
                  className="card-lift flex flex-col gap-3 rounded-3xl bg-[#F1F5F9] p-7"
                >
                  <ArticleMeta article={article} />
                  <h3 className="text-xl leading-snug tracking-[-0.015em] font-bold">
                    <AppLink
                      route={{ page: 'article', slug: article.slug }}
                      onNavigate={onNavigate}
                      className="hover:text-[#1D4ED8] transition-colors"
                    >
                      <SafeLineText text={article.title} />
                    </AppLink>
                  </h3>
                  <p className="text-base leading-relaxed text-[#475569]">{article.excerpt}</p>
                  <div className="mt-auto pt-3 border-t-2 border-[#CBD5E1] flex flex-wrap items-center justify-between gap-x-4 text-[15px] text-[#475569]">
                    <span className="tabular-nums">
                      {article.readingMinutes} min · {article.difficulty}
                    </span>
                    <TextLink
                      route={{ page: 'article', slug: article.slug }}
                      onNavigate={onNavigate}
                    >
                      Leer guía
                    </TextLink>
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
