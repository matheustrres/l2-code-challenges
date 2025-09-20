import { Injectable } from '@nestjs/common';
import { AVAILABLE_BOXES, Box, Product, PackedBox, Dimensions } from '../models/box.model';
import { OrderDto, PackagingResponseDto } from '../dto/packaging.dto';

interface ProcessedOrder {
  id: number;
  timestamp: string;
  data: PackagingResponseDto;
}

const processedOrders: ProcessedOrder[] = [];

@Injectable()
export class PackagingService {
  packOrders(orders: OrderDto[]): PackagingResponseDto {
    const result = {
      pedidos: orders.map(order => ({
        pedido_id: order.pedido_id,
        caixas: this.packOrder(order.produtos)
      }))
    };
    processedOrders.push({
      id: processedOrders.length + 1,
      timestamp: new Date().toISOString(),
      data: result
    });

    return result;
  }

  private packOrder(products: Product[]): PackedBox[] {
    const processedProducts: Product[] = products.map(p => ({
      produto_id: p.produto_id,
      dimensoes: p.dimensoes,
      volume: this.calculateVolume(p.dimensoes)
    }));
    processedProducts.sort((a, b) => b.volume - a.volume);
    const packedBoxes: PackedBox[] = [];
    const remainingProducts = [...processedProducts];
    while (remainingProducts.length > 0) {
      const bestFit = this.findBestBoxForProducts(remainingProducts);
      if (bestFit.products.length === 0) {
        const unpackableProduct = remainingProducts.shift();
        packedBoxes.push({
          caixa_id: null,
          produtos: [unpackableProduct.produto_id],
          observacao: 'Produto não cabe em nenhuma caixa disponível.'
        });
      } else {
        packedBoxes.push({
          caixa_id: bestFit.box.id,
          produtos: bestFit.products.map(p => p.produto_id)
        });
        bestFit.products.forEach(packedProduct => {
          const index = remainingProducts.findIndex(p => p.produto_id === packedProduct.produto_id);
          if (index !== -1) {
            remainingProducts.splice(index, 1);
          }
        });
      }
    }
    return packedBoxes;
  }

  private findBestBoxForProducts(products: Product[]): { box: Box | null; products: Product[] } {
    let bestFit = { box: null, products: [] };
    let maxPackedProducts = 0;
    for (const box of AVAILABLE_BOXES) {
      const packedProducts = this.packProductsInBox(products, box);
      if (packedProducts.length > maxPackedProducts) {
        maxPackedProducts = packedProducts.length;
        bestFit = { box, products: packedProducts };
      }
    }
    return bestFit;
  }

  private packProductsInBox(products: Product[], box: Box): Product[] {
    const packedProducts: Product[] = [];
    const availableSpace = { ...box.dimensions };
    for (const product of products) {
      if (this.canFitProduct(product, availableSpace)) {
        packedProducts.push(product);
        this.updateAvailableSpace(availableSpace, product.dimensoes);
      }
    }
    return packedProducts;
  }

  private canFitProduct(product: Product, space: Dimensions): boolean {
    const { altura, largura, comprimento } = product.dimensoes;
    const orientations = [
      [altura, largura, comprimento],
      [altura, comprimento, largura],
      [largura, altura, comprimento],
      [largura, comprimento, altura],
      [comprimento, altura, largura],
      [comprimento, largura, altura],
    ];
    return orientations.some(([h, w, l]) =>
      h <= space.altura && w <= space.largura && l <= space.comprimento
    );
  }

  private updateAvailableSpace(space: Dimensions, productDims: Dimensions): void {
    const productVolume = this.calculateVolume(productDims);
    const spaceVolume = this.calculateVolume(space);
    const volumeRatio = Math.pow((spaceVolume - productVolume) / spaceVolume, 1 / 3);
    space.altura = Math.floor(space.altura * volumeRatio);
    space.largura = Math.floor(space.largura * volumeRatio);
    space.comprimento = Math.floor(space.comprimento * volumeRatio);
  }

  private calculateVolume(dimensions: Dimensions): number {
    return dimensions.altura * dimensions.largura * dimensions.comprimento;
  }

  getAvailableBoxes(): Box[] {
    return AVAILABLE_BOXES;
  }

  getProcessedOrders(): ProcessedOrder[] {
    return processedOrders;
  }

  getProcessedOrderById(id: number): ProcessedOrder | undefined {
    return processedOrders.find(order => order.id === id);
  }
}