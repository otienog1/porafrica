import { NextRequest, NextResponse } from 'next/server';
import contentData from '@/data/content.json';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const featured = searchParams.get('featured');

  let destinations = contentData.destinations;

  if (featured === 'true') {
    destinations = destinations.filter(dest => dest.featured);
  }

  return NextResponse.json({
    destinations,
    total: destinations.length
  });
}