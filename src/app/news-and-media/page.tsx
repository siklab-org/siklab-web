import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pastProjects } from "@/src/data/past-projects";

export const metadata: Metadata = {
  title: "News & Media",
  description:
    "News stories, features, and media coverage of Siklab's programs and youth leaders.",
  openGraph: {
    title: "News & Media | Siklab",
    description:
      "Explore media coverage of Siklab's programs, youth leaders, and partners.",
    url: "https://siklab.org/news-and-media",
  },
};

const coverage = pastProjects
  .flatMap((project) =>
    (project.articles ?? []).map((article, index) => ({
      ...article,
      projectName: project.name,
      projectSubtitle: project.subtitle,
      category: project.category,
      image:
        article.image ??
        project.images?.[index % (project.images.length || 1)],
    })),
  )
  .sort(
    (first, second) =>
      Number.parseInt(second.date ?? "0", 10) -
      Number.parseInt(first.date ?? "0", 10),
  );

const categories = [
  ...new Set(coverage.map((article) => article.category)),
].sort();

function cleanTitle(title: string) {
  return title.replace(/[\u2013\u2014]/g, "-");
}

function CoverageImage({
  src,
  priority = false,
}: {
  src: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt=""
      fill
      unoptimized
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

export default async function NewsAndMediaPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category: selectedCategory } = await searchParams;
  const activeCategory =
    typeof selectedCategory === "string" &&
    categories.some((category) => category === selectedCategory)
      ? selectedCategory
      : undefined;
  const filteredCoverage = activeCategory
    ? coverage.filter((article) => article.category === activeCategory)
    : coverage;
  const [featuredArticle, ...articles] = filteredCoverage;

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-14 md:pb-14 md:pt-20">
        <h1 className="font-display text-4xl leading-[1.08] tracking-tight text-foreground md:text-6xl">
          Siklab in the news
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Stories and features on the programs, young leaders, and partnerships
          shaping our work.
        </p>
      </section>

      <div className="mx-auto max-w-7xl px-6">
        <nav
          aria-label="Filter coverage by project area"
          className="flex gap-6 overflow-x-auto border-y border-foreground/10 py-2 sm:gap-9"
        >
          {[
            { label: "All", category: undefined },
            ...categories.map((category) => ({ label: category, category })),
          ].map(({ label, category }) => {
            const isActive = activeCategory === category;
            const href = category
              ? `/news-and-media?category=${encodeURIComponent(category)}`
              : "/news-and-media";
            const count = category
              ? coverage.filter((article) => article.category === category).length
              : coverage.length;

            return (
              <Link
                key={label}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`relative inline-flex shrink-0 items-center gap-2 py-3 text-sm font-semibold transition-colors hover:text-foreground ${
                  isActive
                    ? "text-foreground after:absolute after:inset-x-0 after:-bottom-[9px] after:h-1 after:bg-primary"
                    : "text-muted-foreground"
                }`}
              >
                {label}
                <span className="text-xs font-normal text-muted-foreground">
                  {count}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {featuredArticle && (
        <section
          aria-labelledby="featured-coverage"
          className="mx-auto max-w-7xl px-6 pb-14 pt-8 md:pb-20 md:pt-12"
        >
          <a
            href={featuredArticle.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid overflow-hidden bg-foreground/[0.025] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:grid-cols-[minmax(0,1.3fr)_minmax(19rem,0.8fr)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-foreground/5 md:aspect-auto md:min-h-[25rem]">
              {featuredArticle.image && (
                <CoverageImage src={featuredArticle.image} priority />
              )}
            </div>
            <div className="flex flex-col justify-center p-6 md:p-8 lg:p-12">
              <p className="text-sm font-semibold text-foreground">
                {featuredArticle.category}
                <span aria-hidden="true" className="px-2 text-muted-foreground">
                  ·
                </span>
                {featuredArticle.projectName}
              </p>
              <h2
                id="featured-coverage"
                className="mt-3 font-display text-2xl leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary md:text-3xl lg:text-4xl"
              >
                {cleanTitle(featuredArticle.title)}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                {featuredArticle.projectSubtitle}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">
                  {featuredArticle.source}
                </span>
                {featuredArticle.date && (
                  <>
                    <span aria-hidden="true" className="text-foreground/25">
                      /
                    </span>
                    <span>{featuredArticle.date}</span>
                  </>
                )}
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Read the story
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </a>
        </section>
      )}

      {articles.length > 0 ? (
        <section
          aria-labelledby="all-coverage"
          className="mx-auto max-w-7xl px-6 pb-20 pt-2 md:pb-28"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2
              id="all-coverage"
              className="font-display text-2xl tracking-tight text-foreground md:text-3xl"
            >
              More stories
            </h2>
            <p className="text-sm text-muted-foreground">
              {articles.length} {articles.length === 1 ? "story" : "stories"}
            </p>
          </div>

          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {articles.map((article) => (
              <a
                key={article.url}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {article.image && (
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden bg-foreground/5">
                    <CoverageImage src={article.image} />
                  </div>
                )}
                <p className="text-sm font-semibold text-foreground">
                  {article.category}
                  <span
                    aria-hidden="true"
                    className="px-2 text-muted-foreground"
                  >
                    ·
                  </span>
                  {article.projectName}
                </p>
                <h3 className="mt-2 line-clamp-3 font-display text-xl leading-snug text-foreground transition-colors group-hover:text-primary md:text-2xl">
                  {cleanTitle(article.title)}
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                  <span>{article.source}</span>
                  {article.date && (
                    <>
                      <span aria-hidden="true" className="text-foreground/25">
                        /
                      </span>
                      <span>{article.date}</span>
                    </>
                  )}
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                  Read coverage
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            ))}
          </div>
        </section>
      ) : !featuredArticle ? (
        <section className="mx-auto max-w-7xl px-6 pb-20 md:pb-28">
          <p className="py-10 text-center text-base text-muted-foreground">
            Media coverage will appear here as it becomes available.
          </p>
        </section>
      ) : null}
    </>
  );
}
