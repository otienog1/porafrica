import { NextRequest, NextResponse } from 'next/server';
import contentData from '@/data/content.json';

export async function GET(request: NextRequest) {
  return NextResponse.json({
    services: contentData.services,
    total: contentData.services.length
  });
}