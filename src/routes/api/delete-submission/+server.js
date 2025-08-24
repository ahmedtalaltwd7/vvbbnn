import { json } from '@sveltejs/kit';
import { deleteSubmission } from '$lib/database.js';

export async function DELETE({ request }) {
  try {
    const { id } = await request.json();
    
    if (!id) {
      return json({ error: 'ID is required' }, { status: 400 });
    }

    const result = deleteSubmission(id);
    
    if (result.changes === 0) {
      return json({ error: 'Record not found' }, { status: 404 });
    }

    return json({ success: true, message: 'Record deleted successfully' });
  } catch (error) {
    console.error('Delete error:', error);
    return json({ error: 'Failed to delete record' }, { status: 500 });
  }
}
