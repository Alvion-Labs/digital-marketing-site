import { NextResponse } from 'next/server';
import { getBlogPostPage } from '@/lib/blog';
import { toBlogCardPost } from '@/lib/blogCard';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const skip = Number(searchParams.get('skip') || '0');
  const query = searchParams.get('query')?.trim() || '';
  const category = searchParams.get('category')?.trim() || '';

  if (!Number.isSafeInteger(skip) || skip < 0 || skip > 100_000 || query.length > 100 || category.length > 100) {
    return NextResponse.json({ error: 'Invalid pagination or filter parameters' }, { status: 400 });
  }

  const page = await getBlogPostPage(skip, { query, category });
  return NextResponse.json({
    posts: page.posts.map(toBlogCardPost),
    hasMore: page.hasMore,
    total: page.total,
    categories: page.categories,
  });
}