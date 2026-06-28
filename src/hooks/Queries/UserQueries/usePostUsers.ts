import { ApiFactory } from '@/services/api';
import { DecriptyToken } from '@/services/cryptoJs';
import { getCookieAdapter } from '@/services/jsCookie';
import { NEXT_PUBLIC_AUTH_TOKEN_KEY } from '@/shared/constants';
import { ShowRequestError, showToast } from '@/shared/util';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

export interface ICreateUserDTO {
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
}

export const usePostUser = (setLoading: (value: boolean) => void) => {
  const tokenKey = NEXT_PUBLIC_AUTH_TOKEN_KEY ? NEXT_PUBLIC_AUTH_TOKEN_KEY : '';
  const token = DecriptyToken(getCookieAdapter(tokenKey));
  const api = ApiFactory(token);
  const mutation = useMutation({
    mutationFn: (userData: ICreateUserDTO) => {
      return api.post(`usuarios`, userData).then((response) => response.data);
    },
    onSuccess: () => {
      showToast({ message: 'Usuário cadastrado com sucesso!' });
      setLoading(false);
    },
    onError: (err: AxiosError<unknown, unknown>) => {
      setLoading(false);
      ShowRequestError(err);
    },
  });

  return {
    onCreateUser: (UserData: ICreateUserDTO) => {
      return mutation.mutate(UserData);
    },
  };
};
