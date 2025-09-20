export interface Dimensions {
  altura: number;
  largura: number;
  comprimento: number;
}

export interface Box {
  id: string;
  name: string;
  dimensions: Dimensions;
  volume: number;
}

export interface Product {
  produto_id: string;
  dimensoes: Dimensions;
  volume?: number;
}

export interface PackedProduct {
  produto_id: string;
  position?: {
    x: number;
    y: number;
    z: number;
  };
}

export interface PackedBox {
  caixa_id: string | null;
  produtos: string[];
  observacao?: string;
  remainingSpace?: Dimensions;
}

export const AVAILABLE_BOXES: Box[] = [
  {
    id: 'Caixa 1',
    name: 'Caixa 1',
    dimensions: { altura: 30, largura: 40, comprimento: 80 },
    volume: 30 * 40 * 80,
  },
  {
    id: 'Caixa 2',
    name: 'Caixa 2',
    dimensions: { altura: 50, largura: 50, comprimento: 40 },
    volume: 50 * 50 * 40,
  },
  {
    id: 'Caixa 3',
    name: 'Caixa 3',
    dimensions: { altura: 50, largura: 80, comprimento: 60 },
    volume: 50 * 80 * 60,
  },
];