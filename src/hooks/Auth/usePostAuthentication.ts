import { ApiAuthFactory } from '@/services/api';
import { EncriptyToken } from '@/services/cryptoJs';
import { removeCookieAdapter, setCookieAdapter } from '@/services/jsCookie';
import { NEXT_PUBLIC_AUTH_TOKEN_KEY } from '@/shared/constants';
import { APP_ROUTES } from '@/shared/routes';
import { ShowRequestError } from '@/shared/util';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';

export interface IAuthDTO {
  login: string;
  password: string;
}

interface IAuthentication {
  accessToken: string;
}

export const usePostAuth = (setLoading: (value: boolean) => void) => {
  const tokenKey = NEXT_PUBLIC_AUTH_TOKEN_KEY ? NEXT_PUBLIC_AUTH_TOKEN_KEY : '';
  const router = useRouter();
  const api = ApiAuthFactory();
  const mutation = useMutation({
    mutationFn: (loginData: IAuthDTO) => {
      return api.post(`auth`, loginData).then((response) => response.data);
    },
    onSuccess: (data: IAuthentication) => {
      setLoading(false);
      removeCookieAdapter(tokenKey);
      setCookieAdapter(tokenKey, EncriptyToken(data.accessToken));
      router.push(APP_ROUTES.private.home);
    },
    onError: (err: AxiosError<unknown, unknown>) => {
      setLoading(false);
      ShowRequestError(err);
    },
  });

  return {
    onUserLogin: (loginData: IAuthDTO) => {
      return mutation.mutate(loginData);
    },
  };
};
