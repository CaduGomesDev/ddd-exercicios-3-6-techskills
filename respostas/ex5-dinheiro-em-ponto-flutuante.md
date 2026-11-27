# Exercício 5 - Por que não guardar dinheiro em ponto flutuante

No JavaScript todo `number` é um ponto flutuante de 64 bits (IEEE 754). Ele guarda os números em binário, e alguns decimais simples, como 0.1 e 0.2, não têm representação exata em binário (igual 1/3 não tem em decimal, vira 0.3333...).

Por isso:

```js
0.1 + 0.2
// 0.30000000000000004

0.1 + 0.2 === 0.3
// false
```

Num sistema de loja isso aparece de várias formas:

- um total que deveria ser R$ 0,30 vira R$ 0,30000000000000004 e uma comparação `===` falha;
- somando muitos itens o erro vai acumulando e o centavo final sai diferente do esperado;
- desconto de 5% em cima de um valor quebrado gera mais casas decimais, e cada lugar do sistema arredonda de um jeito.

A solução que usei no `Money` foi guardar tudo em **centavos, como número inteiro**. R$ 19,90 vira `1990`. Soma e multiplicação de inteiros são exatas, então `10 + 20` é sempre `30`. Quando aparece uma conta que gera fração (como porcentagem), o arredondamento é feito num único lugar, dentro do próprio `Money`, com `Math.round`.

Só na hora de mostrar para o usuário é que divido por 100 e formato como `R$ 0,30`.

Além disso, todos os métodos (`add`, `multiply`, `percent`) devolvem um `Money` novo. Assim ninguém consegue alterar um preço sem querer só porque o mesmo objeto estava sendo usado em outro lugar.
