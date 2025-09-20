# 📦 Packaging API

API para automatização do processo de embalagem de produtos usando algoritmos de otimização 3D (Bin Packing).

## 🚀 Funcionalidades

- ✅ **Algoritmo de Empacotamento 3D**: Otimiza o uso de caixas minimizando desperdício
- ✅ **3 Tamanhos de Caixas**: Suporte para diferentes dimensões de embalagem
- ✅ **API RESTful**: Endpoints padronizados com validação de dados
- ✅ **Autenticação JWT**: Segurança opcional para endpoints protegidos
- ✅ **Histórico de Pedidos**: Armazenamento e listagem de pedidos processados
- ✅ **Cadastro de Usuários**: Sistema de registro e autenticação
- ✅ **Documentação Swagger**: Interface interativa para testar a API
- ✅ **Testes Completos**: Unitários e E2E com alta cobertura
- ✅ **Docker Ready**: Containerização completa para deploy

## 📋 Caixas Disponíveis

| Caixa | Dimensões (A×L×C) | Volume |
|-------|-------------------|---------|
| Caixa 1 | 30×40×80 cm | 96.000 cm³ |
| Caixa 2 | 50×50×40 cm | 100.000 cm³ |
| Caixa 3 | 50×80×60 cm | 240.000 cm³ |

## 🏃‍♂️ Quick Start

### Com Docker (Recomendado)
```bash
# Clonar o repositório
git clone <repository-url>
cd packaging-api

# Subir a aplicação
docker-compose up --build

# A API estará disponível em:
# http://localhost:3000
# Swagger: http://localhost:3000/api
```

### Desenvolvimento Local
```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run start:dev

# Ou build e produção
npm run build
npm run start:prod
```

## 📚 Endpoints da API

### 🔓 Públicos
- `GET /packaging/boxes` - Listar caixas disponíveis
- `GET /packaging/orders` - Listar pedidos processados
- `GET /packaging/orders/:id` - Obter pedido específico
- `POST /packaging/pack-public` - Empacotar (sem autenticação)
- `POST /auth/register` - Cadastrar novo usuário

### 🔐 Autenticados
- `POST /auth/login` - Fazer login
- `GET /auth/users` - Listar usuários (debug)
- `POST /packaging/pack` - Empacotar (requer token JWT)

## 💡 Exemplo de Uso

### 1. Cadastrar Usuário (Opcional)
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "novousuario",
    "password": "senha123"
  }'
