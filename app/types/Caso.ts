export enum EstadoCaso {
  ABIERTO = "abierto",
  CERRADO = "cerrado",
}

export type Caso = {
  id?: string;
  nombre: string;
  descripcion: string;
  estado: EstadoCaso;
  owner?: string | null;
  readonly createdAt?: string;
  readonly updatedAt?: string;
};
