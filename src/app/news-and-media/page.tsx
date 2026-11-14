import type { Metadata } from "next";
import Image from "next/image";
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

export default function NewsAndMediaPage() {
  const [featuredArticle, ...articles] = coverage;

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-14 md:pb-14 md:pt-20">
        <p className="mb-4 text-sm font-medium text-primary">News &amp; Media</p>
        <h1 className="font-display text-4xl leading-[1.08] tracking-tight text-foreground md:text-6xl">
          Siklab in the news
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Stories and features on the programs, young leaders, and partnerships
          shaping our work.
        </p>
      </section>

      {featuredArticle && (
        <section
          aria-labelledby="featured-coverage"
          className="mx-auto max-w-7xl px-6 pb-14 md:pb-20"
        >
          <a
            href={featuredArticle.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.025] transition-colors hover:border-primary/30 md:grid-cols-[1.35fr_1fr]"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-foreground/5 md:aspect-auto md:min-h-[25rem]">
              {featuredArticle.image && (
                <CoverageImage src={featuredArticle.image} priority />
              )}
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-primary">
                Featured coverage
              </p>
              <h2
                id="featured-coverage"
                className="font-display text-2xl leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary md:text-4xl"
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

      <section
        aria-labelledby="all-coverage"
        className="border-t border-foreground/10"
      >
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="all-coverage"
                className="font-display text-3xl tracking-tight text-foreground md:text-4xl"
              >
                Stories and features
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Coverage from media outlets and partners.
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              {coverage.length}{" "}
              {coverage.length === 1 ? "story" : "stories"}
            </p>
          </div>

          {articles.length > 0 ? (
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              {articles.map((article) => (
                <a
                  key={article.url}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 flex-col"
                >
                  {article.image && (
                    <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl bg-foreground/5">
                      <CoverageImage src={article.image} />
                    </div>
                  )}
                  <p className="text-xs font-medium text-primary">
                    {article.projectName}
                  </p>
                  <h3 className="mt-2 line-clamp-3 font-display text-xl leading-snug text-foreground transition-colors group-hover:text-primary md:text-2xl">
                    {cleanTitle(article.title)}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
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
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/65 transition-colors group-hover:text-primary">
                    Read coverage
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              ))}
            </div>
          ) : !featuredArticle ? (
            <p className="rounded-2xl border border-foreground/10 px-6 py-10 text-center text-sm text-muted-foreground">
              Media coverage will appear here as it becomes available.
            </p>
          ) : null}
        </div>
      </section>
    </>
  );
}
