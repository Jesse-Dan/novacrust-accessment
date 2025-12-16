
import { Module } from '@nestjs/common';
import { WalletModule } from './wallet/wallet.module';
import { WalletController } from './wallet/wallet.controller';
import { WalletService } from './wallet/wallet.service';

@Module({
  imports: [
    WalletModule,
  ],
  controllers:[WalletController],
  providers:[WalletService]
})
export class AppModule {}
