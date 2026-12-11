
import Link from "next/link";
import BreadCrumb from "@/components/Helper/BreadCrumb";
import { getAllArticles } from "@/lib/articles";

const Page = () => {
  const articles = getAllArticles();

  return (
    <>
      <BreadCrumb
        title="Blogs"
        subtitle="Blogs"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blogs" },
        ]}
      />

      <section className="container mx-auto px-4 py-16">
        <div className="mb-10">
          <h2 className="text-3xl font-bold">
            Latest Articles
          </h2>
          <p className="mt-2 text-gray-500">
            Explore our latest news, insights and updates.
          </p>
        </div>

        {articles.length === 0 ? (
          <p>No articles have been published yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                href={`/blog/${article.slug}`}
                key={article.slug}
                className="group overflow-hidden rounded-xl border shadow-sm transition hover:shadow-lg"
              >
                {article.featured_image && (
                  <img
                    src={article.featured_image}
                    alt={article.title}
                    className="h-56 w-full object-cover transition group-hover:scale-105"
                  />
                )}

                <div className="p-5">
                  <p className="mb-3 text-sm text-gray-500">
                    {article.date
                      ? new Date(article.date).toLocaleDateString()
                      : ""}
                    {article.author && ` • ${article.author}`}
                  </p>

                  <h3 className="mb-3 text-xl font-semibold">
                    {article.title}
                  </h3>

                  <p className="line-clamp-3 text-gray-500">
                    {article.description}
                  </p>

                  <span className="mt-5 inline-block font-semibold text-teal-600">
                    Read More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Page;
