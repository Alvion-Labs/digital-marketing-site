import { revalidatePath } from 'next/cache';

export function revalidateBlogPages(slugs: Array<string | undefined>) {
  revalidatePath('/');
  revalidatePath('/blog');
  revalidatePath('/sitemap.xml');

  for (const slug of new Set(slugs.filter((value): value is string => Boolean(value)))) {
    revalidatePath(`/blog/${slug}`);
  }
}