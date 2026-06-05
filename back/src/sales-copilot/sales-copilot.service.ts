import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { SalesCopilotResponseDto } from './dto/sales-copilot-response.dto';
import { CompanyMarketingContextReader } from './interfaces/company-marketing-context-reader.interface';
import { GeminiProvider } from './interfaces/gemini-provider.interface';
import { UserProfileReader } from './interfaces/user-profile-reader.interface';
import { SalesCopilotPromptBuilder } from './prompt/sales-copilot-prompt.builder';
import {
  COMPANY_MARKETING_CONTEXT_READER,
  GEMINI_PROVIDER,
  USER_PROFILE_READER,
} from './tokens/sales-copilot.tokens';

@Injectable()
export class SalesCopilotService {
  constructor(
    @Inject(USER_PROFILE_READER)
    private readonly userProfileReader: UserProfileReader,
    @Inject(COMPANY_MARKETING_CONTEXT_READER)
    private readonly companyMarketingContextReader: CompanyMarketingContextReader,
    @Inject(GEMINI_PROVIDER)
    private readonly geminiProvider: GeminiProvider,
    private readonly promptBuilder: SalesCopilotPromptBuilder,
  ) {}

  async generateSalesMaterials(
    userId: string,
    companyId: string,
    productIds: string[],
  ): Promise<SalesCopilotResponseDto> {
    if (!productIds.length) {
      throw new BadRequestException('At least one product must be selected.');
    }

    const user = await this.userProfileReader.findById(userId);

    if (!user) {
      throw new NotFoundException('User was not found.');
    }

    if (!user.socialNetworks.length) {
      throw new BadRequestException('User has no social networks configured.');
    }

    const company =
      await this.companyMarketingContextReader.findByCompanyIdAndProductIds(
        companyId,
        productIds,
      );

    if (!company) {
      throw new NotFoundException('Company marketing context was not found.');
    }

    if (!company.products.length) {
      throw new BadRequestException(
        'No selected active products were found for this company.',
      );
    }

    const prompt = this.promptBuilder.build(user, company);

    return this.geminiProvider.generateJson<SalesCopilotResponseDto>(prompt, {
      temperature: 0.7,
    });
  }
}