```

### 2. Login (Opcional)
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

### 3. Empacotar Produtos
```bash
curl -X POST http://localhost:3000/packaging/pack-public \
  -H "Content-Type: application/json" \
  -d '{
    "pedidos": [
      {
        "pedido_id": 1,
        "produtos": [
          {
            "produto_id": "PS5",
            "dimensoes": {
              "altura": 40,
              "largura": 10,
              "comprimento": 25
            }
          },
          {
            "produto_id": "Volante Logitech",
            "dimensoes": {
              "altura": 40,
              "largura": 30,
              "comprimento": 30
            }
          },
          {
            "produto_id": "Controle DualSense",
            "dimensoes": {
              "altura": 10,
              "largura": 15,
              "comprimento": 10
            }
          }
        ]
      },
      {
        "pedido_id": 2,
        "produtos": [
          {
            "produto_id": "Joystick Xbox",
            "dimensoes": {
              "altura": 15,
              "largura": 20,
              "comprimento": 10
            }
          },
          {
            "produto_id": "FIFA 24",
            "dimensoes": {
              "altura": 10,
              "largura": 30,
              "comprimento": 10
            }
          },
          {
            "produto_id": "Call of Duty",
            "dimensoes": {
              "altura": 30,
              "largura": 15,
              "comprimento": 10
            }
          },
          {
            "produto_id": "Assassins Creed",
            "dimensoes": {
              "altura": 10,
              "largura": 30,
              "comprimento": 10
            }
          },
          {
            "produto_id": "God of War",
            "dimensoes": {
              "altura": 10,
              "largura": 30,
              "comprimento": 10
            }
          }
        ]
      },
      {
        "pedido_id": 3,
        "produtos": [
          {
            "produto_id": "Headset HyperX",
            "dimensoes": {
              "altura": 25,
              "largura": 15,
              "comprimento": 20
            }
          },
          {
            "produto_id": "Webcam Logitech",
            "dimensoes": {
              "altura": 7,
              "largura": 10,
              "comprimento": 5
            }
          },
          {
            "produto_id": "Microfone Blue Yeti",
            "dimensoes": {
              "altura": 25,
              "largura": 10,
              "comprimento": 10
            }
          }
        ]
      },
      {
        "pedido_id": 4,
        "produtos": [
          {
            "produto_id": "Mouse Gamer Razer",
            "dimensoes": {
              "altura": 5,
              "largura": 8,
              "comprimento": 12
            }
          },
          {
            "produto_id": "Teclado Mecânico",
            "dimensoes": {
              "altura": 4,
              "largura": 45,
              "comprimento": 15
            }
          },
          {
            "produto_id": "Mousepad XL",
            "dimensoes": {
              "altura": 2,
              "largura": 80,
              "comprimento": 40
            }
          },
          {
            "produto_id": "Hub USB",
            "dimensoes": {
              "altura": 3,
              "largura": 15,
              "comprimento": 8
            }
          }
        ]
      },
      {
        "pedido_id": 5,
        "produtos": [
          {
            "produto_id": "Cadeira Gamer",
            "dimensoes": {
              "altura": 120,
              "largura": 60,
              "comprimento": 70
            }
          }
        ]
      },
      {
        "pedido_id": 6,
        "produtos": [
          {
            "produto_id": "Monitor 24 polegadas",
            "dimensoes": {
              "altura": 50,
              "largura": 60,
              "comprimento": 20
            }
          },
          {
            "produto_id": "Notebook Dell",
            "dimensoes": {
              "altura": 2,
              "largura": 35,
              "comprimento": 25
            }
          },
          {
            "produto_id": "Suporte Monitor",
            "dimensoes": {
              "altura": 40,
              "largura": 25,
              "comprimento": 25
            }
          },
          {
            "produto_id": "Cabo HDMI",
            "dimensoes": {
              "altura": 2,
              "largura": 15,
              "comprimento": 8
            }
          }
        ]
      },
      {
        "pedido_id": 7,
        "produtos": [
          {
            "produto_id": "SSD 1TB",
            "dimensoes": {
              "altura": 1,
              "largura": 10,
              "comprimento": 7
            }
          },
          {
            "produto_id": "HD Externo 2TB",
            "dimensoes": {
              "altura": 2,
              "largura": 8,
              "comprimento": 12
            }
          },
          {
            "produto_id": "Pendrive 64GB",
            "dimensoes": {
              "altura": 1,
              "largura": 2,
              "comprimento": 5
            }
          },
          {
            "produto_id": "Cartão SD",
            "dimensoes": {
              "altura": 0.5,
              "largura": 2,
              "comprimento": 3
            }
          },
          {
            "produto_id": "Case HD",
            "dimensoes": {
              "altura": 3,
              "largura": 12,
              "comprimento": 8
            }
          }
        ]
      },
      {
        "pedido_id": 8,
        "produtos": [
          {
            "produto_id": "Placa de Vídeo RTX",
            "dimensoes": {
              "altura": 5,
              "largura": 30,
              "comprimento": 25
            }
          },
          {
            "produto_id": "Processador Intel",
            "dimensoes": {
              "altura": 3,
              "largura": 5,
              "comprimento": 5
            }
          },
          {
            "produto_id": "Memória RAM 16GB",
            "dimensoes": {
              "altura": 1,
              "largura": 15,
              "comprimento": 3
            }
          },
          {
            "produto_id": "Fonte 650W",
            "dimensoes": {
              "altura": 8,
              "largura": 15,
              "comprimento": 14
            }
          }
        ]
      },
      {
        "pedido_id": 9,
        "produtos": [
          {
            "produto_id": "Tablet iPad",
            "dimensoes": {
              "altura": 1,
              "largura": 25,
              "comprimento": 17
            }
          },
          {
            "produto_id": "Carregador iPad",
            "dimensoes": {
              "altura": 3,
              "largura": 8,
              "comprimento": 8
            }
          },
          {
            "produto_id": "Capa Protetora",
            "dimensoes": {
              "altura": 2,
              "largura": 26,
              "comprimento": 18
            }
          },
          {
            "produto_id": "Apple Pencil",
            "dimensoes": {
              "altura": 1,
              "largura": 1,
              "comprimento": 17
            }
          }
        ]
      },
      {
        "pedido_id": 10,
        "produtos": [
          {
            "produto_id": "Smartphone Galaxy",
            "dimensoes": {
              "altura": 1,
              "largura": 8,
              "comprimento": 16
            }
          },
          {
            "produto_id": "Carregador Wireless",
            "dimensoes": {
              "altura": 2,
              "largura": 10,
              "comprimento": 10
            }
          },
          {
            "produto_id": "Fone Bluetooth",
            "dimensoes": {
              "altura": 5,
              "largura": 8,
              "comprimento": 6
            }
          },
          {
            "produto_id": "Power Bank",
            "dimensoes": {
              "altura": 2,
              "largura": 15,
              "comprimento": 8
            }
          },
          {
            "produto_id": "Cabo USB-C",
            "dimensoes": {
              "altura": 1,
              "largura": 12,
              "comprimento": 6
            }
          }
        ]
      },
      {
        "pedido_id": 11,
        "produtos": [
          {
            "produto_id": "Impressora Multifuncional",
            "dimensoes": {
              "altura": 25,
              "largura": 45,
              "comprimento": 35
            }
          },
          {
            "produto_id": "Cartucho Preto",
            "dimensoes": {
              "altura": 8,
              "largura": 12,
              "comprimento": 6
            }
          },
          {
            "produto_id": "Cartucho Colorido",
            "dimensoes": {
              "altura": 8,
              "largura": 12,
              "comprimento": 6
            }
          },
          {
            "produto_id": "Papel A4 (pacote)",
            "dimensoes": {
              "altura": 5,
              "largura": 30,
              "comprimento": 21
            }
          }
        ]
      },
      {
        "pedido_id": 12,
        "produtos": [
          {
            "produto_id": "Smart TV 55 polegadas",
            "dimensoes": {
              "altura": 75,
              "largura": 125,
              "comprimento": 8
            }
          }
        ]
      },
      {
        "pedido_id": 13,
        "produtos": [
          {
            "produto_id": "Livro Técnico",
            "dimensoes": {
              "altura": 3,
              "largura": 21,
              "comprimento": 28
            }
          },
          {
            "produto_id": "Caderno A4",
            "dimensoes": {
              "altura": 2,
              "largura": 21,
              "comprimento": 30
            }
          },
          {
            "produto_id": "Canetas (kit)",
            "dimensoes": {
              "altura": 2,
              "largura": 20,
              "comprimento": 5
            }
          },
          {
            "produto_id": "Régua 30cm",
            "dimensoes": {
              "altura": 0.5,
              "largura": 3,
              "comprimento": 31
            }
          },
          {
            "produto_id": "Calculadora",
            "dimensoes": {
              "altura": 2,
              "largura": 8,
              "comprimento": 12
            }
          }
        ]
      },
      {
        "pedido_id": 14,
        "produtos": [
          {
            "produto_id": "Cafeteira Elétrica",
            "dimensoes": {
              "altura": 35,
              "largura": 25,
              "comprimento": 20
            }
          },
          {
            "produto_id": "Filtros de Papel",
            "dimensoes": {
              "altura": 3,
              "largura": 15,
              "comprimento": 12
            }
          },
          {
            "produto_id": "Xícara Térmica",
            "dimensoes": {
              "altura": 15,
              "largura": 8,
              "comprimento": 8
            }
          }
        ]
      },
      {
        "pedido_id": 15,
        "produtos": [
          {
            "produto_id": "Caixa de Som Bluetooth",
            "dimensoes": {
              "altura": 8,
              "largura": 20,
              "comprimento": 12
            }
          },
          {
            "produto_id": "Cabo Auxiliar",
            "dimensoes": {
              "altura": 1,
              "largura": 10,
              "comprimento": 5
            }
          },
          {
            "produto_id": "Suporte Celular",
            "dimensoes": {
              "altura": 12,
              "largura": 8,
              "comprimento": 8
            }
          },
          {
            "produto_id": "Adaptador Bluetooth",
            "dimensoes": {
              "altura": 1,
              "largura": 3,
              "comprimento": 2
            }
          }
        ]
      }
    ]
  }
