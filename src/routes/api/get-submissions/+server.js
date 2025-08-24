import { json } from '@sveltejs/kit';
import { getAllSubmissions } from '$lib/database.js';

export async function GET() {
  try {
    const submissions = getAllSubmissions();
    return json({ submissions });
  } catch (error) {
    console.error('Error fetching submissions:', error);
    return json({ error: 'Failed to fetch submissions' }, { status: 500 });
  }
}
