import { WalletService } from '../wallet.service';

describe('WalletService', () => {
  let service: WalletService;

  beforeEach(() => {
    service = new WalletService();
  });

  it('creates a wallet', () => {
    const wallet = service.createWallet('USD');
    expect(wallet.balance).toBe(0);
  });

  it('funds a wallet', () => {
    const wallet = service.createWallet('USD');
    service.fundWallet(wallet.id, 100, 'fund-1');
    expect(wallet.balance).toBe(100);
  });

  it('prevents duplicate funding', () => {
    const wallet = service.createWallet('USD');
    service.fundWallet(wallet.id, 50, 'dup-ref');
    expect(() =>
      service.fundWallet(wallet.id, 50, 'dup-ref'),
    ).toThrow();
  });

  it('transfers funds', () => {
    const a = service.createWallet('USD');
    const b = service.createWallet('USD');

    service.fundWallet(a.id, 100, 'fund-a');
    service.transfer(a.id, b.id, 40, 'tx-1');

    expect(a.balance).toBe(60);
    expect(b.balance).toBe(40);
  });
});
