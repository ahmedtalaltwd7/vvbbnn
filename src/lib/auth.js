// Simple authentication utility with role-based access
const users = {
  'user': { password: 'pass', role: 'admin' },
  '123': { password: '123', role: 'viewer' }
};

export const validateCredentials = (username, password) => {
  const user = users[username];
  return user && user.password === password ? { username, role: user.role } : null;
};

export const createSession = (userInfo) => {
  return {
    id: Math.random().toString(36).substring(2),
    createdAt: new Date().toISOString(),
    username: userInfo.username,
    role: userInfo.role
  };
};
