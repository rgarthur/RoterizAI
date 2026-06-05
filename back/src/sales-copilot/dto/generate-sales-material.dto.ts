import { ArrayMinSize, IsArray, IsUUID } from 'class-validator';

export class GenerateSalesMaterialDto {
  @IsUUID()
  companyId!: string;

  @IsUUID()
  userId!: string;

  @IsArray()
  @ArrayMinSize(1)
  @IsUUID('4', { each: true })
  productIds!: string[];
}
