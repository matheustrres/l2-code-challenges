import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

export interface User {
  id: number;
  username: string;
  password: string;
}

export interface UserResponse {
  id: number;
  username: string;
}

export interface RegisterResponse {
  message: string;
  user: UserResponse;
}

export interface LoginResponse {
  access_token: string;
  user: UserResponse;
}

export interface JwtPayload {
  username: string;
  sub: number;
}

const users: User[] = [
  { id: 1, username: 'admin', password: 'admin123' },
  { id: 2, username: 'user', password: 'user123' }
];

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async register(username: string, password: string): Promise<RegisterResponse> {
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
      throw new Error('Usuário já existe');
    }
    const newUser = {
      id: users.length + 1,
      username,
      password
    };
    users.push(newUser);
    return {
      message: 'Usuário criado com sucesso',
      user: {
        id: newUser.id,
        username: newUser.username
      }
    };
  }

  async login(username: string, password: string): Promise<LoginResponse> {
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
      throw new Error('Credenciais inválidas');
    }
    const payload = { username: user.username, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        username: user.username,
      },
    };
  }

  async validateToken(payload: JwtPayload): Promise<UserResponse | null> {
    const user = users.find(u => u.id === payload.sub);
    if (user) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  getAllUsers(): UserResponse[] {
    return users.map(u => ({ id: u.id, username: u.username }));
  }
}