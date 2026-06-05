import { CompanyMarketingContext } from './company-marketing-context.interface';

export interface CompanyMarketingContextReader {
  findByCompanyIdAndProductIds(
    companyId: string,
    productIds: string[],
  ): Promise<CompanyMarketingContext | null>;
}
