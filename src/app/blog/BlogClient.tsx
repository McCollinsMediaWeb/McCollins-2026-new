"use client";

import React from "react";
import Link from "next/link";
import styles from "./page.module.css";
import Image from "next/image";

interface Article {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  readTime: string;
  tags: string;
  theme: "dark" | "light";
  blogUrl: string;
  photo?: string;
}

interface BlogClientProps {
  initialBlogs: any[];
  initialCategories?: string[];
  initialPage?: number;
  initialCategory?: string;
}

export default function BlogClient({
  initialBlogs,
  initialCategories = [],
  initialPage = 1,
  initialCategory = "All",
}: BlogClientProps) {
  const POSTS_PER_PAGE = 6;

  // Categories list starting with "All", followed strictly by categories defined in the blogs-category collection
  const categoriesList = [
    "All",
    ...Array.from(
      new Set(
        initialCategories.filter(
          (c) => c && c.trim().toLowerCase() !== "all"
        )
      )
    ),
  ];

  const matchedCategory = categoriesList.find(
    (c) => c.trim().toLowerCase() === initialCategory.trim().toLowerCase()
  );
  const selectedCategory = matchedCategory || "All";

  // Transform backend blogs into displayable Articles
  const articles: Article[] = initialBlogs.map((blog, index) => {
    const wordCount = (blog.content || "").trim().split(/\s+/).length;
    const readTimeVal = Math.max(3, Math.ceil(wordCount / 200));
    const themeVal = index % 3 === 0 ? "light" : "dark";

    return {
      id: blog.id || blog._id,
      number: (index + 1).toString().padStart(2, "0"),
      category: blog.category || "General",
      title: blog.title || "Untitled Blog Story",
      description: blog.shortContent || blog.description || "Read our latest thoughts and insights from the team.",
      readTime: `${readTimeVal} min read`,
      tags: blog.tags || "MCC Insights",
      theme: themeVal,
      blogUrl: blog.blogUrl || "",
      photo: blog.photo || ""
    };
  });

  // Featured Article is always the latest one (index 0) if it matches selection
  const latestArticle = articles[0];
  const hasArticles = articles.length > 0;

  const showFeatured = hasArticles && (
    selectedCategory === "All" || 
    selectedCategory.trim().toLowerCase() === (latestArticle.category || "").trim().toLowerCase()
  );

  // Filter latest thinking articles (excluding the featured one)
  const filteredGridArticles = articles.filter((article, index) => {
    if (index === 0 && hasArticles) return false; // Exclude featured article from grid list

    if (selectedCategory === "All") return true;

    return (article.category || "").trim().toLowerCase() === selectedCategory.trim().toLowerCase();
  });

  const getBlogPostHref = (blogUrl: string, id: string) => {
    return blogUrl ? `/blog/${blogUrl}` : `/blog/${id}`;
  };

  const getBlogListHref = (page: number, category: string) => {
    const params = new URLSearchParams();
    if (category !== "All") {
      params.set("category", category);
    }
    if (page > 1) {
      params.set("page", String(page));
    }
    const query = params.toString();
    return query ? `/blog?${query}` : "/blog";
  };

  const totalPages = Math.ceil(filteredGridArticles.length / POSTS_PER_PAGE);
  const currentPage = totalPages > 0 ? Math.min(Math.max(1, initialPage), totalPages) : 1;
  const paginatedArticles = filteredGridArticles.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);

  return (
    <div className={styles.blogContainer}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <span className={styles.heroTag}>MCC INSIGHTS / AI SEARCH, SOCIAL & GROWTH</span>
          <h1 className={styles.heroHeading}>
            Marketing clarity for the AI-shaped buyer journey.
          </h1>
          <p className={styles.heroDesc}>
            A premium blog hub for UAE and GCC brands navigating AI discovery, SEO, AEO, GEO, content systems, creator strategy, automation, and digital growth.
          </p>
          <a href="/contact" className={styles.strategistBtn}>
            Talk to a strategist
          </a>
        </div>

        {/* Hero Banner Featured card (Right Column) */}
        {hasArticles && (
          <Link
            href={getBlogPostHref(latestArticle.blogUrl, latestArticle.id)}
            className={styles.featuredCard}
          >
            <div className={styles.featuredCardNumber}>01</div>
            <span className={styles.featuredCardTag}>LATEST INSIGHT</span>
            <h2 className={styles.featuredCardTitle}>
              {latestArticle.title}
            </h2>
            <p className={styles.featuredCardDesc}>
              {latestArticle.description}
            </p>
            <div className={styles.visibilityBadge}>
              {latestArticle.category}
            </div>
          </Link>
        )}
      </section>

      {/* Explorer / Category Section */}
      <section className={styles.exploreSection}>
        <div className={styles.exploreContainer}>
          <h2 className={styles.exploreTitle}>Explore by decision moment</h2>
          <p className={styles.exploreDesc}>
            Built for buyers who search, compare, ask AI, check LinkedIn, and then shortlist.
          </p>

          {/* Category Filter Pills */}
          <div className={styles.filterPillsRow}>
            {categoriesList.map((category) => (
              <Link
                key={category}
                href={getBlogListHref(1, category)}
                scroll={false}
                className={`${styles.filterPill} ${selectedCategory.trim().toLowerCase() === category.trim().toLowerCase() ? styles.activePill : ""}`}
              >
                {category}
              </Link>
            ))}
          </div>

          {/* Featured Article Card (01) */}
          {showFeatured && (
            <Link
              href={getBlogPostHref(latestArticle.blogUrl, latestArticle.id)}
              className={styles.articleCard}
            >
              <div className={styles.cardGraphicBox} style={latestArticle.photo ? { padding: 0 } : {}}>
                {latestArticle.photo ? (
                  <div style={{ position: "relative", width: "100%", height: "100%" }}>
                    <Image
                      src={latestArticle.photo}
                      alt={latestArticle.title}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                ) : (
                  <div>
                    <div className={styles.graphicLine}></div>
                    <div className={styles.graphicTitle}>{latestArticle.category.toUpperCase()}</div>
                    <div className={styles.graphicSubtext}>{latestArticle.tags}</div>
                  </div>
                )}
              </div>

              <div className={styles.cardContentBox}>
                <div>
                  <span className={styles.cardBadge}>Featured</span>
                  <h3 className={styles.cardTitle}>{latestArticle.title}</h3>
                  <p className={styles.cardDesc}>
                    {latestArticle.description}
                  </p>
                </div>

                <div className={styles.cardFooter}>
                  <span className={styles.cardMeta}>
                    {latestArticle.category} &bull; {latestArticle.readTime} &bull; {latestArticle.tags}
                  </span>
                  <span className={styles.readBtn}>Read article</span>
                </div>
              </div>
            </Link>
          )}

          {/* Latest Thinking Section */}
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Latest thinking</h2>
            <p className={styles.sectionDesc}>
              A structured library of our stories and guides fetched live from the backend.
            </p>
          </div>

          {/* Vertical Cards Grid */}
          <div className={styles.gridList}>
            {paginatedArticles.length > 0 ? (
              paginatedArticles.map((article) => (
                <Link
                  key={article.id}
                  href={getBlogPostHref(article.blogUrl, article.id)}
                  className={styles.gridCard}
                >
                  {/* Card top graphic block */}
                  <div className={`${styles.cardTopBlock} ${article.theme === "dark" ? styles.cardTopBlockDark : styles.cardTopBlockLight}`} style={article.photo ? { padding: 0 } : {}}>
                    {article.photo ? (
                      <div style={{ position: "relative", width: "100%", height: "100%" }}>
                        <Image
                          src={article.photo}
                          alt={article.title}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    ) : (
                      <>
                        <div className={styles.topBlockLine}></div>
                        <div className={styles.topBlockNumber}>{article.number}</div>
                      </>
                    )}
                  </div>

                  {/* Card content body */}
                  <div className={styles.cardBody}>
                    <div>
                      <span className={styles.cardBodyTag}>{article.category}</span>
                      <h3 className={styles.cardBodyTitle}>{article.title}</h3>
                      <p className={styles.cardBodyDesc}>{article.description}</p>
                    </div>

                    <div className={styles.cardBodyFooter}>
                      <span className={styles.cardBodyMeta}>
                        {article.readTime} &bull; {article.tags}
                      </span>
                      <span className={styles.cardBodyArrow}>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="7" y1="17" x2="17" y2="7"></line>
                          <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className={styles.noData}>No articles found in this category.</div>
            )}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <nav className={styles.pagination} aria-label="Blog pagination">
              {currentPage > 1 ? (
                <Link
                  href={getBlogListHref(currentPage - 1, selectedCategory)}
                  className={styles.pageBtn}
                >
                  &larr; Prev
                </Link>
              ) : (
                <span className={`${styles.pageBtn} ${styles.disabledPageBtn}`} aria-disabled="true">
                  &larr; Prev
                </span>
              )}

              {Array.from({ length: totalPages }, (_, index) => {
                const pageNum = index + 1;
                const isActive = currentPage === pageNum;
                return (
                  <Link
                    key={pageNum}
                    href={getBlogListHref(pageNum, selectedCategory)}
                    aria-current={isActive ? "page" : undefined}
                    className={`${styles.pageBtn} ${isActive ? styles.activePageBtn : ""}`}
                  >
                    {pageNum}
                  </Link>
                );
              })}

              {currentPage < totalPages ? (
                <Link
                  href={getBlogListHref(currentPage + 1, selectedCategory)}
                  className={styles.pageBtn}
                >
                  Next &rarr;
                </Link>
              ) : (
                <span className={`${styles.pageBtn} ${styles.disabledPageBtn}`} aria-disabled="true">
                  Next &rarr;
                </span>
              )}
            </nav>
          )}

        </div>
      </section>
    </div>
  );
}
