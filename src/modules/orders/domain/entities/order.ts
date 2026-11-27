import { Money } from '../value-objects/money';
import { OrderItem } from './order-item';

export type OrderStatus = 'PENDING' | 'SHIPPED' | 'CANCELED';

export class Order {
  private status: OrderStatus = 'PENDING';

  constructor(
    public readonly id: string,
    public readonly customerId: string,
    public readonly items: OrderItem[],
  ) {
    if (!items || items.length === 0) {
      throw new Error('O pedido precisa ter pelo menos um item');
    }
  }

  getStatus(): OrderStatus {
    return this.status;
  }

  total(): Money {
    return this.items.reduce((soma, item) => soma.add(item.subtotal()), Money.zero());
  }

  ship(): void {
    if (this.status === 'CANCELED') {
      throw new Error('Pedido cancelado nao pode ser enviado');
    }
    this.status = 'SHIPPED';
  }

  cancel(): void {
    if (this.status === 'SHIPPED') {
      throw new Error('Pedido ja enviado nao pode ser cancelado');
    }
    this.status = 'CANCELED';
  }
}
