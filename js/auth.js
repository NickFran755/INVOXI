/* ============================================
   INVOXI — Authentication
   ============================================ */

const Auth = {
  /**
   * Sign up a new user with email & password
   */
  async signUp(email, password) {
    const { data, error } = await sb.auth.signUp({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  /**
   * Sign in with email & password
   */
  async signIn(email, password) {
    const { data, error } = await sb.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  /**
   * Sign out the current user
   */
  async signOut() {
    const { error } = await sb.auth.signOut();
    if (error) throw error;
    window.location.href = '/login.html';
  },

  /**
   * Get current session
   */
  async getSession() {
    const { data: { session }, error } = await sb.auth.getSession();
    if (error) throw error;
    return session;
  },

  /**
   * Get current user
   */
  async getUser() {
    const { data: { user }, error } = await sb.auth.getUser();
    if (error) throw error;
    return user;
  },

  /**
   * Redirect to dashboard if already logged in.
   * Call this on login/register pages.
   */
  async redirectIfLoggedIn() {
    const session = await this.getSession();
    if (session) {
      window.location.href = '/dashboard.html';
    }
  },

  /**
   * Redirect to login if NOT logged in.
   * Call this on protected pages.
   */
  async requireAuth() {
    const session = await this.getSession();
    if (!session) {
      window.location.href = '/login.html';
      return null;
    }
    return session;
  },
};

/* ---- UI Helpers ---- */

/**
 * Show an error message in an alert element
 */
function showAuthError(containerId, message) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `
    <div class="alert alert-error fade-in">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
      <span>${message}</span>
    </div>
  `;
}

/**
 * Show a success message
 */
function showAuthSuccess(containerId, message) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `
    <div class="alert alert-success fade-in">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      <span>${message}</span>
    </div>
  `;
}

/**
 * Toggle button loading state
 */
function setButtonLoading(button, isLoading) {
  if (isLoading) {
    button.classList.add('btn-loading');
    button.disabled = true;
  } else {
    button.classList.remove('btn-loading');
    button.disabled = false;
  }
}
