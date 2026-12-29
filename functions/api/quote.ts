import { handleQuoteRequest, type QuoteEnv } from '../../src/lib/quote-handler';

export const onRequestPost: PagesFunction<QuoteEnv> = async (context) => {
  return handleQuoteRequest(context.request, context.env);
};
