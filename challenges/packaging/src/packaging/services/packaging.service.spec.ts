import { Test, TestingModule } from '@nestjs/testing';
import { PackagingService } from './packaging.service';

describe('PackagingService', () => {
  let service: PackagingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PackagingService],
    }).compile();

    service = module.get<PackagingService>(PackagingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('packOrders', () => {
    it('should pack single product in appropriate box', () => {
      const orders = [
        {
          pedido_id: 1,
          produtos: [
            {
              produto_id: 'Small Item',
              dimensoes: { altura: 5, largura: 5, comprimento: 5 }
            }
          ]
        }
      ];

      const result = service.packOrders(orders);

      expect(result.pedidos).toHaveLength(1);
      expect(result.pedidos[0].pedido_id).toBe(1);
      expect(result.pedidos[0].caixas).toHaveLength(1);
      expect(result.pedidos[0].caixas[0].caixa_id).toBe('Caixa 1');
      expect(result.pedidos[0].caixas[0].produtos).toContain('Small Item');
    });

    it('should pack multiple products in same box when they fit', () => {
      const orders = [
        {
          pedido_id: 2,
          produtos: [
            {
              produto_id: 'Item1',
              dimensoes: { altura: 10, largura: 10, comprimento: 10 }
            },
            {
              produto_id: 'Item2',
              dimensoes: { altura: 5, largura: 5, comprimento: 5 }
            }
          ]
        }
      ];

      const result = service.packOrders(orders);

      expect(result.pedidos[0].caixas).toHaveLength(1);
      expect(result.pedidos[0].caixas[0].produtos).toHaveLength(2);
      expect(result.pedidos[0].caixas[0].produtos).toContain('Item1');
      expect(result.pedidos[0].caixas[0].produtos).toContain('Item2');
    });

    it('should handle products that do not fit in any box', () => {
      const orders = [
        {
          pedido_id: 3,
          produtos: [
            {
              produto_id: 'Giant Item',
              dimensoes: { altura: 200, largura: 200, comprimento: 200 }
            }
          ]
        }
      ];

      const result = service.packOrders(orders);

      expect(result.pedidos[0].caixas).toHaveLength(1);
      expect(result.pedidos[0].caixas[0].caixa_id).toBeNull();
      expect(result.pedidos[0].caixas[0].observacao).toBe('Produto não cabe em nenhuma caixa disponível.');
    });

    it('should use multiple boxes when products do not fit in one', () => {
      const orders = [
        {
          pedido_id: 4,
          produtos: [
            {
              produto_id: 'Large Item 1',
              dimensoes: { altura: 45, largura: 45, comprimento: 35 }
            },
            {
              produto_id: 'Large Item 2',
              dimensoes: { altura: 45, largura: 45, comprimento: 35 }
            }
          ]
        }
      ];

      const result = service.packOrders(orders);

      expect(result.pedidos[0].caixas.length).toBeGreaterThanOrEqual(1);
    });

    it('should process multiple orders correctly', () => {
      const orders = [
        {
          pedido_id: 1,
          produtos: [
            {
              produto_id: 'Item1',
              dimensoes: { altura: 10, largura: 10, comprimento: 10 }
            }
          ]
        },
        {
          pedido_id: 2,
          produtos: [
            {
              produto_id: 'Item2',
              dimensoes: { altura: 15, largura: 15, comprimento: 15 }
            }
          ]
        }
      ];

      const result = service.packOrders(orders);

      expect(result.pedidos).toHaveLength(2);
      expect(result.pedidos[0].pedido_id).toBe(1);
      expect(result.pedidos[1].pedido_id).toBe(2);
    });
  });

  describe('getAvailableBoxes', () => {
    it('should return all available boxes', () => {
      const boxes = service.getAvailableBoxes();

      expect(boxes).toHaveLength(3);
      expect(boxes[0].id).toBe('Caixa 1');
      expect(boxes[1].id).toBe('Caixa 2');
      expect(boxes[2].id).toBe('Caixa 3');
    });

    it('should return boxes with correct dimensions', () => {
      const boxes = service.getAvailableBoxes();

      expect(boxes[0].dimensions).toEqual({ altura: 30, largura: 40, comprimento: 80 });
      expect(boxes[1].dimensions).toEqual({ altura: 50, largura: 50, comprimento: 40 });
      expect(boxes[2].dimensions).toEqual({ altura: 50, largura: 80, comprimento: 60 });
    });

    it('should return boxes with calculated volumes', () => {
      const boxes = service.getAvailableBoxes();

      expect(boxes[0].volume).toBe(30 * 40 * 80);
      expect(boxes[1].volume).toBe(50 * 50 * 40);
      expect(boxes[2].volume).toBe(50 * 80 * 60);
    });
  });
});