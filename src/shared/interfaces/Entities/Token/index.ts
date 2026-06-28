export interface IJwtToken {
  sub: string;
  permissoes: string[];
  codigo: string;
  role: string[];
  iss: string;
  cpf: string;
  email: string;
  nome: string;
  exp: number;
  iat: number;
  setorId: number;
  setorNome: string;
}
