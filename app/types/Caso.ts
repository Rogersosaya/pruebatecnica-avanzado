export enum EstadoCaso {
  ABIERTO = "abierto",
  CERRADO = "cerrado",
}

// Objeto base que consume la app y el cliente de Amplify Data (id es opcional al crear)
export type Caso = {
  id?: string;
  nombre: string;
  descripcion: string;
  estado: EstadoCaso;
  owner?: string | null;
  readonly createdAt?: string;
  readonly updatedAt?: string;
};
