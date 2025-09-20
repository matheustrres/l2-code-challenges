import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Packaging API (e2e)', () => {
  let app: INestApplication;
  let authToken: string;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    // Get auth token for protected endpoints
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        username: 'admin',
        password: 'admin123',
      })
      .expect(200);

    authToken = loginResponse.body.access_token;
  });

  afterEach(async () => {
    await app.close();
  });

  describe('/auth/register (POST)', () => {
    it('should register a new user', () => {
      return request(app.getHttpServer())
        .post('/auth/register')
        .send({
          username: 'testuser',
          password: 'password123',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('message', 'Usuário criado com sucesso');
          expect(res.body).toHaveProperty('user');
          expect(res.body.user.username).toBe('testuser');
        });
    });

    it('should reject duplicate username', () => {
      return request(app.getHttpServer())
        .post('/auth/register')
        .send({
          username: 'admin',
          password: 'password123',
        })
        .expect(400);
    });
  });

  describe('/auth/login (POST)', () => {
    it('should login with valid credentials', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({
          username: 'admin',
          password: 'admin123',
        })
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('access_token');
          expect(res.body).toHaveProperty('user');
          expect(res.body.user.username).toBe('admin');
        });
    });

    it('should reject invalid credentials', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({
          username: 'admin',
          password: 'wrongpassword',
        })
        .expect(401);
    });
  });

  describe('/auth/users (GET)', () => {
    it('should return list of users', () => {
      return request(app.getHttpServer())
        .get('/auth/users')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThanOrEqual(2);
          expect(res.body[0]).toHaveProperty('id');
          expect(res.body[0]).toHaveProperty('username');
          expect(res.body[0]).not.toHaveProperty('password');
        });
    });
  });

  describe('/packaging/boxes (GET)', () => {
    it('should return available boxes', () => {
      return request(app.getHttpServer())
        .get('/packaging/boxes')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body).toHaveLength(3);
          expect(res.body[0]).toHaveProperty('id');
          expect(res.body[0]).toHaveProperty('dimensions');
          expect(res.body[0]).toHaveProperty('volume');
        });
    });
  });

  describe('/packaging/pack-public (POST)', () => {
    it('should pack orders without authentication', () => {
      const testOrder = {
        pedidos: [
          {
            pedido_id: 1,
            produtos: [
              {
                produto_id: 'Test Product',
                dimensoes: { altura: 10, largura: 10, comprimento: 10 }
              }
            ]
          }
        ]
      };

      return request(app.getHttpServer())
        .post('/packaging/pack-public')
        .send(testOrder)
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('pedidos');
          expect(res.body.pedidos).toHaveLength(1);
          expect(res.body.pedidos[0]).toHaveProperty('pedido_id', 1);
          expect(res.body.pedidos[0]).toHaveProperty('caixas');
          expect(res.body.pedidos[0].caixas[0]).toHaveProperty('caixa_id');
          expect(res.body.pedidos[0].caixas[0]).toHaveProperty('produtos');
        });
    });

    it('should handle products that do not fit', () => {
      const testOrder = {
        pedidos: [
          {
            pedido_id: 1,
            produtos: [
              {
                produto_id: 'Giant Product',
                dimensoes: { altura: 200, largura: 200, comprimento: 200 }
              }
            ]
          }
        ]
      };

      return request(app.getHttpServer())
        .post('/packaging/pack-public')
        .send(testOrder)
        .expect(200)
        .expect((res) => {
          expect(res.body.pedidos[0].caixas[0].caixa_id).toBeNull();
          expect(res.body.pedidos[0].caixas[0]).toHaveProperty('observacao');
        });
    });
  });

  describe('/packaging/pack (POST)', () => {
    it('should require authentication', () => {
      const testOrder = {
        pedidos: [
          {
            pedido_id: 1,
            produtos: [
              {
                produto_id: 'Test Product',
                dimensoes: { altura: 10, largura: 10, comprimento: 10 }
              }
            ]
          }
        ]
      };

      return request(app.getHttpServer())
        .post('/packaging/pack')
        .send(testOrder)
        .expect(401);
    });

    it('should pack orders with valid authentication', () => {
      const testOrder = {
        pedidos: [
          {
            pedido_id: 1,
            produtos: [
              {
                produto_id: 'Test Product',
                dimensoes: { altura: 10, largura: 10, comprimento: 10 }
              }
            ]
          }
        ]
      };

      return request(app.getHttpServer())
        .post('/packaging/pack')
        .set('Authorization', `Bearer ${authToken}`)
        .send(testOrder)
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('pedidos');
          expect(res.body.pedidos).toHaveLength(1);
        });
    });
  });
});