import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompanyEntity } from '../database/entities/company.entity';
import { CompanyProductEntity } from '../database/entities/company-product.entity';
import { ProductOfferEntity } from '../database/entities/product-offer.entity';
import { UserEntity } from '../database/entities/user.entity';
import { UserSocialNetworkEntity } from '../database/entities/user-social-network.entity';
import { TypeOrmCompanyMarketingContextReader } from '../database/readers/typeorm-company-marketing-context.reader';
import { TypeOrmUserProfileReader } from '../database/readers/typeorm-user-profile.reader';
import { GeminiService } from './providers/gemini.service';
import { SalesCopilotPromptBuilder } from './prompt/sales-copilot-prompt.builder';
import { SalesCopilotController } from './sales-copilot.controller';
import { SalesCopilotService } from './sales-copilot.service';
import {
  COMPANY_MARKETING_CONTEXT_READER,
  GEMINI_PROVIDER,
  USER_PROFILE_READER,
} from './tokens/sales-copilot.tokens';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CompanyEntity,
      CompanyProductEntity,
      ProductOfferEntity,
      UserEntity,
      UserSocialNetworkEntity,
    ]),
  ],
  controllers: [SalesCopilotController],
  providers: [
    SalesCopilotService,
    SalesCopilotPromptBuilder,
    {
      provide: GEMINI_PROVIDER,
      useClass: GeminiService,
    },
    {
      provide: USER_PROFILE_READER,
      useClass: TypeOrmUserProfileReader,
    },
    {
      provide: COMPANY_MARKETING_CONTEXT_READER,
      useClass: TypeOrmCompanyMarketingContextReader,
    },
  ],
  exports: [
    SalesCopilotService,
    USER_PROFILE_READER,
    COMPANY_MARKETING_CONTEXT_READER,
  ],
})
export class SalesCopilotModule {}
