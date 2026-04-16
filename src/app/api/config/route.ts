import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Fetch API configuration
export async function GET() {
  try {
    const config = await db.apiConfig.findFirst({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(config);
  } catch (error) {
    console.error('Error fetching config:', error);
    return NextResponse.json(
      { error: 'Failed to fetch configuration' },
      { status: 500 }
    );
  }
}

// POST - Save or update API configuration
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { provider, endpoint, enabled } = body;

    // Validate required fields
    if (!provider || !endpoint || typeof enabled !== 'boolean') {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if config exists
    const existingConfig = await db.apiConfig.findFirst();

    let config;

    if (existingConfig) {
      // Update existing config
      config = await db.apiConfig.update({
        where: { id: existingConfig.id },
        data: {
          provider,
          endpoint,
          enabled,
          updatedAt: new Date(),
        },
      });
    } else {
      // Create new config
      config = await db.apiConfig.create({
        data: {
          provider,
          endpoint,
          enabled,
        },
      });
    }

    return NextResponse.json(config);
  } catch (error) {
    console.error('Error saving config:', error);
    return NextResponse.json(
      { error: 'Failed to save configuration' },
      { status: 500 }
    );
  }
}
