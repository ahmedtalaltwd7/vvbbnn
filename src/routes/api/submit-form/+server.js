import { json } from '@sveltejs/kit';
import { insertFormData } from '$lib/database.js';

export async function POST({ request }) {
  try {
    const formData = await request.json();

    // Validate that all 8 fields are present
    const requiredFields = ['field1', 'field2', 'field3', 'field4', 'field5', 'field6', 'field7', 'field8'];
    const missingFields = requiredFields.filter(field => !formData[field] || !formData[field].trim());

    if (missingFields.length > 0) {
      return json({ error: 'الرجاء إدخال جميع الحقول' }, { status: 400 });
    }

    // Insert data into database
    const result = insertFormData(formData);

    return json({ 
      success: true, 
      message: 'تم إضافة البيانات بنجاح',
      id: result.lastInsertRowid 
    });

  } catch (error) {
    console.error('Database error:', error);
    return json({ error: 'فشل حفظ البيانات' }, { status: 500 });
  }
}
