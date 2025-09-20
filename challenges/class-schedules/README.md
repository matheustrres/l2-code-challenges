# 🎓 Sistema de Horários de Aulas

Sistema desenvolvido para o Professor Girafales (novo diretor da escola do Chavito) consultar informações sobre horários de professores e salas de aula.

## 🚀 Início Rápido com Docker

### 1. **Iniciar MySQL com Docker Compose:**
```bash
docker-compose up -d
```

### 2. **Aguardar inicialização do MySQL (cerca de 30 segundos), depois executar a aplicação:**
```bash
npm install
npm run start
```

### 3. **Parar os containers quando terminar:**
```bash
docker-compose down
```

## 📋 Funcionalidades

### ✅ **Consultas SQL Implementadas:**

1. **Horas comprometidas por professor** - Consulta que mostra a quantidade de horas que cada professor tem em aulas
2. **Lista de salas com horários** - Mostra horários livres e ocupados de cada sala

### 📊 **Relatórios Gerados:**

- **Relatório de Professores**: ID, departamento, título, total de aulas e horas comprometidas
- **Relatório de Salas**: Para cada sala, mostra horários ocupados e horários livres por dia da semana

## 🗂️ Estrutura do Projeto

- `schema.sql` - Schema completo do banco com dados de exemplo
- `professor_hours_query.sql` - Consulta SQL para horas dos professores
- `room_schedules_query.sql` - Consulta SQL para horários das salas
- `index.js` - Aplicação principal que gera relatórios detalhados
- `docker-compose.yml` - Configuração do container MySQL
- `instructions.md` - Instruções originais do desafio
- `image.png` - Diagrama ER do banco de dados

## 🛠️ Tecnologias

- **Node.js** - Runtime JavaScript
- **MySQL 8.0** - Sistema de gerenciamento de banco de dados
- **mysql2** - Driver MySQL para Node.js
- **Docker** - Containerização do banco de dados

## 🗄️ Banco de Dados

### **Configuração Automática:**
- **Porta**: 3306
- **Database**: `school` (criado automaticamente)
- **Usuário**: `school_user`
- **Senha**: `school_pass`
- **Schema**: Carregado automaticamente do `schema.sql`

### **Estrutura das Tabelas:**
- `DEPARTMENT` - Departamentos
- `PROFESSOR` - Professores
- `TITLE` - Títulos/cargos
- `BUILDING` - Prédios
- `ROOM` - Salas
- `SUBJECT` - Disciplinas
- `CLASS` - Turmas
- `CLASS_SCHEDULE` - Horários das aulas
- `PROFESSOR_CLASS` - Relacionamento professor-turma
- `SUBJECT_PREREQUISITE` - Pré-requisitos

## 📈 Exemplo de Saída

### Relatório de Professores:
```
=== PROFESSOR HOURS REPORT ===

Professor ID: 1 (Mathematics - Professor)
Total Classes: 3
Hours Committed: 4.5 hours

Professor ID: 2 (Computer Science - Associate Professor)
Total Classes: 1
Hours Committed: 1.5 hours
```

### Relatório de Salas:
```
=== ROOM SCHEDULES REPORT ===

Room: 1 (Main Building)
Occupied Schedules:
  - Monday 08:00:00-09:30:00: Calculus I (MATH101-001) - Mathematics
  - Wednesday 08:00:00-09:30:00: Calculus I (MATH101-001) - Mathematics

Free Slots:
  Monday:
    - 09:30:00 to 17:00:00
  Tuesday:
    - 08:00:00 to 17:00:00
```

## 🎯 Requisitos Atendidos

✅ **Consulta SQL** - Quantidade de horas comprometidas por professor
✅ **Lista de salas** - Horários livres e ocupados com SQL + Node.js
✅ **Modelo ER** - Implementação completa conforme diagrama
✅ **Docker** - Configuração para execução isolada
✅ **Dados de exemplo** - Schema com dados realistas para teste