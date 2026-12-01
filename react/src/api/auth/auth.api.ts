import type { ApiResponseType } from '@/api/api-response.type';
import { ApiMethods } from '@/common/constants/index.constants';
import { CacheKeys, CookieKeys } from '@/common/constants/keys.constants';
import { RoutesConst } from '@/common/constants/routes.constant';
import { getCookie, removeCookie, setCookie } from '@/helpers/cookie.helper';
import { useApiMutation } from '@/hooks/use-api-mutation.hook';
import { useAppNavigate } from '@/hooks/use-app-navigate.hook';
import { useQueryClient } from 'react-query';
import type {
  LoginInputType,
  LoginResponseType,
} from '../common/types/login.type';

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

export function useLogout() {
  const navigate = useAppNavigate();
  const qc = useQueryClient();

  return () => {
    removeCookie(CookieKeys.AUTH_TOKEN);
    removeCookie(CookieKeys.USER_TYPE);
    removeCookie(CookieKeys.REDIRECT_ROUTE);

    // Clear all cached queries and mutations.
    qc.clear();

    // Redirect to login.
    navigate(RoutesConst.LOGIN);
  };
}
