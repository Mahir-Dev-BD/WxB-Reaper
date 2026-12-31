import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { dataService } from '../../lib/dataService';
import type { NewsArticle } from '../../types/database';
import { NewsArticleModal } from './NewsArticleModal';

function ArticleImage({
  src,
  srcSet,
  sizes,
  alt,
  category,
}: {
  src: string;
  srcSet?: string;
  sizes: string;
  alt: string;
  category: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full flex items-center justify-center bg-[#14141B] text-[#7F7F8C] text-xs font-mono"
        aria-label={alt}
      >
        <span>{category}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={1200}
      height={896}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function NewsSection() {
  const articles = useMemo(() => dataService.getNewsArticles(), []);
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const [featured, ...secondary] = articles;

  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="bg-[#0B0B0F] py-20 sm:py-28 lg:py-32 border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <p className="text-xs font-mono tracking-[0.12em] text-[#C81E2B] mb-3">
              <span>Latest News</span>
              <span className="mx-2 text-white/25" aria-hidden="true">
                ·
              </span>
              <span className="text-[#A8A8B3]">Demo Content</span>
            </p>
            <h2
              id="news-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F2F2F0] leading-[0.95]"
            >
              News &amp; Announcements
            </h2>
          </div>

          <p className="text-xs font-mono text-[#7F7F8C] max-w-xs md:text-right">
            Preview entries illustrating editorial layout prior to live CMS
            publishing.
          </p>
        </div>

        {/* Asymmetric editorial grid: 1 prominent lead + 2 stacked secondary */}
        {featured && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Lead Story */}
            <article className="group lg:col-span-7 wxb-surface wxb-surface-hover flex flex-col overflow-hidden">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#0D0D12] border-b border-white/8">
                <ArticleImage
                  src={featured.thumbnailUrl}
                  srcSet={featured.thumbnailSrcSet}
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  alt={featured.thumbnailAlt}
                  category={featured.category}
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#A8A8B3]">
                    <span className="text-[#C81E2B]">{featured.category}</span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span>{featured.publishedAt}</span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#F2F2F0] leading-[1.02] text-balance group-hover:text-white transition-colors">
                    {featured.title}
                  </h3>

                  <p className="mt-3.5 text-sm sm:text-base text-[#A8A8B3] leading-relaxed max-w-2xl">
                    {featured.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveArticle(featured)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#F2F2F0] group-hover:text-[#DC2634] transition-colors self-start cursor-pointer"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Secondary Stories Column */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {secondary.map((article) => (
                <article
                  key={article.id}
                  className="group wxb-surface wxb-surface-hover flex flex-col sm:flex-row lg:flex-col flex-1 overflow-hidden"
                >
                  <div className="sm:w-2/5 lg:w-full aspect-[4/3] sm:aspect-auto sm:min-h-[200px] lg:min-h-0 lg:aspect-[16/8] shrink-0 overflow-hidden bg-[#0D0D12] border-b sm:border-b-0 sm:border-r lg:border-r-0 lg:border-b border-white/8">
                    <ArticleImage
                      src={article.thumbnailUrl}
                      srcSet={article.thumbnailSrcSet}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 40vw, 38vw"
                      alt={article.thumbnailAlt}
                      category={article.category}
                    />
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#A8A8B3]">
                        <span className="text-[#C81E2B]">{article.category}</span>
                        <span aria-hidden="true" className="text-white/25">
                          ·
                        </span>
                        <span>{article.publishedAt}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold text-[#F2F2F0] leading-[1.05] text-balance">
                        {article.title}
                      </h3>

                      <p className="mt-2 text-sm text-[#A8A8B3] leading-relaxed">
                        {article.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#F2F2F0] group-hover:text-[#DC2634] transition-colors self-start cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      <NewsArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </section>
  );
}
