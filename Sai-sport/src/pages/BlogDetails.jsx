import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
} from "lucide-react";

import BlogCTA from "../components/blog/BlogCTA";
import { BLOG_POSTS, getBlogBySlug } from "../data/blogData";
import { useBlogDetailsAnimations } from "../hooks/useBlogAnimations";

const parsePointSection = (section, index) => {
  const rawHeading = section.heading || "";
  const match = rawHeading.match(/^(\d+)\.\s+(.+)$/);
  const numValue = match ? Number(match[1]) : index + 1;
  return {
    number: String(numValue).padStart(2, "0"),
    title: match ? match[2] : rawHeading,
  };
};

const ArticlePointBlock = ({ section, pointIndex }) => {
  const { number, title } = parsePointSection(section, pointIndex);
  const showDesktopDivider = pointIndex >= 2;
  const showMobileDivider = pointIndex >= 1;

  return (
    <section
      className={`blog-point-item flex h-full flex-col ${
        showDesktopDivider ? "md:pt-7" : showMobileDivider ? "pt-6 md:pt-0" : ""
      }`}
    >
      {(showMobileDivider || showDesktopDivider) && (
        <div
          aria-hidden="true"
          className={`blog-point-divider mb-6 h-px w-full bg-[#102638]/12 sm:mb-7 ${
            !showDesktopDivider ? "md:hidden" : ""
          }`}
        />
      )}

      <div className="flex-1">
        <div className="mb-3">
          <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <span className="blog-point-num font-heading block text-[28px] font-black leading-none tracking-[-0.02em] text-[#38834B] sm:text-[32px] lg:text-[36px] will-change-transform">
              {number}
            </span>
          </span>
        </div>

        <h2 className="blog-point-heading font-heading text-[21px] font-bold leading-[1.28] tracking-[-0.02em] text-[#243B60] sm:text-[23px] lg:text-[24px]">
          {title}
        </h2>

        <div className="mt-3.5 space-y-3.5">
          {section.paragraphs?.map((paragraph, pIdx) => (
            <p
              key={pIdx}
              className="blog-point-body text-[16px] leading-[1.78] text-[#4A535D] lg:text-[16.5px]"
            >
              {paragraph}
            </p>
          ))}

          {section.bullets && section.bullets.length > 0 && (
            <div className="blog-highlight-box mt-4 rounded-[6px] bg-[#F5F8F6] px-4 py-4 sm:px-5 sm:py-[18px]">
              {section.bulletHeading && (
                <h3 className="blog-point-subheading font-heading mb-2.5 text-[15px] font-semibold leading-[1.35] text-[#243B60] lg:text-[15.5px]">
                  {section.bulletHeading}
                </h3>
              )}

              <ul className="space-y-2.5">
                {section.bullets.map((bullet, bIdx) => {
                  const isStructured =
                    typeof bullet === "object" && bullet !== null;
                  return (
                    <li
                      key={bIdx}
                      className="blog-highlight-item flex items-start gap-2.5 text-[15px] leading-[1.62] lg:text-[15.5px]"
                    >
                      <CheckCircle2
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="mt-[4px] shrink-0 text-[#38834B]"
                      />
                      {isStructured ? (
                        <span className="font-normal text-[#4A535D]">
                          <strong className="font-semibold text-[#243B60]">
                            {bullet.keyword}
                          </strong>
                          {bullet.text}
                        </span>
                      ) : (
                        <span className="font-normal text-[#4A535D]">
                          {bullet}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const BlogDetailsContent = ({ article }) => {
  const pageRef = useRef(null);
  useBlogDetailsAnimations(pageRef, article.id);

  const titleWords = article.title.split(" ");
  const introSection = article.sections[0];
  const remainingSections = article.sections.slice(1);
  const lastSection = remainingSections[remainingSections.length - 1];
  const hasSeparateConclusion = Boolean(
    lastSection?.heading && /^conclusion\b/i.test(lastSection.heading)
  );
  const bodyPoints = hasSeparateConclusion
    ? remainingSections.slice(0, -1)
    : remainingSections;
  const conclusionSection = hasSeparateConclusion ? lastSection : null;

  const relatedArticles = BLOG_POSTS.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 3);

  return (
    <main ref={pageRef} className="w-full overflow-x-clip bg-white pt-[85px]">
      {/* Article Header — Full Container Width Aligned with Navbar */}
      <header className="bg-white pt-8 pb-6 sm:pt-9 sm:pb-7 lg:pt-10 lg:pb-7">
        <div className="site-container">
          <nav aria-label="Breadcrumb" className="blog-detail-meta mb-3.5">
            <ol className="flex flex-wrap items-center gap-2 text-[12.5px] leading-none">
              <li>
                <Link
                  to="/"
                  className="font-medium text-[#60656B] transition-colors duration-200 hover:text-[#38834B]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#60656B]/45">
                /
              </li>
              <li>
                <Link
                  to="/blog"
                  className="font-medium text-[#60656B] transition-colors duration-200 hover:text-[#38834B]"
                >
                  Blog
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#60656B]/45">
                /
              </li>
              <li aria-current="page" className="font-semibold text-[#243B60]">
                {article.title}
              </li>
            </ol>
          </nav>

          <div className="blog-detail-meta mb-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#60656B]">
            <span className="font-semibold uppercase tracking-[0.14em] text-[#38834B]">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar
                size={14}
                strokeWidth={1.8}
                className="text-[#38834B]"
                aria-hidden="true"
              />
              <time dateTime="2025-02-05">{article.date}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock
                size={14}
                strokeWidth={1.8}
                className="text-[#38834B]"
                aria-hidden="true"
              />
              <span>{article.readTime}</span>
            </span>
          </div>

          <h1 className="font-heading w-full text-[28px] font-black leading-[1.18] tracking-[-0.025em] text-[#243B60] sm:text-[32px] md:text-[34px] lg:text-[length:clamp(1.75rem,2.2vw,2.45rem)]">
            {titleWords.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="mr-[0.25em] inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom"
              >
                <span className="blog-detail-title-word inline-block will-change-transform">
                  {word}
                </span>
              </span>
            ))}
          </h1>
        </div>
      </header>

      {/* Wide Cover Image + Full-Width Intro + Row-Based Equal-Height Two-Column Grid */}
      <article className="pb-12 sm:pb-14 lg:pb-14">
        <div className="site-container">
          {/* Wide Cover Image (~480-500px Desktop) */}
          <div className="blog-detail-cover-wrap w-full overflow-hidden rounded-[8px] bg-[#0E1E32]">
            <img
              src={article.image}
              alt={article.alt || article.title}
              loading="eager"
              decoding="async"
              style={{ objectPosition: article.objectPosition || "50% 42%" }}
              className="blog-detail-cover-img h-[250px] w-full object-cover will-change-transform sm:h-[360px] md:h-[410px] lg:h-[480px] xl:h-[500px]"
            />
          </div>

          {/* Full-Container-Width Introductory Paragraphs */}
          {introSection && (
            <div className="mt-7 w-full border-b border-[#102638]/12 pb-6 sm:mt-8 sm:pb-7">
              <div className="w-full space-y-3.5">
                {introSection.paragraphs?.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className={`blog-detail-intro leading-[1.76] ${
                      pIdx === 0
                        ? "text-[17px] font-medium text-[#243B60] sm:text-[18px]"
                        : "text-[16px] text-[#4A535D] lg:text-[16.5px]"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Row-Based Equal-Height Two-Column Grid (01|02, 03|04, 05|06...) */}
          {bodyPoints.length > 0 && (
            <div className="blog-points-grid mt-7 grid grid-cols-1 items-stretch gap-y-7 md:grid-cols-[repeat(2,minmax(0,1fr))] md:gap-x-10 md:gap-y-8 lg:mt-8 lg:gap-x-[60px] lg:gap-y-[32px]">
              {bodyPoints.map((section, idx) => (
                <ArticlePointBlock
                  key={section.heading || idx}
                  section={section}
                  pointIndex={idx}
                />
              ))}
            </div>
          )}

          {/* Separate Full-Width Conclusion Section Below Grid */}
          {conclusionSection && (
            <section className="blog-conclusion-block mt-9 w-full rounded-[8px] bg-[#F5F8F6] p-6 sm:mt-10 sm:p-8 lg:px-9 lg:py-8">
              <span
                aria-hidden="true"
                className="blog-conclusion-line mb-3.5 block h-[2px] w-10 origin-left bg-[#38834B]"
              />

              <h2 className="blog-point-heading font-heading text-[24px] font-bold leading-[1.24] tracking-[-0.02em] text-[#243B60] sm:text-[27px] lg:text-[29px]">
                {conclusionSection.heading}
              </h2>

              <div className="mt-3.5 space-y-3.5">
                {conclusionSection.paragraphs?.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="blog-point-body text-[16px] leading-[1.78] text-[#4A535D] lg:text-[16.5px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          )}

          {/* Bottom Back Navigation */}
          <div className="mt-9 border-t border-[#102638]/10 pt-7">
            <Link
              to="/blog"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#243B60] transition-colors duration-250 hover:text-[#38834B] focus:outline-none focus-visible:text-[#38834B]"
            >
              <ArrowLeft
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                className="text-[#38834B] transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
              />
              <span>Back to All Articles</span>
            </Link>
          </div>
        </div>
      </article>

      {/* More Articles Section */}
      <section
        aria-label="More Articles"
        className="more-articles-section border-y border-[#102638]/[0.07] bg-[#F6F8F7] py-12 sm:py-14"
      >
        <div className="site-container">
          <div className="more-articles-header mb-8 flex items-end justify-between gap-4">
            <h2 className="font-heading text-[28px] font-bold tracking-[-0.02em] text-[#243B60] sm:text-[34px]">
              More <span className="text-[#38834B]">Articles.</span>
            </h2>
            <Link
              to="/blog"
              className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#38834B] transition-colors duration-250 hover:text-[#243B60] focus:outline-none focus-visible:underline"
            >
              <span>View All</span>
              <ArrowRight
                size={15}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((item) => (
              <Link
                key={item.id}
                to={`/blog/${item.slug}`}
                className="group block overflow-hidden rounded-[8px] border border-[#102638]/[0.08] bg-white transition-colors duration-300 hover:border-[#38834B]/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38834B]"
              >
                <div className="more-article-mask h-[200px] overflow-hidden bg-[#0E1E32] will-change-[clip-path,opacity]">
                  <img
                    src={item.image}
                    alt={item.alt || item.title}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.objectPosition || "50% 40%" }}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </div>
                <div className="p-5">
                  <time
                    dateTime="2025-02-05"
                    className="block text-[12px] font-medium text-[#60656B]"
                  >
                    {item.date}
                  </time>
                  <h3 className="font-heading mt-1.5 text-[18px] font-bold leading-[1.32] text-[#243B60] transition-colors duration-250 group-hover:text-[#38834B]">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Distinct Inset Sage-Green CTA Banner Separated from Footer */}
      <BlogCTA />
    </main>
  );
};

const BlogDetails = () => {
  const { slug } = useParams();
  const article = getBlogBySlug(slug);

  if (!article) {
    return (
      <main className="w-full overflow-x-clip bg-white pt-[85px]">
        <section
          aria-label="Article Not Found"
          className="site-container py-20 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#38834B]">
            ARTICLE UNAVAILABLE
          </p>
          <h1 className="font-heading mt-3 text-[34px] font-black leading-[1.1] tracking-[-0.025em] text-[#243B60] sm:text-[42px]">
            Article Not Found
          </h1>
          <p className="mx-auto mt-3 max-w-[480px] text-[15px] leading-[1.65] text-[#60656B]">
            The requested blog article could not be located. Return to our
            editorial journal to explore all stories and insights.
          </p>
          <div className="mt-7">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-[8px] bg-[#243B60] px-6 py-3 text-[13.5px] font-semibold text-white transition-colors duration-250 hover:bg-[#38834B]"
            >
              <ArrowLeft size={16} strokeWidth={1.9} aria-hidden="true" />
              <span>Back to Blog</span>
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return <BlogDetailsContent key={article.id} article={article} />;
};

export default BlogDetails;
