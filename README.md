# ToothFair Dental Clinic Backend

A robust NestJS backend API for the ToothFair Dental Clinic management system, built with TypeScript, MikroORM, and PostgreSQL.

## 📹 Assessment Video

Watch the backend assessment video: **[Assessment Video.mkv](./Assessment%20Video.mkv)**

_This video demonstrates the backend API functionality, database operations, and system architecture of the ToothFair Dental Clinic backend._

## 🚀 Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **Appointment Management**: Complete CRUD operations for dental appointments with status tracking
- **User Management**: Multi-role user system (Admin, Doctor, Staff, Patient)
- **User Profiles**: Profile management, appointment history, and preferences
- **Database**: PostgreSQL with MikroORM for type-safe database operations
- **API Documentation**: Swagger/OpenAPI documentation
- **Security**: Helmet, CORS, input validation, and rate limiting
- **Production Ready**: Docker and Kubernetes deployment on AWS EKS
- **Health Checks**: Kubernetes liveness and readiness probes
- **Auto Schema Generation**: Automatic database table creation on startup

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

### Users

- `GET /api/v1/users/profile` - Get user profile
- `PATCH /api/v1/users/profile` - Update user profile
- `PATCH /api/v1/users/change-password` - Change user password
- `GET /api/v1/users/appointments` - Get user's appointments

### Appointments

- `GET /api/v1/appointments` - Get all appointments (with pagination and filtering)
- `POST /api/v1/appointments` - Create new appointment
- `GET /api/v1/appointments/:id` - Get appointment by ID
- `PATCH /api/v1/appointments/:id` - Update appointment
- `DELETE /api/v1/appointments/:id` - Cancel appointment
- `GET /api/v1/appointments/available-slots` - Get available time slots

### Health Checks

- `GET /api/v1/health` - Health check endpoint
- `GET /api/v1/health/live` - Liveness probe
- `GET /api/v1/health/ready` - Readiness probe

## 🗄 Database Schema

### Users

- Multi-role system (Admin, Doctor, Staff, Patient)
- Secure password hashing with bcrypt
- Profile information (name, email, phone, date of birth, address)
- JWT token management

### Appointments

- Patient appointments with simplified schema
- Status tracking (Pending, Confirmed, Cancelled, Completed, No Show)
- Service and doctor names stored as strings
- Time slot management and conflict detection
- Notes, symptoms, diagnosis, treatment, and prescription fields
- Cost tracking and insurance information

### Simplified Architecture

- Removed separate Services and Doctors entities
- Service and doctor information stored directly in appointments
- Streamlined database operations for better performance

## 🚀 Production Deployment

### AWS EKS Deployment

The application is currently deployed on AWS EKS with the following setup:

1. **Build and push Docker image**

   ```bash
   docker build -t toothfair-backend .
   docker tag toothfair-backend:latest 302559617968.dkr.ecr.ap-southeast-1.amazonaws.com/toothfair-backend:latest
   docker push 302559617968.dkr.ecr.ap-southeast-1.amazonaws.com/toothfair-backend:latest
   ```

2. **Deploy to Kubernetes**

   ```bash
   # Apply database secrets
   kubectl apply -f k8s/db-secret.yaml

   # Deploy backend
   kubectl apply -f k8s/deployment.yaml
   kubectl apply -f k8s/service.yaml

   # Restart deployment to pick up new image
   kubectl rollout restart deployment/toothfair-backend -n toothfair
   ```

3. **Verify deployment**
   ```bash
   kubectl get pods
   kubectl get services
   kubectl get ingress
   ```

### Local Development with Docker Compose

For local development, you can use the provided Docker Compose setup:

```bash
# Start PostgreSQL and backend
docker-compose up --build

# The backend will be available at http://localhost:3000
# API documentation at http://localhost:3000/api/docs
```

## 🔧 Configuration

### Environment Variables

| Variable      | Description         | Default                 |
| ------------- | ------------------- | ----------------------- |
| `NODE_ENV`    | Environment mode    | `development`           |
| `PORT`        | Server port         | `3000`                  |
| `DB_HOST`     | Database host       | `localhost`             |
| `DB_PORT`     | Database port       | `5432`                  |
| `DB_USER`     | Database user       | `postgres`              |
| `DB_PASSWORD` | Database password   | `SQL2599`               |
| `DB_NAME`     | Database name       | `toothfair`             |
| `JWT_SECRET`  | JWT signing secret  | Required                |
| `CORS_ORIGIN` | CORS allowed origin | `http://localhost:5173` |
| `API_PREFIX`  | API route prefix    | `api/v1`                |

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

- **Health Check Endpoint**: `/api/v1/health`
- **Kubernetes Probes**: Liveness and readiness probes configured
- **Logging**: Structured logging with different levels
- **Database Schema**: Automatic table creation on startup
- **Error Handling**: Comprehensive error logging and validation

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
