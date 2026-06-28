import { ApiFactory } from '@/services/api';
import { DecriptyToken } from '@/services/cryptoJs';
import { getCookieAdapter } from '@/services/jsCookie';
import { NEXT_PUBLIC_AUTH_TOKEN_KEY } from '@/shared/constants';
import { IUserEntity, IResponseEntity } from '@/shared/interfaces';
import { SearchQueryParams } from '@/shared/types';
import { creteSearchParams, ShowRequestError } from '@/shared/util';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

export interface IGetUser extends IResponseEntity {
  content: IUserEntity[];
}
export interface IGetUserFilterParams extends SearchQueryParams {
  nome: string;
  cpf: string;
  email: string;
  municipioNome: string;
  ativo: string | null;
}

export const useGetUser = (
  queryParams: IGetUserFilterParams,
  setLoading: (value: boolean) => void,
  setUserRequest: (value: IGetUser) => void,
) => {
  const Params = creteSearchParams(queryParams);
  const tokenKey = NEXT_PUBLIC_AUTH_TOKEN_KEY ? NEXT_PUBLIC_AUTH_TOKEN_KEY : '';
  const token = DecriptyToken(getCookieAdapter(tokenKey));
  const api = ApiFactory(token);
  const mutation = useMutation({
    mutationFn: () => {
      return api.get(`usuarios${Params}`).then((response) => response.data);
    },
    onSuccess: (data: IGetUser) => {
      setUserRequest(data);
      setLoading(false);
    },
    onError: (err: AxiosError<unknown, unknown>) => {
      setLoading(false);
      ShowRequestError(err);
    },
  });

  return {
    onGetUser: () => {
      return mutation.mutate();
    },
  };
};
