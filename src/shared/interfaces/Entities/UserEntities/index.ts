import { IRequestEntity } from '../Entity';

export interface IUserEntity extends IRequestEntity {
  codigo: string;
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
}
