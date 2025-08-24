import { json } from '@sveltejs/kit';
import { validateCredentials, createSession } from '$lib/auth.js';

export async function POST({ request }) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return json({ error: 'البيانات غير صحيحة' }, { status: 400 });
    }

    const userInfo = validateCredentials(username, password);
    if (userInfo) {
      const session = createSession(userInfo);
      return json({ success: true, session });
    } else {
      return json({ error: 'البيانات غير صحيحة' }, { status: 401 });
    }
  } catch (error) {
    return json({ error: 'خطأ في الشبكة' }, { status: 500 });
  }
}
