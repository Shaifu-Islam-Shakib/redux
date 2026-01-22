import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import terminal from 'vite-plugin-terminal';
import logger from './logger.js'
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    //terminal({ // Configures the plugin
    //  console: 'terminal', // Logs appear ONLY in terminal
      // or use 'console' to output to both terminal AND browser console
   // })
       {
      name: 'winston-logger',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          logger.info(`Request: ${req.method} ${req.url}`);
          next();
        });
      }
       }
  ],

  server: {
    // Enable verbose logging
    logLevel: 'info', // Options: 'error', 'warn', 'info', 'silent'
  },

})

