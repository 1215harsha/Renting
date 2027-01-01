import { build, createServer } from 'vite';
import config from '../client/vite.config.mjs';

// Start the frontend or build its production files.
const options = { ...config, root: 'client', configFile: false };
if (process.argv[2] === 'build') {
  await build(options);
} else {
  const server = await createServer(options);
  await server.listen();
  server.printUrls();
}
