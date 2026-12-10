import { PORTFOLIO_CONFIG } from '../src/config/portfolio';

export interface PortfolioFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PORTFOLIO_FAQS: readonly PortfolioFaqItem[] = PORTFOLIO_CONFIG.faqs;
