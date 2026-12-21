export const RoutesConst = {
  REGISTER: '/',
  LOGIN: '/login',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD_VERIFICATION_CODE: '/reset-password-verification-code',
  RESET_PASSWORD: '/reset-password',

  ABOUT: '/about',
  POSTS: '/posts',
  POST_CONTENT: (param?: string) => `/posts/${param ?? ':uuid'}`,
  SEARCH: '/search',
  SANDBOX: '/sandbox',
  SANDBOX_PRIVATE: '/sandboxx',
};
