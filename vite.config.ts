import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { knowledgeText } from './src/data/knowledge.ts'

/** Publishes /knowledge.txt (built from the site's own data) for the /api/ask assistant. */
function knowledgeFile(): Plugin {
  return {
    name: 'portfolio-knowledge',
    configureServer(server) {
      server.middlewares.use('/knowledge.txt', (_req, res) => {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end(knowledgeText());
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'knowledge.txt', source: knowledgeText() });
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), knowledgeFile()],
})
