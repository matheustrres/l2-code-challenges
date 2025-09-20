import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let jwtService: JwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn().mockReturnValue('mock-jwt-token'),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    jwtService = module.get<JwtService>(JwtService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('register', () => {
    it('should create a new user successfully', async () => {
      const result = await service.register('newuser', 'password123');

      expect(result).toHaveProperty('message', 'Usuário criado com sucesso');
      expect(result).toHaveProperty('user');
      expect(result.user.username).toBe('newuser');
      expect(result.user).toHaveProperty('id');
    });

    it('should throw error if user already exists', async () => {
      await expect(service.register('admin', 'password123')).rejects.toThrow('Usuário já existe');
    });
  });

  describe('login', () => {
    it('should return access token and user info for valid credentials', async () => {
      const result = await service.login('admin', 'admin123');

      expect(result).toHaveProperty('access_token');
      expect(result).toHaveProperty('user');
      expect(result.access_token).toBe('mock-jwt-token');
      expect(result.user.username).toBe('admin');
      expect(result.user.id).toBe(1);
    });

    it('should throw error for invalid credentials', async () => {
      await expect(service.login('invalid', 'admin123')).rejects.toThrow('Credenciais inválidas');
    });

    it('should throw error for wrong password', async () => {
      await expect(service.login('admin', 'wrongpassword')).rejects.toThrow('Credenciais inválidas');
    });

    it('should call jwtService.sign with correct payload', async () => {
      await service.login('admin', 'admin123');

      expect(jwtService.sign).toHaveBeenCalledWith({
        username: 'admin',
        sub: 1,
      });
    });
  });

  describe('validateToken', () => {
    it('should return user data without password when token payload is valid', async () => {
      const payload = { sub: 1, username: 'admin' };
      const result = await service.validateToken(payload);

      expect(result).toBeDefined();
      expect(result.username).toBe('admin');
      expect(result.id).toBe(1);
      expect(result).not.toHaveProperty('password');
    });

    it('should return null when user ID in payload does not exist', async () => {
      const payload = { sub: 999, username: 'nonexistent' };
      const result = await service.validateToken(payload);

      expect(result).toBeNull();
    });
  });

  describe('getAllUsers', () => {
    it('should return all users without passwords', () => {
      const result = service.getAllUsers();

      expect(result.length).toBeGreaterThanOrEqual(2);
      expect(result[0]).toHaveProperty('id');
      expect(result[0]).toHaveProperty('username');
      expect(result[0]).not.toHaveProperty('password');

      // Check that admin and user are present
      const usernames = result.map(u => u.username);
      expect(usernames).toContain('admin');
      expect(usernames).toContain('user');
    });
  });
});