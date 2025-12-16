import { Injectable, HttpStatus } from "@nestjs/common";
import { randomUUID } from "crypto";
import { walletStore } from "./wallet.store";
import { Wallet } from "./entities/wallet.entity";
import { Transaction } from "./entities/transaction.entity";
import { AppError } from "../common/errors/app-error";

@Injectable()
export class WalletService {
  createWallet(currency: string): Wallet {
    const wallet = new Wallet(randomUUID(), currency);
    walletStore.wallets.set(wallet.id, wallet);
    return wallet;
  }

  fundWallet(walletId: string, amount: number, reference: string) {
    if (walletStore.processedReferences.has(reference)) {
      throw new AppError(
        "Duplicate transaction reference",
        HttpStatus.CONFLICT,
      );
    }

    const wallet = walletStore.wallets.get(walletId);
    if (!wallet) {
      throw new AppError("Wallet not found", HttpStatus.NOT_FOUND);
    }

    wallet.balance += amount;

    walletStore.transactions.push(
      new Transaction(randomUUID(), walletId, "FUND", amount, reference),
    );

    walletStore.processedReferences.add(reference);
    return wallet;
  }

  transfer(fromId: string, toId: string, amount: number, reference: string) {
    if (walletStore.processedReferences.has(reference)) {
      throw new AppError(
        "Duplicate transaction reference",
        HttpStatus.CONFLICT,
      );
    }

    const sender = walletStore.wallets.get(fromId);
    const receiver = walletStore.wallets.get(toId);

    if (!sender || !receiver) {
      throw new AppError("Wallet not found", HttpStatus.NOT_FOUND);
    }

    if (sender.balance < amount) {
      throw new AppError("Insufficient balance", HttpStatus.BAD_REQUEST);
    }

    sender.balance -= amount;
    receiver.balance += amount;

    walletStore.transactions.push(
      new Transaction(randomUUID(), fromId, "TRANSFER", -amount, reference),
      new Transaction(randomUUID(), toId, "TRANSFER", amount, reference),
    );

    walletStore.processedReferences.add(reference);
  }

  getWallet(walletId: string) {
    const wallet = walletStore.wallets.get(walletId);
    if (!wallet) {
      throw new AppError("Wallet not found", HttpStatus.NOT_FOUND);
    }

    return {
      wallet,
      transactions: walletStore.transactions.filter(
        (t) => t.walletId === walletId,
      ),
    };
  }
}
