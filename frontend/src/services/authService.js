const TOKEN_KEY = 'jwtToken';

export function getTokenFromStorage() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setTokenToStorage(token) {
  localStorage.setItem(TOKEN_KEY, token);
}
