import { RoutesConst } from '@/common/constants/routes.constant';
import { lazy } from 'react';

const RegisterPage = lazy(() => import('@/routes/public/auth/register.page'));
const LoginPage = lazy(() => import('@/routes/public/auth/login.page'));
const SandBoxPage = lazy(() => import('@/routes/public/sandbox.page'));

const ForgotPasswordPage = lazy(
  () => import('@/routes/public/auth/forgot-password.page'),
);

const ResetPasswordPage = lazy(
  () => import('@/routes/public/auth/reset-password.page'),
);

const ResetPasswordVerificationCodePage = lazy(
  () => import('@/routes/public/auth/reset-password-verification-code.page'),
);

export const publicRoutes = [
  { name: 'Register', path: RoutesConst.REGISTER, component: RegisterPage },
  {
    name: 'Login',
    path: RoutesConst.LOGIN,
    component: LoginPage,
  },
  {
    name: 'ForgotPassword',
    path: RoutesConst.FORGOT_PASSWORD,
    component: ForgotPasswordPage,
  },
  {
    name: 'ResetPassword',
    path: RoutesConst.RESET_PASSWORD,
    component: ResetPasswordPage,
  },
  {
    name: 'ResetPasswordVerificationCode',
    path: RoutesConst.RESET_PASSWORD_VERIFICATION_CODE,
    component: ResetPasswordVerificationCodePage,
  },
  {
    name: 'SandboxPage',
    path: RoutesConst.SANDBOX,
    component: SandBoxPage,
  },
];
