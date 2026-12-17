import { NextRequest, NextResponse } from 'next/server';
import { DataRepository } from '@/lib/db/repo';

export async function GET(request: NextRequest) {
  try {
    const terms = request.nextUrl.searchParams.get('q')?.toLowerCase().trim().split(/\s+/).filter(Boolean) ?? [];
    let movies = await DataRepository.getMovies();

    if (terms.length) {
      movies = movies.filter((movie) => {
        const searchable = [movie.title, movie.language, movie.slug].join(' ').toLowerCase();
        return terms.every((term) => searchable.includes(term));
      });
    }

    return NextResponse.json({ success: true, movies });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : 'Failed to fetch movies' },
      { status: 500 }
    );
  }
}
