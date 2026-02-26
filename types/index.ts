export type User = {
  id: number;
  name: string;
  email: string;
  age: number;
  role: Roles | undefined;
  createdAt: string;
};

export enum Roles {
  ADMIN = "admin",
  MANAGER = "manager",
  USER = "user",
}

export enum Sort {
  AGE = "age",
  CREATED = "createdAt",
}
