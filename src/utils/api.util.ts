import { CookieKeys } from '@/common/constants/keys.constants';
import { RoutesConst } from '@/common/constants/routes.constant';
import { getCookie, removeCookie, setCookie } from '@/helpers/cookie.helper';

function handleAuthError(status: number) {
  if (status === 401) {
    if (typeof window !== 'undefined') {
      const currentRoute =
        window.location.pathname +
        window.location.search +
        window.location.hash;

      setCookie(CookieKeys.REDIRECT_ROUTE, currentRoute);
    }

    removeCookie(CookieKeys.AUTH_TOKEN);
    setCookie(CookieKeys.ERROR_MESSAGE, 'Session expired');

    // hard redirect
    // optional: clear other client caches
    if (typeof window !== 'undefined') {
      sessionStorage.clear();
      localStorage.clear();
      window.location.href = RoutesConst.LOGIN;
    }

    // stop further execution
    throw new Error('Unauthorized');
  }
}

export async function getJson<T>(url: string): Promise<T> {
  const token = getCookie(CookieKeys.AUTH_TOKEN);
  const headers: HeadersInit = {};
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(url, {
    method: 'GET',
    headers,
  });

  handleAuthError(res.status);

  if (!res.ok) {
    let message = 'Request failed';
    try {
      const data = await res.json();
      message = data?.message || JSON.stringify(data);
    } catch {
      message = await res.text();
    }
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}

export async function mutateJson<TOutput>(
  url: string,
  body: unknown,
  method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE' = 'POST',
  param: Record<string, string | number> = {},
  query: Record<string, string> = {},
): Promise<TOutput> {
  const token = getCookie(CookieKeys.AUTH_TOKEN);
  const headers: HeadersInit = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(buildUrl(url, param, query), {
    method,
    headers,
    body: JSON.stringify(body),
  });

  handleAuthError(res.status);

  if (!res.ok) {
    let message = 'Request failed';
    try {
      const data = await res.json();
      message = data?.message || JSON.stringify(data);
    } catch {
      message = await res.text();
    }
    throw new Error(message);
  }

  return res.json() as Promise<TOutput>;
}

/**
 *
 * @param baseUrl Url with the params specified (:id)
 * @param param Simple object containing parameter values
 * @param query Simple object containing query values
 * @returns Fully built URL string
 */
export function buildUrl(
  baseUrl: string,
  param: Record<string, string | number> = {},
  query: Record<string, string> = {},
): string {
  let url = baseUrl;
  Object.entries(param).forEach(([key, value]) => {
    url = url.replace(`:${key}`, encodeURIComponent(value));
  });

  const queryString = new URLSearchParams(query).toString();
  if (queryString) {
    url += `?${queryString}`;
  }
  return url;
}
