import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

export const userSchema = yup.object({
  nome: yup.string().trim().required('*O campo é obrigatório'),
  cpf: yup.string().trim().required('*O campo é obrigatório'),
  telefone: yup.string().trim().required('*O campo é obrigatório'),
  email: yup.string().trim().required('*O campo é obrigatório'),
});

export type userFormProps = yup.InferType<typeof userSchema>;

export const userDefaultValue: userFormProps = {
  nome: '',
  cpf: '',
  telefone: '',
  email: '',
};

export const userResolver = yupResolver(userSchema);
