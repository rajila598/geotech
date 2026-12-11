
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import BreadCrumb from "@/components/Helper/BreadCrumb";
import {
  getAllArticles,
  getArticleBySlug,
} from "@/lib/articles";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <BreadCrumb
        title={article.title}
        subtitle="Blog Details"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blogs", href: "/blog" },
          { label: article.title },
        ]}
      />

      <article className="container mx-auto max-w-4xl px-4 py-16">
        {article.featured_image && (
          <img
            src={article.featured_image}
            alt={article.title}
            className="mb-8 h-auto max-h-[450px] w-full rounded-xl object-cover"
          />
        )}

        <div className="mb-6 text-sm text-gray-500">
          {article.author}
          {article.date &&
            ` • ${new Date(article.date).toLocaleDateString()}`}
        </div>

        <h1 className="mb-8 text-3xl font-bold md:text-4xl">
          {article.title}
        </h1>

        <div className="prose prose-lg max-w-none">
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </div>
      </article>
    </>
  );
}
