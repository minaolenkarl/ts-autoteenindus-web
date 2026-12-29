import { handleQuoteRequest, type QuoteEnv } from './lib/quote-handler';

interface WorkerEnv extends QuoteEnv {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/quote') {
      return handleQuoteRequest(request, env);
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<WorkerEnv>;
