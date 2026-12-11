/**
 * Returns the sign-in URL configured via `VITE_SIGN_IN_URL`, or the given fallback.
 */
export const getSignInUrl = (fallback = "/login"): string => {
  const configuredUrl = import.meta.env.VITE_SIGN_IN_URL?.trim();
  return configuredUrl || fallback;
};

