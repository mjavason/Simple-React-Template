import type { ApiResponseType } from '@/api/api-response.type';
import { ApiMethods } from '@/common/constants/index.constants';
import { CacheKeys, CookieKeys } from '@/common/constants/keys.constants';
import { RoutesConst } from '@/common/constants/routes.constant';
import { getCookie, removeCookie, setCookie } from '@/helpers/cookie.helper';
import { useApiMutation } from '@/hooks/use-api-mutation.hook';
import { useAppNavigate } from '@/hooks/use-app-navigate.hook';
import { useQueryClient } from 'react-query';

import { toast } from 'react-hot-toast';
import type {
  FirebaseAuthInputType,
  ForgotPasswordInputType,
  LoginInputType,
  LoginResponseType,
  RegisterInputType,
  ResetPasswordInputType,
  VerifyCodeInputType,
} from '../common/types/auth.type';

export function useLogin() {
  const navigate = useAppNavigate();

  return useApiMutation<LoginInputType, ApiResponseType<LoginResponseType>>(
    '/auth/sign_in',
    ApiMethods.POST,
    [CacheKeys.PROFILE],
    {
      onSuccess: (data) => {
        const res = data.data;

        setCookie(CookieKeys.AUTH_TOKEN, res.token);
        setCookie(CookieKeys.USER_TYPE, res.userType);

        const redirectRoute =
          getCookie(CookieKeys.REDIRECT_ROUTE) ?? RoutesConst.POSTS;

        navigate(redirectRoute);
      },
    },
  );
}

export function useFirebaseAuth() {
  const navigate = useAppNavigate();

  return useApiMutation<
    FirebaseAuthInputType,
    ApiResponseType<LoginResponseType>
  >('/auth/social_auth', ApiMethods.POST, [CacheKeys.PROFILE], {
    onSuccess: (data) => {
      const res = data.data;

      setCookie(CookieKeys.AUTH_TOKEN, res.token);
      setCookie(CookieKeys.USER_TYPE, res.userType);

      const redirectRoute =
        getCookie(CookieKeys.REDIRECT_ROUTE) ?? RoutesConst.POSTS;

      navigate(redirectRoute);
    },
  });
}

export function useLogout() {
  const navigate = useAppNavigate();
  const qc = useQueryClient();

  return () => {
    removeCookie(CookieKeys.AUTH_TOKEN);
    removeCookie(CookieKeys.USER_TYPE);
    removeCookie(CookieKeys.REDIRECT_ROUTE);

    qc.clear();
    navigate(RoutesConst.LOGIN);
  };
}

export function useSignUp() {
  const navigate = useAppNavigate();

  return useApiMutation<RegisterInputType, ApiResponseType<LoginResponseType>>(
    '/auth/sign_up',
    ApiMethods.POST,
    [CacheKeys.PROFILE],
    {
      onSuccess: (data) => {
        const res = data.data;

        setCookie(CookieKeys.AUTH_TOKEN, res.token);
        setCookie(CookieKeys.USER_TYPE, res.userType);

        const redirectRoute =
          getCookie(CookieKeys.REDIRECT_ROUTE) ?? RoutesConst.POSTS;

        navigate(redirectRoute);
      },
    },
  );
}

export function useForgotPassword() {
  const navigate = useAppNavigate();

  return useApiMutation<ForgotPasswordInputType, ApiResponseType<undefined>>(
    '/auth/forgot_password',
    ApiMethods.POST,
    [CacheKeys.PROFILE],
    {
      onSuccess: (_, input) => {
        if (input?.email) {
          setCookie(CookieKeys.FORGOT_PASSWORD_EMAIL, input.email);
          navigate(RoutesConst.RESET_PASSWORD_VERIFICATION_CODE);
        }
      },
    },
  );
}

export function useVerifyCode() {
  const navigate = useAppNavigate();

  return useApiMutation<VerifyCodeInputType, ApiResponseType<undefined>>(
    '/auth/verify_code',
    ApiMethods.POST,
    [CacheKeys.PROFILE],
    {
      onSuccess: (_, input) => {
        if (input?.code) {
          setCookie(CookieKeys.FORGOT_PASSWORD_CODE, input.code);
          navigate(RoutesConst.RESET_PASSWORD);
        }
      },
    },
  );
}

export function useResetPassword() {
  const navigate = useAppNavigate();

  return useApiMutation<ResetPasswordInputType, ApiResponseType<undefined>>(
    '/auth/reset_password',
    ApiMethods.POST,
    [CacheKeys.PROFILE],
    {
      onSuccess: () => {
        removeCookie(CookieKeys.FORGOT_PASSWORD_EMAIL);
        removeCookie(CookieKeys.FORGOT_PASSWORD_CODE);

        toast.success('Password reset successfully');

        navigate(RoutesConst.LOGIN);
      },
    },
  );
}
