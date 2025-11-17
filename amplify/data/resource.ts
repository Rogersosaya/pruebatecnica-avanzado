import { type ClientSchema, a, defineData } from "@aws-amplify/backend";


// Esquema declarativo: el modelo Caso es la única tabla persistida
const schema = a.schema({
  Caso: a
    .model({
      nombre: a.string().required(),
      descripcion: a.string().required(),
      estado: a.string().required(), 
    })
    .authorization(allow => [
      allow.owner(),                 // Solo propietario puede CRUD
    ])
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    // userPool para operaciones normales; API Key solo para pruebas temporales
    defaultAuthorizationMode: "userPool",
    apiKeyAuthorizationMode: {
      expiresInDays: 30,
    },
  },
});

