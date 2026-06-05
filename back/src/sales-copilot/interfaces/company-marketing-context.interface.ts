export interface CompanyProductOfferContext {
  id: string;
  name: string;
  price: number;
  commissionPercentage: number;
  commissionAmount: number;
}

export interface CompanyProductContext {
  id: string;
  name: string;
  category: string;
  salesPageUrl: string;
  commissionPercentage: number;
  description: string;
  offers: CompanyProductOfferContext[];
}

export interface CompanyMarketingContext {
  id: string;
  name: string;
  bio: string;
  products: CompanyProductContext[];
}
