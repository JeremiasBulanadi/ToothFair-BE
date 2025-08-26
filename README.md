# ToothFair Dental Clinic Backend

A robust NestJS backend API for the ToothFair Dental Clinic management system, built with TypeScript, MikroORM, and PostgreSQL.

## 🚀 Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **Appointment Management**: Complete CRUD operations for dental appointments
- **User Management**: Multi-role user system (Admin, Doctor, Staff, Patient)
- **Service Management**: Dental services catalog with pricing and descriptions
- **Database**: PostgreSQL with MikroORM for type-safe database operations
- **API Documentation**: Swagger/OpenAPI documentation
- **Security**: Helmet, CORS, input validation, and rate limiting
- **Production Ready**: Docker and Kubernetes deployment configurations

## 🛠 Tech Stack

- **Framework**: NestJS 10.x
- **Language**: TypeScript
- **Database**: PostgreSQL 15
- **ORM**: MikroORM 5.x
- **Authentication**: JWT with Passport
- **Validation**: class-validator & class-transformer
- **Documentation**: Swagger/OpenAPI
- **Containerization**: Docker
- **Orchestration**: Kubernetes

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL 15+
- Docker & Docker Compose (for containerized development)
- Kubernetes cluster (for production deployment)

## 🚀 Quick Start

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd toothfair-be
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Database setup**
   ```bash
   # Start PostgreSQL (if using Docker)
   docker run -d --name postgres \
     -e POSTGRES_DB=toothfair \
     -e POSTGRES_USER=postgres \
     -e POSTGRES_PASSWORD=password \
     -p 5432:5432 \
     postgres:15-alpine

   # Run migrations
   npm run migration:up
   ```

5. **Start development server**
   ```bash
   npm run start:dev
   ```

6. **Access API documentation**
   ```
   http://localhost:3000/api/docs
   ```

### Docker Development

```bash
# Build and run with Docker Compose
docker-compose up --build

# Or build and run individually
docker build -t toothfair-backend .
docker run -p 3000:3000 toothfair-backend
```

## 📚 API Endpoints

### Authentication
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration

### Appointments
- `GET /api/v1/appointments` - Get all appointments (with pagination)
- `POST /api/v1/appointments` - Create new appointment
- `GET /api/v1/appointments/:id` - Get appointment by ID
- `PATCH /api/v1/appointments/:id` - Update appointment
- `DELETE /api/v1/appointments/:id` - Cancel appointment
- `GET /api/v1/appointments/available-slots` - Get available time slots

## 🗄 Database Schema

### Users
- Multi-role system (Admin, Doctor, Staff, Patient)
- Secure password hashing with bcrypt
- Profile information and medical history

### Appointments
- Patient-doctor-service relationships
- Status tracking (Pending, Confirmed, Cancelled, Completed)
- Time slot management and conflict detection

### Services
- Dental services catalog
- Pricing and duration information
- Category-based organization

## 🚀 Production Deployment

### Kubernetes Deployment

1. **Build and push Docker image**
   ```bash
   docker build -t your-registry/toothfair-backend:latest .
   docker push your-registry/toothfair-backend:latest
   ```

2. **Deploy to Kubernetes**
   ```bash
   # Apply secrets first
   kubectl apply -f k8s/secrets.yaml
   
   # Deploy PostgreSQL
   kubectl apply -f k8s/postgres.yaml
   
   # Deploy backend
   kubectl apply -f k8s/deployment.yaml
   kubectl apply -f k8s/service.yaml
   kubectl apply -f k8s/ingress.yaml
   ```

3. **Verify deployment**
   ```bash
   kubectl get pods
   kubectl get services
   kubectl get ingress
   ```

### AWS EKS Deployment

1. **Create EKS cluster**
   ```bash
   eksctl create cluster --name toothfair-cluster --region us-east-1
   ```

2. **Deploy using the provided Kubernetes manifests**
   ```bash
   kubectl apply -f k8s/
   ```

3. **Configure AWS Load Balancer Controller for ingress**

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `3000` |
| `DB_HOST` | Database host | `localhost` |
| `DB_PORT` | Database port | `5432` |
| `DB_USER` | Database user | `postgres` |
| `DB_PASSWORD` | Database password | `password` |
| `DB_NAME` | Database name | `toothfair` |
| `JWT_SECRET` | JWT signing secret | Required |
| `CORS_ORIGIN` | CORS allowed origin | `http://localhost:5173` |

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📝 Database Migrations

```bash
# Create migration
npm run migration:create

# Run migrations
npm run migration:up

# Rollback migration
npm run migration:down

# Update schema
npm run schema:update
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-based Access Control**: Different permissions for different user roles
- **Input Validation**: Comprehensive request validation
- **CORS Protection**: Configurable cross-origin resource sharing
- **Helmet**: Security headers middleware
- **Rate Limiting**: API rate limiting (can be configured)
- **SQL Injection Protection**: MikroORM provides parameterized queries

## 📊 Monitoring & Health Checks

- **Health Check Endpoint**: `/health`
- **Kubernetes Probes**: Liveness and readiness probes configured
- **Logging**: Structured logging with different levels
- **Metrics**: Can be extended with Prometheus metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the API documentation at `/api/docs`
