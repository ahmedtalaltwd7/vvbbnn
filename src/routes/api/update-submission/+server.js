import { json } from '@sveltejs/kit';
import { updateSubmission } from '$lib/database.js';

export async function PUT({ request }) {
  try {
    const { id, ...data } = await request.json();
    
    if (!id) {
      return json({ error: 'ID is required' }, { status: 400 });
    }

    const result = updateSubmission(id, data);
    
    if (result.changes === 0) {
      return json({ error: 'Record not found' }, { status: 404 });
    }

    return json({ success: true, message: 'Record updated successfully' });
  } catch (error) {
    console.error('Update error:', error);
    return json({ error: 'Failed to update record' }, { status: 500 });
  }
}
