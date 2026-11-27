export type OrderItem = {
  productId: string;
  quantity: number;
  price: number;
};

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
