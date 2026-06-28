import { getCookieAdapter } from '@/services/jsCookie';
import { decodeToken } from '@/services/jwt';
import { NEXT_PUBLIC_AUTH_TOKEN_KEY } from '@/shared/constants';
import { IJwtToken } from '@/shared/interfaces';

export function useLoggedUser() {
  const tokenKey = NEXT_PUBLIC_AUTH_TOKEN_KEY ? NEXT_PUBLIC_AUTH_TOKEN_KEY : '';
  const criptoToken = getCookieAdapter(tokenKey);
  if (!criptoToken) return null;

  const decodedToken = decodeToken(criptoToken) as IJwtToken;

  return decodedToken;
}
