import { Controller, Post, Body, Get, UseGuards, Param, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { PackagingService } from '../services/packaging.service';
import {
  PackagingRequestDto,
  PackagingResponseDto,
  BoxInfoDto,
  ProcessedOrderHistoryDto
} from '../dto/packaging.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@ApiTags('packaging')
@Controller('packaging')
export class PackagingController {
  constructor(private readonly packagingService: PackagingService) {}

  @Post('pack')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Empacotar pedidos',
    description: 'Recebe uma lista de pedidos com produtos e suas dimensões, retorna o empacotamento otimizado'
  })
  @ApiBody({ type: PackagingRequestDto })
  @ApiResponse({
    status: 200,
    description: 'Empacotamento realizado com sucesso',
    type: PackagingResponseDto
  })
  @ApiResponse({
    status: 400,
    description: 'Dados de entrada inválidos'
  })
  @ApiResponse({
    status: 401,
    description: 'Token de autenticação inválido ou ausente'
  })
  packOrders(@Body() request: PackagingRequestDto): PackagingResponseDto {
    return this.packagingService.packOrders(request.pedidos);
  }

  @Get('boxes')
  @ApiOperation({
    summary: 'Listar caixas disponíveis',
    description: 'Retorna informações sobre todas as caixas disponíveis para empacotamento'
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de caixas disponíveis',
    type: [BoxInfoDto]
  })
  getAvailableBoxes(): BoxInfoDto[] {
    return this.packagingService.getAvailableBoxes();
  }

  @Post('pack-public')
  @ApiOperation({
    summary: 'Empacotar pedidos (público)',
    description: 'Versão pública do endpoint de empacotamento para testes (sem autenticação)'
  })
  @ApiBody({ type: PackagingRequestDto })
  @ApiResponse({
    status: 200,
    description: 'Empacotamento realizado com sucesso',
    type: PackagingResponseDto
  })
  @ApiResponse({
    status: 400,
    description: 'Dados de entrada inválidos'
  })
  packOrdersPublic(@Body() request: PackagingRequestDto): PackagingResponseDto {
    return this.packagingService.packOrders(request.pedidos);
  }

  @Get('orders')
  @ApiOperation({
    summary: 'Listar pedidos processados',
    description: 'Retorna histórico de todos os pedidos processados'
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de pedidos processados',
    type: PackagingResponseDto
  })
  getProcessedOrders(): PackagingResponseDto {
    const orders = this.packagingService.getProcessedOrders();
    if (orders.length === 0) {
      return { pedidos: [] };
    }

    // Combine all processed orders into the expected format
    const allPedidos = orders.flatMap(order => order.data.pedidos);
    return { pedidos: allPedidos };
  }

  @Get('orders/:id')
  @ApiOperation({
    summary: 'Obter pedido processado específico',
    description: 'Retorna detalhes de um pedido processado específico'
  })
  @ApiParam({
    name: 'id',
    description: 'ID do pedido processado',
    type: 'number'
  })
  @ApiResponse({
    status: 200,
    description: 'Detalhes do pedido processado',
    type: ProcessedOrderHistoryDto
  })
  @ApiResponse({
    status: 404,
    description: 'Pedido não encontrado'
  })
  getProcessedOrderById(@Param('id', ParseIntPipe) id: number): ProcessedOrderHistoryDto {
    const order = this.packagingService.getProcessedOrderById(id);
    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }
    return order;
  }
}