import { currentUser as demoUser } from './user';

const users = [
  {
    ...demoUser,
    email: 'demo@booknest.com',
    password: '123456',
  },
];

let activeUser = null;

export function isLoggedIn() {
  return activeUser !== null;
}

export function getCurrentUser() {
  return activeUser;
}

// Returns null if login worked, otherwise an errors object
export function logIn(email, password) {
  const cleanEmail = email.trim().toLowerCase();
  const user = users.find((item) => item.email === cleanEmail);

  if (!user) {
    return { email: 'No account found with this email' };
  }
  if (user.password !== password) {
    return { password: 'Wrong password, please try again' };
  }

  activeUser = user;
  return null;
}

export function signUp(name, email, password) {
  const cleanEmail = email.trim().toLowerCase();

  if (users.some((item) => item.email === cleanEmail)) {
    return { email: 'An account with this email already exists' };
  }

  users.push({
    name: name.trim(),
    email: cleanEmail,
    password,
    detail: 'New BookNest member',
    location: 'Location not added',
    stats: { listed: 0, borrowed: 0, exchanged: 0 },
  });
  return null;
}

export function logOut() {
  activeUser = null;
}