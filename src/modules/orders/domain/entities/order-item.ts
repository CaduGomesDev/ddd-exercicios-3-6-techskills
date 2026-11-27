import { Money } from '../value-objects/money';

export class OrderItem {
  constructor(
    public readonly productId: string,
    public readonly unitPrice: Money,
    public readonly quantity: number,
  ) {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error('Quantidade precisa ser um inteiro maior que zero');
    }
  }

  subtotal(): Money {
    return this.unitPrice.multiply(this.quantity);
  }
}
