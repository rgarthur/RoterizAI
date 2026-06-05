import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CompanyEntity } from '../entities/company.entity';
import { CompanyMarketingContext } from '../../sales-copilot/interfaces/company-marketing-context.interface';
import { CompanyMarketingContextReader } from '../../sales-copilot/interfaces/company-marketing-context-reader.interface';
import { CompanyProductEntity } from '../entities/company-product.entity';

@Injectable()
export class TypeOrmCompanyMarketingContextReader
  implements CompanyMarketingContextReader
{
  constructor(
    @InjectRepository(CompanyEntity)
    private readonly companyRepository: Repository<CompanyEntity>,
    @InjectRepository(CompanyProductEntity)
    private readonly productRepository: Repository<CompanyProductEntity>,
  ) {}

  async findByCompanyIdAndProductIds(
    companyId: string,
    productIds: string[],
  ): Promise<CompanyMarketingContext | null> {
    const company = await this.companyRepository.findOneBy({ id: companyId });

    if (!company) {
      return null;
    }

    const selectedProducts = await this.productRepository.find({
      where: {
        id: In(productIds),
        companyId,
        isActive: true,
      },
      relations: {
        offers: true,
      },
    });

    return {
      id: company.id,
      name: company.name,
      bio: company.bio,
      products: selectedProducts.map((product) => ({
        id: product.id,
        name: product.name,
        category: product.category,
        salesPageUrl: product.salesPageUrl,
        commissionPercentage: Number(product.commissionPercentage),
        description: product.description,
        offers: product.offers.map((offer) => ({
          id: offer.id,
          name: offer.name,
          price: Number(offer.price),
          commissionPercentage: Number(offer.commissionPercentage),
          commissionAmount: Number(offer.commissionAmount),
        })),
      })),
    };
  }
}
