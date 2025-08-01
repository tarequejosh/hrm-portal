# HRM Career Portal

A microservices-based Human Resource Management (HRM) Career Portal built with Spring Boot and React.

## Prerequisites

- Java 17 or later
- Node.js 16+ and npm 8+
- MySQL 8.0+
- Maven 3.8+

## Setup Instructions

### 1. Database Setup

1. Make sure MySQL is running on your system
2. Create a copy of `.env.example` to `.env` and update the database credentials:
   ```bash
   cp .env.example .env
   ```
3. Run the database setup script (update the MySQL root password in the script first):
   ```bash
   ./scripts/setup_mysql.sh
   ```

### 2. Backend Services

1. Start the service registry (Eureka Server):
   ```bash
   cd service-registry
   mvn spring-boot:run
   ```

2. Start the API Gateway:
   ```bash
   cd ../api-gateway
   mvn spring-boot:run
   ```

3. Start the Job Service:
   ```bash
   cd ../job-service
   mvn spring-boot:run
   ```

4. Start the Employee Service:
   ```bash
   cd ../employee-service
   mvn spring-boot:run
   ```

### 3. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

## Services

- **Service Registry**: http://localhost:8761
- **API Gateway**: http://localhost:8080
- **Job Service**: http://localhost:8082
- **Employee Service**: http://localhost:8081
- **Frontend**: http://localhost:3000

## API Documentation

API documentation is available at:
- http://localhost:8080/swagger-ui.html (when services are running)

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
# Database Configuration
SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/hrm_job_service?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
SPRING_DATASOURCE_USERNAME=hrm_user
SPRING_DATASOURCE_PASSWORD=hrm_password

# Server Configuration
SERVER_PORT=8082

# Eureka Server
EUREKA_CLIENT_SERVICE_URL_DEFAULTZONE=http://localhost:8761/eureka/
```

## Development

### Running Tests

```bash
# Run tests for all services
mvn test

# Run tests for a specific service
cd service-name
mvn test
```

### Building for Production

```bash
# Build all services
mvn clean package -DskipTests

# Build a specific service
cd service-name
mvn clean package -DskipTests
```

## Deployment

1. Build all services:
   ```bash
   mvn clean package -DskipTests
   ```

2. Deploy the generated JAR files to your server.

3. Configure environment variables for production.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