'
```

### 4. Listar Pedidos Processados
```bash
curl -X GET http://localhost:3000/packaging/orders
```

### 5. Resposta do Empacotamento
```json
{
  "pedidos": [
    {
      "pedido_id": 1,
      "caixas": [
        {
          "caixa_id": "Caixa 2",
          "produtos": ["PS5", "Volante"]
        }
      ]
    }
  ]
}
```

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes E2E
npm run test:e2e

# Cobertura
npm run test:cov
```

## 🛠️ Tecnologias

- **NestJS** - Framework Node.js
- **TypeScript** - Linguagem tipada
- **Swagger** - Documentação da API
- **JWT** - Autenticação
- **Jest** - Testes
- **Docker** - Containerização

## 🔧 Configuração

### Variáveis de Ambiente
```env
NODE_ENV=production
PORT=3000
JWT_SECRET=your-secret-key
```

### Usuários Padrão
- **admin** / **admin123** (administrador)
- **user** / **user123** (usuário comum)

## 🎯 Algoritmo de Empacotamento

A API implementa um algoritmo de **Bin Packing 3D** que:

1. **Ordena produtos** por volume (maiores primeiro)
2. **Testa orientações** - rota produtos em todas as orientações possíveis
3. **Greedy First-Fit** - usa a primeira caixa que cabe
4. **Minimiza caixas** - tenta empacotar o máximo por caixa
5. **Fallback** - marca produtos que não cabem como "não empacotáveis"

## 📄 Swagger UI

Acesse `http://localhost:3000/api` para:
- Ver todos os endpoints
- Testar a API interativamente
- Ver exemplos de request/response
- Fazer autenticação JWT

## 🐳 Deploy

### Produção com Docker
```bash
# Build da imagem
docker build -t packaging-api .

# Rodar container
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  -e JWT_SECRET=your-production-secret \
  packaging-api
```

## 📝 Licença

Este projeto está sob a licença MIT.