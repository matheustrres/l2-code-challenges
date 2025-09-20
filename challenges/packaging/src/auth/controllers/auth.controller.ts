import { Controller, Post, Body, Get, HttpException, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { AuthService, RegisterResponse, LoginResponse, UserResponse } from '../services/auth.service';
import { LoginDto, LoginResponseDto, RegisterDto, RegisterResponseDto } from '../dto/auth.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({
    summary: 'Cadastrar usuário',
    description: 'Cria um novo usuário no sistema'
  })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({
    status: 201,
    description: 'Usuário criado com sucesso',
    type: RegisterResponseDto
  })
  @ApiResponse({
    status: 400,
    description: 'Usuário já existe ou dados inválidos'
  })
  async register(@Body() registerDto: RegisterDto): Promise<RegisterResponse> {
    try {
      return await this.authService.register(registerDto.username, registerDto.password);
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Post('login')
  @ApiOperation({
    summary: 'Fazer login',
    description: 'Autentica o usuário e retorna um token JWT'
  })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 200,
    description: 'Login realizado com sucesso',
    type: LoginResponseDto
  })
  @ApiResponse({
    status: 401,
    description: 'Credenciais inválidas'
  })
  async login(@Body() loginDto: LoginDto): Promise<LoginResponse> {
    try {
      return await this.authService.login(loginDto.username, loginDto.password);
    } catch (error) {
      throw new HttpException('Credenciais inválidas', HttpStatus.UNAUTHORIZED);
    }
  }

  @Get('users')
  @ApiOperation({
    summary: 'Listar usuários',
    description: 'Lista todos os usuários cadastrados (para debug)'
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de usuários'
  })
  getUsers(): UserResponse[] {
    return this.authService.getAllUsers();
  }
}