"use client";

import React, { useEffect, useRef, useState } from 'react';
import BlogCard from './BlogCard';
import Button from '@/components/global/Button';
import type { BlogCardPost } from '@/lib/blogCard';

type Props = {
  posts: BlogCardPost[];
  hasMore: boolean;
  total: number;
  categories: string[];
};

type BlogPageResponse = {
  posts: BlogCardPost[];
  hasMore: boolean;
  total: number;
  categories: string[];
};

async function fetchBlogPage(skip: number, query: string, category: string | null, signal: AbortSignal) {
  const params = new URLSearchParams({ skip: String(skip) });
  if (query) params.set('query', query);
  if (category) params.set('category', category);

  const response = await fetch(`/api/blog?${params}`, { signal });
  if (!response.ok) throw new Error('Failed to fetch blog posts');
  return response.json() as Promise<BlogPageResponse>;
}

export default function BlogListingFiltersClient({ posts: initialPosts, hasMore: initialHasMore, total: initialTotal, categories: initialCategories }: Props) {
  const [posts, setPosts] = useState(initialPosts);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [total, setTotal] = useState(initialTotal);
  const [categories, setCategories] = useState(initialCategories);
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef(false);
  const requestRef = useRef<AbortController | null>(null);
  const activeFilterKey = useRef(JSON.stringify(['', null]));

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 250);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    const filterKey = JSON.stringify([debounced.trim(), selectedCategory]);
    if (activeFilterKey.current === filterKey) return;
    activeFilterKey.current = filterKey;

    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    loadingRef.current = true;
    setIsLoading(true);
    setHasError(false);

    fetchBlogPage(0, debounced.trim(), selectedCategory, controller.signal)
      .then((page) => {
        setPosts(page.posts);
        setHasMore(page.hasMore);
        setTotal(page.total);
        setCategories(page.categories);
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name !== 'AbortError') setHasError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          loadingRef.current = false;
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [debounced, selectedCategory]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore || isLoading || hasError) return;

    const observer = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting || loadingRef.current) return;

      loadingRef.current = true;
      setIsLoading(true);
      const controller = new AbortController();
      requestRef.current = controller;

      fetchBlogPage(posts.length, debounced.trim(), selectedCategory, controller.signal)
        .then((page) => {
          setPosts((current) => [...current, ...page.posts]);
          setHasMore(page.hasMore);
          setTotal(page.total);
          setCategories(page.categories);
        })
        .catch((error: unknown) => {
          if (error instanceof Error && error.name !== 'AbortError') setHasError(true);
        })
        .finally(() => {
          if (!controller.signal.aborted) {
            loadingRef.current = false;
            setIsLoading(false);
          }
        });
    }, { rootMargin: '300px' });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [posts.length, hasMore, isLoading, hasError, debounced, selectedCategory]);

  return (
    <div>
      <div className="sticky top-16 z-40 bg-white/95 py-3 backdrop-blur-md md:top-20">
      {/* Category filters - above input on mobile, below on sm+ */}
      <div className="mb-3 flex flex-wrap gap-4 sm:gap-5">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition whitespace-nowrap ${
            selectedCategory === null
              ? 'bg-linear-to-r from-accent-from to-accent-to text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-linear-to-r from-accent-from to-accent-to text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mb-0">
        <label htmlFor="blog-search" className="sr-only">Search posts</label>
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
          <div className="relative w-full max-w-lg">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            <input
              id="blog-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, category or excerpt"
              className="w-full rounded-full border border-gray-200 px-12 pr-14 py-3.5 text-sm sm:text-base transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
              aria-label="Search blog posts"
            />

            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-gray-600 shadow hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
              >
                <span aria-hidden className="text-base">×</span>
              </button>
            )}
          </div>

          <div className="text-xs sm:text-base font-medium text-gray-700 whitespace-nowrap">
            Showing {posts.length} of {total}
          </div>
        </div>
      </div>
      </div>

      {posts.length === 0 && !isLoading ? (
        <div className="py-12 text-center">
          <div className="mx-auto max-w-xl px-4">
            <p className="text-2xl font-semibold text-gray-800">Sorry! no articles match your search.</p>
            <p className="mt-3 text-sm text-gray-600">Tell us what you’re looking for, and we’ll do our best to create it and notify you when it’s published.</p>
            <div className="mt-6 flex justify-center">
              <Button href="/#contact" variant="primary" size="md">
                Send Request
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <div key={post.slug} className="transform transition-transform duration-300 hover:-translate-y-1">
                <BlogCard post={post} />
              </div>
            ))}
          </div>
          <div ref={sentinelRef} className="flex min-h-16 items-center justify-center pt-8" aria-live="polite">
            {isLoading && <p className="text-sm text-gray-500">Loading articles...</p>}
            {hasError && (
              <button type="button" onClick={() => window.location.reload()} className="text-sm font-medium text-accent-to underline">
                Could not load articles. Retry
              </button>
            )}
            {!hasMore && posts.length > 0 && <p className="text-sm text-gray-500">You&apos;ve reached the end.</p>}
          </div>
        </>
      )}
    </div>
  );
}
