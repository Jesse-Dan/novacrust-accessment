import { Wallet } from './entities/wallet.entity';
import { Transaction } from './entities/transaction.entity';

export class WalletStore {
  wallets = new Map<string, Wallet>();
  transactions: Transaction[] = [];

  processedReferences = new Set<string>();
}

export const walletStore = new WalletStore();
