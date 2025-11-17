import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource.js';
import { data } from './data/resource.js';

// Expone las piezas del backend Amplify (auth + data) al CLI y a la app
const backend = defineBackend({
  auth,
  data,
})

const { cfnUserPool } = backend.auth.resources.cfnResources

cfnUserPool.usernameAttributes = []