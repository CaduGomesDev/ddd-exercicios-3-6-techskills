import { Order } from '../modules/orders/domain/entities/order';

describe('Order', () => {
  const itens = [{ productId: 'p1', quantity: 2, price: 1000 }];

  it('cria o pedido com id, cliente e itens', () => {
    const order = new Order('o1', 'c1', itens);

    expect(order.id).toBe('o1');
    expect(order.customerId).toBe('c1');
    expect(order.items).toHaveLength(1);
  });

  it('nao deixa criar pedido sem itens', () => {
    expect(() => new Order('o1', 'c1', [])).toThrow('O pedido precisa ter pelo menos um item');
  });

  it('todo pedido novo comeca como PENDING', () => {
    const order = new Order('o1', 'c1', itens);

    expect(order.getStatus()).toBe('PENDING');
  });

  it('cancela um pedido que ainda nao foi enviado', () => {
    const order = new Order('o1', 'c1', itens);

    order.cancel();

    expect(order.getStatus()).toBe('CANCELED');
  });

  it('nao cancela pedido que ja foi enviado', () => {
    const order = new Order('o1', 'c1', itens);
    order.ship();

    expect(() => order.cancel()).toThrow('Pedido ja enviado nao pode ser cancelado');
    expect(order.getStatus()).toBe('SHIPPED');
  });

  it('nao envia pedido cancelado', () => {
    const order = new Order('o1', 'c1', itens);
    order.cancel();

    expect(() => order.ship()).toThrow('Pedido cancelado nao pode ser enviado');
  });

  it('status nao pode ser alterado por fora', () => {
    const order = new Order('o1', 'c1', itens);

    expect((order as any).setStatus).toBeUndefined();
    expect(Object.keys(order)).not.toContain('getStatus');
  });
});
