export class Wallet {
  constructor(
    public id: string,
    public currency: string,
    public balance: number = 0,
  ) {}
}
