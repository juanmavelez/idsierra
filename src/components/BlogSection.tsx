import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/siteData';
import type { BlogArticle, BlogTopic } from '../types/site';
import { getBlogTopicPillClass } from '../utils/categoryTheme';
import { ResilientImage } from './ResilientImage';
import { SafeLineText } from './SafeLineText';

interface BlogSectionProps {
  onOpenArticle: (article: BlogArticle) => void;
}

const TOPICS: BlogTopic[] = [
  'Todos',
  'Hardware',
  'Redes Wi-Fi',
  'Seguridad',
  'Windows',
  'Mantenimiento',
];

export function BlogSection({ onOpenArticle }: BlogSectionProps) {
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

  const showLead = activeTopic === 'Todos' && !query.trim() && filteredArticles.length > 0;
  const leadArticle = showLead ? filteredArticles[0] : null;
  const restArticles = showLead ? filteredArticles.slice(1) : filteredArticles;
  const photoArticles = restArticles.filter((a) => Boolean(a.image));
  const compactArticles = restArticles.filter((a) => !a.image);

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="py-20 md:py-24 bg-white border-y border-[#DDE5F4]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#EEF2FF] text-[#4338CA] border border-[#C7D2FE]">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Guías prácticas</span>
            </div>
            <h2
              id="blog-heading"
              className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
            >
              Blog de soporte técnico
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Guías paso a paso escritas por nuestro equipo técnico para resolver incidencias
              frecuentes de Windows, redes Wi-Fi, copias de seguridad y mantenimiento.
            </p>
          </div>

          <search className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar guía o error"
              aria-label="Buscar artículos del blog técnico"
              className="w-full h-11 pl-10 pr-9 text-[15px] bg-[#F4F7FC] border border-[#DDE5F4] rounded-lg text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-[#4338CA] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpiar búsqueda del blog"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </search>
        </div>

        {/* Interactive Topic Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar guías técnicas por tema"
          className="flex items-center gap-1 p-1 bg-[#EEF2FF] rounded-lg overflow-x-auto max-w-full w-fit mb-10"
        >
          {TOPICS.map((topic) => {
            const isActive = activeTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTopic(topic)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#4338CA] text-white shadow-xs'
                    : 'text-[#312E81] hover:bg-white/70'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="py-16 px-6 text-center border border-[#DDE5F4] rounded-xl bg-[#F4F7FC]">
            <p className="text-base font-medium text-slate-900">
              No hay guías que coincidan con “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveTopic('Todos');
              }}
              className="mt-4 px-4 py-2.5 text-sm font-medium text-slate-900 bg-white border border-[#DDE5F4] rounded-lg hover:bg-[#F4F7FC] transition-colors cursor-pointer"
            >
              Ver todas las guías
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Lead Featured Article */}
            {leadArticle && (
              <article className="grid grid-cols-1 lg:grid-cols-12 border border-[#DDE5F4] rounded-xl overflow-hidden bg-[#F4F7FC] group">
                <button
                  type="button"
                  onClick={() => onOpenArticle(leadArticle)}
                  className="lg:col-span-6 min-h-[260px] lg:min-h-full overflow-hidden bg-[#E8EEF9] text-left cursor-pointer"
                >
                  <ResilientImage
                    src={leadArticle.image || ''}
                    alt={leadArticle.imageAlt || leadArticle.title}
                    fallbackLabel={leadArticle.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </button>
                <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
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
                    <h3 className="mt-3 text-2xl md:text-[28px] font-semibold tracking-tight text-slate-900 leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(leadArticle)}
                        className="text-left hover:text-[#4338CA] transition-colors cursor-pointer"
                      >
                        {leadArticle.title}
                      </button>
                    </h3>
                    <p className="mt-3 text-base text-slate-700 leading-relaxed">
                      {leadArticle.excerpt}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#DDE5F4] flex items-center justify-between gap-4">
                    <div className="text-sm text-slate-600">
                      Por <span className="font-medium text-slate-900">{leadArticle.author}</span> ·{' '}
                      Nivel {leadArticle.difficulty.toLowerCase()}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(leadArticle)}
                      className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#4338CA] hover:text-[#3730A3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Leer guía</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Secondary Photographic Articles (adaptive layout for 1 vs 2+ items) */}
            {photoArticles.length === 1 && (
              <article className="grid grid-cols-1 lg:grid-cols-12 border border-[#DDE5F4] rounded-xl overflow-hidden bg-white group hover:border-[#818CF8] transition-colors">
                <button
                  type="button"
                  onClick={() => onOpenArticle(photoArticles[0])}
                  className="lg:col-span-5 min-h-[240px] lg:min-h-full overflow-hidden bg-[#F4F7FC] cursor-pointer"
                >
                  <ResilientImage
                    src={photoArticles[0].image || ''}
                    alt={photoArticles[0].imageAlt || photoArticles[0].title}
                    fallbackLabel={photoArticles[0].title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </button>
                <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                      <span
                        className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getBlogTopicPillClass(
                          photoArticles[0].topic
                        )}`}
                      >
                        {photoArticles[0].topic}
                      </span>
                      <time dateTime={photoArticles[0].isoDate}>
                        {photoArticles[0].publishedDate}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {photoArticles[0].readingMinutes} min de lectura
                      </span>
                    </div>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(photoArticles[0])}
                        className="text-left hover:text-[#4338CA] transition-colors cursor-pointer"
                      >
                        {photoArticles[0].title}
                      </button>
                    </h3>
                    <p className="mt-3 text-base text-slate-600 leading-relaxed">
                      {photoArticles[0].excerpt}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E8EEF9] flex items-center justify-between gap-4">
                    <span className="text-sm text-slate-500">{photoArticles[0].author}</span>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(photoArticles[0])}
                      className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#4338CA] hover:text-[#3730A3] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Leer guía</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            )}

            {photoArticles.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {photoArticles.map((article) => (
                  <article
                    key={article.slug}
                    className="border border-[#DDE5F4] rounded-xl overflow-hidden bg-white flex flex-col justify-between group hover:border-[#818CF8] transition-colors"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article)}
                        className="block w-full aspect-[4/3] overflow-hidden bg-[#F4F7FC] cursor-pointer"
                      >
                        <ResilientImage
                          src={article.image || ''}
                          alt={article.imageAlt || article.title}
                          fallbackLabel={article.title}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </button>
                      <div className="p-6">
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
                          <span className="tabular-nums">{article.readingMinutes} min</span>
                        </div>
                        <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-slate-900 leading-snug">
                          <button
                            type="button"
                            onClick={() => onOpenArticle(article)}
                            className="text-left hover:text-[#4338CA] transition-colors cursor-pointer"
                          >
                            <SafeLineText text={article.title} />
                          </button>
                        </h3>
                        <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 pt-3 flex items-center justify-between gap-4 border-t border-[#E8EEF9] mt-auto">
                      <span className="text-sm text-slate-500">{article.author}</span>
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article)}
                        className="inline-flex items-center gap-1 text-[15px] font-semibold text-[#4338CA] hover:text-[#3730A3] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Leer guía</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Editorial Compact Knowledge Base Index (adaptive 1/2/3 cols) */}
            {compactArticles.length > 0 && (
              <div className="pt-4">
                <h3 className="text-base font-semibold text-slate-900 mb-4">
                  Más guías rápidas de resolución
                </h3>
                {compactArticles.length === 1 ? (
                  <article className="p-6 md:p-8 border border-[#DDE5F4] rounded-xl bg-[#F9FBFF] hover:bg-white hover:border-[#818CF8] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                        <span
                          className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getBlogTopicPillClass(
                            compactArticles[0].topic
                          )}`}
                        >
                          {compactArticles[0].topic}
                        </span>
                        <time dateTime={compactArticles[0].isoDate}>
                          {compactArticles[0].publishedDate}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {compactArticles[0].readingMinutes} min ·{' '}
                          {compactArticles[0].difficulty}
                        </span>
                      </div>
                      <h4 className="mt-2.5 text-xl font-semibold tracking-tight text-slate-900 leading-snug">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(compactArticles[0])}
                          className="text-left hover:text-[#4338CA] transition-colors cursor-pointer"
                        >
                          {compactArticles[0].title}
                        </button>
                      </h4>
                      <p className="mt-2 text-[15px] text-slate-600 leading-relaxed">
                        {compactArticles[0].excerpt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(compactArticles[0])}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer w-fit"
                    >
                      <span>Leer guía completa</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </article>
                ) : (
                  <div
                    className={`grid grid-cols-1 gap-6 ${
                      compactArticles.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {compactArticles.map((article) => (
                      <article
                        key={article.slug}
                        className="p-6 border border-[#DDE5F4] rounded-xl bg-[#F9FBFF] hover:bg-white hover:border-[#818CF8] transition-colors flex flex-col justify-between gap-5"
                      >
                        <div>
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <span
                              className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getBlogTopicPillClass(
                                article.topic
                              )}`}
                            >
                              {article.topic}
                            </span>
                            <time dateTime={article.isoDate}>{article.publishedDate}</time>
                          </div>
                          <h4 className="mt-2.5 text-lg font-semibold tracking-tight text-slate-900 leading-snug">
                            <button
                              type="button"
                              onClick={() => onOpenArticle(article)}
                              className="text-left hover:text-[#4338CA] transition-colors cursor-pointer"
                            >
                              {article.title}
                            </button>
                          </h4>
                          <p className="mt-2 text-[15px] text-slate-600 leading-relaxed">
                            {article.excerpt}
                          </p>
                        </div>
                        <div className="pt-4 border-t border-[#E8EEF9] flex items-center justify-between gap-2 text-sm">
                          <span className="text-slate-500 tabular-nums">
                            {article.readingMinutes} min · {article.difficulty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenArticle(article)}
                            className="font-semibold text-[#4338CA] hover:text-[#3730A3] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Abrir guía
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
