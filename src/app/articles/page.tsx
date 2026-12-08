import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articles | RapFarsi Rating",
  description: "Articles from Behroozreview.",
};

const articlesUrl = "https://behroozqa.wordpress.com/";

export default function ArticlesPage() {
  return (
    <main className="page-shell flex flex-1 flex-col gap-4 pb-10 sm:gap-6 sm:pb-12">
      <header className="card flex flex-wrap items-center justify-between gap-4 p-4 sm:p-6">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.3em] text-foreground/55">Behroozreview</p>
          <h1 className="mt-2 text-3xl leading-none" style={{ fontFamily: "var(--font-title)" }}>
            Articles
          </h1>
        </div>
        <a className="button button-primary" href={articlesUrl} target="_blank" rel="noreferrer">
          Open original site
        </a>
      </header>

      <section className="card flex-1 overflow-hidden">
        <iframe
          className="block h-[calc(100dvh-13rem)] min-h-[36rem] w-full border-0 bg-white"
          src={articlesUrl}
          title="Behroozreview articles"
        />
      </section>
    </main>
  );
}
