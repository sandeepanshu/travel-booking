// Helper functions for auth-related operations
interface UserData {
  name?: string;
  email?: string;
  [key: string]: any; // allow other fields
}

export function getStoredUserData(): UserData | null {
  try {
    const userData = localStorage.getItem("userData");
    return userData ? JSON.parse(userData) : null;
  } catch {
    return null;
  }
}

export function setStoredUserData(data: UserData) {
  localStorage.setItem("userData", JSON.stringify(data));
}

export function clearAuth() {
  localStorage.removeItem("authToken");
  localStorage.removeItem("userData");
  window.dispatchEvent(new Event("authChanged"));
}

export function isAuthenticated(): boolean {
  return Boolean(localStorage.getItem("authToken"));
}

export function getAuthToken(): string | null {
  return localStorage.getItem("authToken");
}

export function setAuthToken(token: string) {
  localStorage.setItem("authToken", token);
}
