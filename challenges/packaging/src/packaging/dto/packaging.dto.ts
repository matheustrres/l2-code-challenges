import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, IsArray, ValidateNested, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class DimensionsDto {
  @ApiProperty({ description: 'Altura do produto em centímetros', example: 40, minimum: 0.1 })
  @IsNumber()
  @Min(0.1)
  altura: number;

  @ApiProperty({ description: 'Largura do produto em centímetros', example: 10, minimum: 0.1 })
  @IsNumber()
  @Min(0.1)
  largura: number;

  @ApiProperty({ description: 'Comprimento do produto em centímetros', example: 25, minimum: 0.1 })
  @IsNumber()
  @Min(0.1)
  comprimento: number;
}

export class ProductDto {
  @ApiProperty({ description: 'ID único do produto', example: 'PS5' })
  @IsString()
  produto_id: string;

  @ApiProperty({ description: 'Dimensões do produto', type: DimensionsDto })
  @ValidateNested()
  @Type(() => DimensionsDto)
  dimensoes: DimensionsDto;
}

export class OrderDto {
  @ApiProperty({ description: 'ID único do pedido', example: 1 })
  @IsNumber()
  pedido_id: number;

  @ApiProperty({ description: 'Lista de produtos do pedido', type: [ProductDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductDto)
  produtos: ProductDto[];
}

export class PackagingRequestDto {
  @ApiProperty({ description: 'Lista de pedidos para empacotar', type: [OrderDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderDto)
  pedidos: OrderDto[];
}

// Response DTOs
export class PackedBoxDto {
  @ApiProperty({ description: 'ID da caixa utilizada', example: 'Caixa 1', nullable: true })
  caixa_id: string | null;

  @ApiProperty({ description: 'Lista de produtos na caixa', example: ['PS5', 'Volante'] })
  produtos: string[];

  @ApiProperty({ description: 'Observação sobre o empacotamento', required: false })
  observacao?: string;
}

export class PackedOrderDto {
  @ApiProperty({ description: 'ID do pedido', example: 1 })
  pedido_id: number;

  @ApiProperty({ description: 'Lista de caixas utilizadas', type: [PackedBoxDto] })
  caixas: PackedBoxDto[];
}

export class PackagingResponseDto {
  @ApiProperty({ description: 'Lista de pedidos empacotados', type: [PackedOrderDto] })
  pedidos: PackedOrderDto[];
}

export class BoxInfoDto {
  @ApiProperty({ description: 'ID da caixa', example: 'Caixa 1' })
  id: string;

  @ApiProperty({ description: 'Nome da caixa', example: 'Caixa 1' })
  name: string;

  @ApiProperty({ description: 'Dimensões da caixa', type: DimensionsDto })
  dimensions: DimensionsDto;

  @ApiProperty({ description: 'Volume da caixa em cm³', example: 96000 })
  volume: number;
}

// Additional DTOs for order history
export class ProcessedOrderHistoryDto {
  @ApiProperty({ description: 'ID único do pedido processado', example: 1 })
  id: number;

  @ApiProperty({ description: 'Timestamp do processamento', example: '2024-01-01T12:00:00.000Z' })
  timestamp: string;

  @ApiProperty({ description: 'Dados do empacotamento', type: PackagingResponseDto })
  data: PackagingResponseDto;
}