import { IsNumber, IsPositive, IsString } from 'class-validator';

export class FundWalletDto {
  @IsNumber()
  @IsPositive()
  amount!: number;

  @IsString()
  reference!: string;
}
