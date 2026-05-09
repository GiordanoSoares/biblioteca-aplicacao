export type StatusGuest = "Pendente" | "Confirmado";

export interface Guest {

  id: string;
  nome: string;
  sobrenome: string;
  cpf: string;
  email: string;
  telefone: string;
  mesa: number;
  status: StatusGuest;

}


// Convidados criados de forma variada para o DashBoard ficar diversificado
export const guests: Guest[] = [
  {
    id: "1",
    nome: "Ana",
    sobrenome: "Silva",
    cpf: "123.456.789-01",
    email: "ana.silva@email.com",
    telefone: "(51) 99999-1001",
    mesa: 1,
    status: "Confirmado",
  },
  {
    id: "2",
    nome: "Bruno",
    sobrenome: "Oliveira",
    cpf: "123.456.789-02",
    email: "bruno.oliveira@email.com",
    telefone: "(51) 99999-1002",
    mesa: 1,
    status: "Pendente",
  },
  {
    id: "3",
    nome: "Carla",
    sobrenome: "Souza",
    cpf: "123.456.789-03",
    email: "carla.souza@email.com",
    telefone: "(51) 99999-1003",
    mesa: 2,
    status: "Confirmado",
  },
  {
    id: "4",
    nome: "Daniel",
    sobrenome: "Pereira",
    cpf: "123.456.789-04",
    email: "daniel.pereira@email.com",
    telefone: "(51) 99999-1004",
    mesa: 2,
    status: "Pendente",
  },
  {
    id: "5",
    nome: "Eduarda",
    sobrenome: "Costa",
    cpf: "123.456.789-05",
    email: "eduarda.costa@email.com",
    telefone: "(51) 99999-1005",
    mesa: 3,
    status: "Confirmado",
  },
  {
    id: "6",
    nome: "Felipe",
    sobrenome: "Rodrigues",
    cpf: "123.456.789-06",
    email: "felipe.rodrigues@email.com",
    telefone: "(51) 99999-1006",
    mesa: 3,
    status: "Pendente",
  },
  {
    id: "7",
    nome: "Gabriela",
    sobrenome: "Almeida",
    cpf: "123.456.789-07",
    email: "gabriela.almeida@email.com",
    telefone: "(51) 99999-1007",
    mesa: 4,
    status: "Confirmado",
  },
  {
    id: "8",
    nome: "Henrique",
    sobrenome: "Lima",
    cpf: "123.456.789-08",
    email: "henrique.lima@email.com",
    telefone: "(51) 99999-1008",
    mesa: 4,
    status: "Pendente",
  },
  {
    id: "9",
    nome: "Isabela",
    sobrenome: "Fernandes",
    cpf: "123.456.789-09",
    email: "isabela.fernandes@email.com",
    telefone: "(51) 99999-1009",
    mesa: 5,
    status: "Confirmado",
  },
  {
    id: "10",
    nome: "João",
    sobrenome: "Martins",
    cpf: "123.456.789-10",
    email: "joao.martins@email.com",
    telefone: "(51) 99999-1010",
    mesa: 5,
    status: "Pendente",
  },
  {
    id: "11",
    nome: "Larissa",
    sobrenome: "Rocha",
    cpf: "123.456.789-11",
    email: "larissa.rocha@email.com",
    telefone: "(51) 99999-1011",
    mesa: 6,
    status: "Confirmado",
  },
  {
    id: "12",
    nome: "Mateus",
    sobrenome: "Gomes",
    cpf: "123.456.789-12",
    email: "mateus.gomes@email.com",
    telefone: "(51) 99999-1012",
    mesa: 6,
    status: "Pendente",
  },
];