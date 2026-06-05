import { Body, Controller, Post } from '@nestjs/common';
import { GenerateSalesMaterialDto } from './dto/generate-sales-material.dto';
import { SalesCopilotResponseDto } from './dto/sales-copilot-response.dto';
import { SalesCopilotService } from './sales-copilot.service';

@Controller('sales-copilot')
export class SalesCopilotController {
  constructor(private readonly salesCopilotService: SalesCopilotService) {}

  @Post('materials')
  async generateMaterials(
    @Body() dto: GenerateSalesMaterialDto,
  ): Promise<SalesCopilotResponseDto> {
    return this.salesCopilotService.generateSalesMaterials(
      dto.userId,
      dto.companyId,
      dto.productIds,
    );
  }
}
