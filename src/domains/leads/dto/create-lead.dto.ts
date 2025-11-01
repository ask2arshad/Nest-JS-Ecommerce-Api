import { IsOptional, IsString, IsNumber } from 'class-validator';
export class CreateLeadDto {
  @IsString() source: string;
  @IsString() name: string;
  @IsString() phone: string;
  @IsString() city: string;
  @IsOptional() @IsNumber() budgetMin?: number;
  @IsOptional() @IsNumber() budgetMax?: number;
}
