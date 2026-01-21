import app from './app.js';
import config from './config/env.js';

const { port } = config.server;

app.listen(port, () => {
  console.log('='.repeat(50));
  console.log('🚀 RBAC Backend Server Started');
  console.log('='.repeat(50));
  console.log(`Environment: ${config.server.env}`);
  console.log(`Server: http://localhost:${port}`);
  console.log(`API Docs: http://localhost:${port}/api-docs`);
  console.log(`Health: http://localhost:${port}/health`);
  console.log('='.repeat(50));
  console.log('Keycloak Configuration:');
  console.log(`  URL: ${config.keycloak.url}`);
  console.log(`  Realm: ${config.keycloak.realm}`);
  console.log(`  Client: ${config.keycloak.clientId}`);
  console.log('='.repeat(50));
  console.log('\nEndpoints:');
  console.log('  GET /public  - No auth required');
  console.log('  GET /user    - Requires authentication');
  console.log('  GET /admin   - Requires admin role');
  console.log('='.repeat(50));
});
