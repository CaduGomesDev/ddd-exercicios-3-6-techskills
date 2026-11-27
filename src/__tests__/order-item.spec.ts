import { OrderItem } from '../modules/orders/domain/entities/order-item';
import { Money } from '../modules/orders/domain/value-objects/money';

describe('OrderItem', () => {
  it('subtotal e o preco unitario vezes a quantidade', () => {
    const item = new OrderItem('p1', Money.fromCents(1990), 3);

    expect(item.subtotal().getCents()).toBe(5970);
  });

  it('nao aceita quantidade zero, negativa ou quebrada', () => {
    expect(() => new OrderItem('p1', Money.fromCents(100), 0)).toThrow();
    expect(() => new OrderItem('p1', Money.fromCents(100), -2)).toThrow();
    expect(() => new OrderItem('p1', Money.fromCents(100), 1.5)).toThrow();
  });
});
