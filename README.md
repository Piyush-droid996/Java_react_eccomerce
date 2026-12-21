# EazyStore — Full-Stack E-Commerce Application

EazyStore is a full-stack e-commerce application built using React and Spring Boot. It provides product and category browsing, user authentication, shopping cart management, order processing, and administrator functionality.

The application is deployed using a cloud-based architecture:

- **Frontend:** Vercel
- **Backend:** Render
- **Production database:** TiDB Cloud
- **Local database:** MySQL 8.4
- **Containerization:** Docker and Docker Compose

This repository's `main` branch represents the stable, non-AI application release. Experimental AI shopping-assistant work is maintained separately and is not part of the currently deployed application.

## 1. Live Application

| Component | URL |
|---|---|
| EazyStore frontend | https://java-react-eccomerce.vercel.app |
| Backend products API | https://eazystore-backend-dh9k.onrender.com/api/v1/products |
| GitHub repository | https://github.com/Piyush-droid996/Java_react_eccomerce |

The public product API and storefront have been verified after deployment. Authentication, cart, order and administrator workflows still require complete production end-to-end verification.

## 2. Features

### Customer features

- User registration and login.
- JWT-based authentication.
- Public product catalogue.
- Product details.
- Keyword-based product search.
- Category filtering.
- Pagination and sorting.
- Shopping cart management.
- Order placement from the authenticated user's cart.
- Customer order listing and order details.

### Administrator features

- Administrator product management.
- Category management.
- Dashboard summary.
- User listing and account enable/disable operations.
- Viewing all customer orders.
- Updating order status.

### Current limitations

- No payment gateway integration.
- No shipping-provider integration.
- No product-image upload endpoint.
- No wishlist functionality.
- No conversational shopping-assistant interface in the stable deployed release.
- Frontend automated test suite is not currently configured.

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Programming language | Java 21 |
| Backend framework | Spring Boot 3.5.16 |
| Backend API | Spring MVC / REST |
| Security | Spring Security |
| Authentication | JWT / JJWT 0.12.7 |
| Persistence | Spring Data JPA |
| ORM | Hibernate |
| Database connectivity | MySQL Connector/J |
| Local database | MySQL 8.4 |
| Production database | TiDB Cloud, MySQL-compatible |
| API documentation | Springdoc OpenAPI 2.8.9 |
| Frontend | React 19 |
| Frontend build tool | Vite 8 |
| Routing | React Router 7 |
| HTTP client | Axios |
| UI libraries | Bootstrap 5, React Icons, Font Awesome |
| Build tool | Maven Wrapper |
| Containerization | Docker |
| Frontend production server | Nginx |
| Frontend hosting | Vercel |
| Backend hosting | Render |
| Database hosting | TiDB Cloud |
| Version control | Git and GitHub |

Dependency versions are based on the checked-in project manifests. Hosting plans, platform limits and runtime versions may change independently.

## 4. System Architecture

### 4.1 Production architecture

```text
                 CUSTOMER BROWSER
                        |
                        | HTTPS
                        v
              VERCEL - REACT FRONTEND
              ------------------------
              React 19 / Vite
              React Router
              Authentication Context
              Cart Context
              Axios API Client
                        |
                        | HTTPS / REST API
                        | Authorization: Bearer JWT
                        v
              RENDER - SPRING BOOT API
              -------------------------
              Java 21
              Spring Boot 3.5.16
              Spring MVC Controllers
              Spring Security
              JWT Authentication Filter
              DTOs and Validation
              Service Layer
              Spring Data JPA
              Hibernate
                        |
                        | JDBC / MySQL Protocol
                        | SSL connection
                        v
                 TIDB CLOUD DATABASE
                 --------------------
                 MySQL-compatible database
                 Database: eazystore
                 AWS Singapore region
```

### 4.2 Local development architecture

```text
React Development Server
http://localhost:5173
          |
          | REST API
          v
Spring Boot Application
http://localhost:8080
          |
          | JDBC
          v
Docker MySQL 8.4
localhost:3307
Database: eazystore
```

The local development environment and production environment use separate database configurations.

### 4.3 Request lifecycle

A typical customer request follows this flow:

1. The customer interacts with a React page.
2. The page calls a feature-specific API module.
3. The shared Axios client sends an HTTP request to the backend.
4. If authentication is required, the client attaches the JWT in the Authorization header.
5. Spring Security processes the request.
6. The JWT authentication filter validates the authentication context.
7. The request reaches the appropriate REST controller.
8. The controller delegates business operations to the service layer.
9. The service interacts with Spring Data JPA repositories.
10. Hibernate executes database operations.
11. The backend returns an HTTP response.
12. React updates the user interface.

### 4.4 Backend architecture

The backend follows a layered architecture:

```text
Controller Layer
       |
       v
Service Layer
       |
       v
Repository Layer
       |
       v
Database
```

Responsibilities:

| Layer | Responsibility |
|---|---|
| Controller | HTTP endpoints, request handling and response mapping |
| DTO | Request and response data transfer |
| Service | Business rules and workflows |
| Repository | Database access through Spring Data JPA |
| Entity | Database table mapping |
| Security | Authentication and authorization |
| Exception | Application exceptions and global error handling |
| Config | Application configuration, security and CORS |

### 4.5 Backend package structure

Base package:

`Eazy_Store/src/main/java/com/eazybytes/eazystore/`

```text
com.eazybytes.eazystore
|
|-- config/
|-- controller/
|-- dto/
|-- entity/
|-- exception/
|-- repository/
|-- security/
|-- service/
|   |-- impl/
|
|-- EazyStoreApplication.java
```

### 4.6 Frontend architecture

The frontend uses a feature-oriented React structure.

```text
frontend/src/
|
|-- api/
|   |-- apiClient.js
|   |-- feature API modules
|
|-- components/
|-- context/
|-- hooks/
|-- layouts/
|-- pages/
|-- routes/
|-- services/
|-- utils/
```

Responsibilities:

- `api/`: API endpoint modules and shared Axios client.
- `components/`: Reusable UI components.
- `context/`: Authentication and cart state.
- `hooks/`: Reusable application logic and data loading.
- `layouts/`: Shared page layouts.
- `pages/`: Customer and administrator screens.
- `routes/`: Route definitions and UI route protection.
- `services/`: Existing service adapters.
- `utils/`: Shared utilities, constants and storage helpers.

The `api/` and `services/` directories currently have some overlapping responsibilities. Consolidation is a future refactoring opportunity and should be done only after call-site and test coverage is established.

## 5. Application Workflows

### 5.1 User registration

```text
Customer
   |
   v
Registration Form
   |
   v
POST /api/v1/auth/register
   |
   v
Auth Controller
   |
   v
Auth Service
   |
   v
Password Processing and USER Role Assignment
   |
   v
User Repository
   |
   v
Database
```

Public registration creates a normal `USER` account. A client cannot assign itself an administrator role through the registration request.

### 5.2 Login and authentication

```text
Customer Login
      |
      v
POST /api/v1/auth/login
      |
      v
Spring Security Authentication
      |
      v
Account and Password Validation
      |
      v
JWT Generation
      |
      v
Token and Role Returned
      |
      v
Frontend Stores Authentication State
      |
      v
Axios Sends Bearer Token
      |
      v
JWT Authentication Filter
      |
      v
Authorized API Request
```

The frontend stores the JWT in browser local storage. The shared Axios client attaches the token to authenticated requests.

Frontend protected routes are intended to improve navigation and user experience. They are not the security boundary. Backend authorization remains authoritative.

### 5.3 Product browsing

```text
Customer
   |
   v
Product Listing Page
   |
   v
Product API Module
   |
   v
GET /api/v1/products
   |
   v
Product Controller
   |
   v
Product Service
   |
   v
Product Repository
   |
   v
Database
   |
   v
Paginated Product Response
   |
   v
React Product Cards
```

Supported query parameters include:

- `keyword`
- `page`
- `size`
- `sortBy`
- `direction`
- `categoryId`

The product listing supports keyword search, category filtering, sorting and pagination.

### 5.4 Shopping cart

```text
Authenticated Customer
        |
        v
Add Product to Cart
        |
        v
POST /api/v1/cart
        |
        v
Cart Controller
        |
        v
Cart Service
        |
        v
Cart Repository
        |
        v
Database
        |
        v
Cart Response
```

Cart operations are associated with the authenticated account.

Supported operations include viewing cart entries, adding products, updating quantities and removing entries.

### 5.5 Order placement

```text
Authenticated Customer
        |
        v
Place Order
        |
        v
POST /api/v1/orders
        |
        v
Order Controller
        |
        v
Order Service
        |
        |-- Read authenticated customer's cart
        |-- Calculate order data
        |-- Create order
        |-- Create order items
        |-- Persist changes
        |
        v
Order Repository
        |
        v
Database
        |
        v
Order Response
```

The order endpoint creates an order from the authenticated customer's cart. It does not require a request body.

Individual order access must be restricted to the order owner. Administrator order operations are protected separately.

### 5.6 Administrator workflows

Administrator operations include:

- Creating, updating and deleting products.
- Creating, updating and deleting categories.
- Viewing dashboard information.
- Listing users.
- Enabling and disabling user accounts.
- Viewing all orders.
- Updating order status.

Administrator authorization must be enforced on the backend using Spring Security, not only through frontend route protection.

## 6. Database Design

The application uses six primary tables.

| Table | Purpose |
|---|---|
| `users` | User accounts, roles and account status |
| `categories` | Product categories |
| `products` | Product catalogue |
| `cart` | Customer shopping cart entries |
| `orders` | Customer orders |
| `order_items` | Products and quantities associated with orders |

### 6.1 Entity relationships

```text
Category
   |
   | 1 : Many
   v
Products
   ^
   | Many : 1
   |
Cart -------- User
               |
               | 1 : Many
               v
             Orders
               |
               | 1 : Many
               v
           Order Items
               |
               | Many : 1
               v
            Products
```

Additional relationships:

- A user can have multiple cart entries.
- A user can place multiple orders.
- A cart entry references a product.
- Each order item references an order and a product.
- Every product belongs to a category.

### 6.2 Database environments

| Environment | Database |
|---|---|
| Local development | MySQL 8.4 |
| Production | TiDB Cloud |

Both use the MySQL-compatible JDBC driver.

The production database uses the `eazystore` database name.

### 6.3 Database migration

The existing local database was migrated to TiDB Cloud using a SQL data export and import workflow.

Migration activities included:

1. Exporting existing data using `mysqldump`.
2. Correcting a PowerShell redirection encoding issue that initially produced a UTF-16 file.
3. Importing the corrected SQL dump into TiDB.
4. Checking the migrated record counts.
5. Checking foreign-key relationships and orphan records.

Verified record counts after migration:

| Table | Records |
|---|---:|
| users | 5 |
| categories | 6 |
| products | 18 |
| cart | 3 |
| orders | 7 |
| order_items | 13 |
| **Total** | **52** |

The checked foreign-key integrity queries returned zero orphan records.

The source and target database collations differ. Local MySQL used `utf8mb4_0900_ai_ci`, while TiDB used `utf8mb4_bin`. Case-sensitivity behavior, especially for email lookup, should be tested before considering all migration behavior equivalent.

**Important:** The existing database contains persistent application data. Do not reset, drop, truncate or recreate the database or Docker volume as part of normal application startup.

## 7. Authentication and Security

The application uses stateless JWT authentication.

### Registration

`POST /api/v1/auth/register`

Example request:

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "example-password"
}
```

Registration assigns the `USER` role on the backend.

### Login

`POST /api/v1/auth/login`

Example request:

```json
{
  "email": "john@example.com",
  "password": "example-password"
}
```

The login response includes a message, JWT token and role.

### Authorization rules

| Operation | Access |
|---|---|
| Register and login | Public |
| Product browsing | Public |
| Category browsing | Public |
| Product management | ADMIN |
| Category management | ADMIN |
| Cart operations | USER / ADMIN |
| Customer order operations | USER / ADMIN |
| Administrator order operations | ADMIN |
| Administrator user operations | ADMIN |
| Administrator dashboard | ADMIN |
| Swagger/OpenAPI | Public, as configured |

The backend also contains regression coverage for order authorization, disabled-account JWT behavior and registration role assignment.

### Security considerations

- Never commit `.env` files or credentials.
- Never hardcode production database passwords or JWT secrets.
- Keep secrets in the deployment platform's environment-variable settings.
- Do not expose passwords, JWT tokens or authorization headers in logs or screenshots.
- Frontend route protection is not a replacement for backend authorization.
- Review JWT expiry, malformed-token and tampered-token handling before production security sign-off.
- Rotate any production signing secret that may have been exposed.
- Use HTTPS for production frontend and backend communication.

## 8. REST API Reference

All API endpoints use the `/api/v1` prefix.

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |

### Products

| Method | Endpoint | Access |
|---|---|---|
| GET | `/products` | Public |
| GET | `/products/{id}` | Public |
| GET | `/products/category/{categoryId}` | Public |
| POST | `/products` | ADMIN |
| PUT | `/products/{id}` | ADMIN |
| DELETE | `/products/{id}` | ADMIN |

Product listing query parameters:

| Parameter | Purpose |
|---|---|
| `keyword` | Search keyword |
| `page` | Page number |
| `size` | Page size |
| `sortBy` | Sort field |
| `direction` | Sort direction |
| `categoryId` | Optional category filter |

Default listing values:

- `keyword`: empty
- `page`: 0
- `size`: 5
- `sortBy`: `productId`
- `direction`: `asc`

The product response uses a paginated response structure with content, total elements, total pages and page information.

### Categories

| Method | Endpoint | Access |
|---|---|---|
| GET | `/categories` | Public |
| GET | `/categories/{id}` | Public |
| POST | `/categories` | ADMIN |
| PUT | `/categories/{id}` | ADMIN |
| DELETE | `/categories/{id}` | ADMIN |

Example category request:

```json
{
  "name": "Books",
  "description": "Books and learning material"
}
```

### Cart

| Method | Endpoint | Access |
|---|---|---|
| GET | `/cart` | USER / ADMIN |
| POST | `/cart` | USER / ADMIN |
| PUT | `/cart/{cartId}` | USER / ADMIN |
| DELETE | `/cart/{cartId}` | USER / ADMIN |

Example add-to-cart request:

```json
{
  "productId": 1,
  "quantity": 1
}
```

The update request DTO also includes `productId`.

### Orders

| Method | Endpoint | Access |
|---|---|---|
| POST | `/orders` | USER / ADMIN |
| GET | `/orders` | USER / ADMIN |
| GET | `/orders/{orderId}` | USER / ADMIN |
| GET | `/orders/admin` | ADMIN |
| PUT | `/orders/{orderId}/status` | ADMIN |

Order placement uses the authenticated customer's cart and requires no request body.

Example administrator status update:

```json
{
  "status": "SHIPPED"
}
```

### Administrator

| Method | Endpoint | Access |
|---|---|---|
| GET | `/admin/dashboard` | ADMIN |
| GET | `/admin/users` | ADMIN |
| PUT | `/admin/users/{userId}/status?enabled=false` | ADMIN |

## 9. Product Images

Product responses contain an `imageUrl` field.

The frontend renders the stored image URL through product card and product detail components.

Vite serves files from `frontend/public/` from the web root.

Example:

`frontend/public/seed-products/electronics.svg`

is addressed as:

`/seed-products/electronics.svg`

The backend returns the stored image URL. Product image upload is not currently implemented.

## 10. Local Development Setup

### Prerequisites

- JDK 21.
- Node.js and npm compatible with Vite 8.
- Docker Desktop.
- Existing MySQL database reachable at `localhost:3307`, or an appropriately configured local database.
- Git.

### 10.1 Backend setup

Open PowerShell:

```powershell
cd Eazy_Store
```

Set local database credentials:

```powershell
$env:MYSQL_USER = Read-Host "MySQL user"
$securePassword = Read-Host "MySQL password" -AsSecureString
$env:MYSQL_PASSWORD = [System.Net.NetworkCredential]::new("", $securePassword).Password
```

Start the backend using the local profile:

```powershell
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
```

Backend address:

`http://localhost:8080`

The local profile connects to `localhost:3307/eazystore` and uses Hibernate schema validation.

### 10.2 Frontend setup

Open a second terminal:

```powershell
cd frontend
```

Configure the API URL:

```powershell
$env:VITE_API_BASE_URL = "http://localhost:8080/api/v1"
```

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

Frontend address:

`http://localhost:5173`

The Axios client also has a local API URL fallback.

### 10.3 Environment configuration

The application does not require credentials to be committed to the repository.

Backend environment variables:

| Variable | Purpose |
|---|---|
| `MYSQL_USER` | Database username |
| `MYSQL_PASSWORD` | Database password |
| `SPRING_DATASOURCE_URL` | JDBC connection URL |
| `JWT_SECRET` | JWT signing secret |
| `PORT` | Server port where provided |

Frontend environment variable:

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | Backend API base URL |

Never commit real environment-variable values.

## 11. Docker and Containerization

The project includes Docker configuration for the backend, frontend and MySQL database.

The Compose configuration declares:

- MySQL 8.4 database container.
- Spring Boot backend.
- React/Nginx frontend.

The backend Dockerfile uses a multi-stage build:

1. Maven with Eclipse Temurin 21 for compiling and packaging.
2. Eclipse Temurin 21 JRE for running the packaged application.

The runtime container uses a non-root user (`10001:10001`).

The Dockerfile exposes port `10000` and starts Spring Boot with the production profile.

The production server port is read from `PORT`, with a fallback of `8080`.

### Docker safety

Before running Docker Compose in an existing environment, confirm which database container and persistent volume will be used.

Do not run:

```powershell
docker compose down -v
```

against the existing persistent database environment.

Removing volumes can permanently delete local database data.

Additional Docker documentation:

- [DOCKER_RUNBOOK.md](./DOCKER_RUNBOOK.md)
- [DOCKER_IMPLEMENTATION.md](./DOCKER_IMPLEMENTATION.md)

## 12. Production Deployment

### 12.1 Frontend deployment — Vercel

The React frontend is deployed through the GitHub repository.

Production environment variable:

```text
VITE_API_BASE_URL
```

It points to the Render backend API base URL.

The frontend is deployed at:

https://java-react-eccomerce.vercel.app

After changing a Vercel environment variable, a new deployment is required for the change to take effect.

### 12.2 Backend deployment — Render

The Spring Boot backend is deployed using Docker.

Deployment configuration:

| Setting | Value |
|---|---|
| Repository | `Piyush-droid996/Java_react_eccomerce` |
| Branch | `main` |
| Root directory | `Eazy_Store/` |
| Runtime | Docker |
| Region | Singapore |
| Dockerfile | `Eazy_Store/Dockerfile` |
| Profile | `prod` |

Production environment variables:

```text
SPRING_DATASOURCE_URL
MYSQL_USER
MYSQL_PASSWORD
JWT_SECRET
```

The application starts using:

```text
--spring.profiles.active=prod
```

The backend is available at:

https://eazystore-backend-dh9k.onrender.com

### 12.3 Database deployment — TiDB Cloud

The production database is hosted on TiDB Cloud.

The application uses the MySQL-compatible JDBC driver and an SSL-enabled JDBC connection.

The JDBC URL is supplied through `SPRING_DATASOURCE_URL`. Actual database credentials and connection secrets must remain in the deployment platform's environment settings.

### 12.4 CORS configuration

The backend CORS configuration allows the deployed Vercel frontend origin and the supported local development origins.

The production CORS correction is included in commit:

`be84e2b — Allow Vercel production origin in CORS`

### 12.5 Deployment request flow

```text
Browser
  |
  v
Vercel frontend
  |
  | HTTPS
  v
Render backend
  |
  | JDBC over SSL
  v
TiDB Cloud
```

## 13. Database Migration and Verification

The local MySQL data was migrated to TiDB Cloud without intentionally recreating the source database.

The migration was verified using:

- Record-count comparisons.
- Foreign-key orphan checks.
- Backend startup logs.
- Successful public product API response.

The verified production record counts are documented in the Database Design section.

The import produced two `Unsupported charset cp850` messages near the end of the import session. The inserted data and subsequent count and relationship checks succeeded, but the import warnings should be investigated separately.

A tested database backup and restore procedure is still required.

## 14. Testing and Quality Checks

### 14.1 Backend tests

Backend tests are located under:

`Eazy_Store/src/test/java/`

Recorded test classes include:

- `OrderAuthorizationTest`
- `JwtAuthenticationFilterTest`
- `AuthServiceImplTest`
- `ProductControllerFilterTest`
- `ProductServiceImplTest`

Run the backend test suite:

```powershell
cd Eazy_Store
.\mvnw.cmd test
```

The latest recorded complete backend test run passed 22 tests.

### 14.2 Frontend checks

Run lint:

```powershell
cd frontend
npm run lint
```

Run production build:

```powershell
npm run build
```

The recorded Vite production build completed successfully and transformed 155 modules.

The frontend currently has no configured automated test runner or `test` script.

### 14.3 Production smoke tests

The following checks have been completed:

| Check | Result |
|---|---|
| Backend connects to TiDB | Verified |
| Backend application starts on Render | Verified |
| Public products endpoint | HTTP 200 |
| Product pagination response | Verified |
| Product records returned | 18 |
| Frontend deployed on Vercel | Verified |
| Product and category display | Verified |
| Production CORS correction | Deployed |

### 14.4 Remaining production verification

The following workflows require further end-to-end verification:

- Registration and login.
- JWT persistence and authenticated requests.
- Cart add, update and delete.
- Order placement and order retrieval.
- Customer order ownership.
- Administrator product and category management.
- Administrator order management.
- Disabled-account login and token behavior.
- Invalid, expired and tampered JWT handling.

A successful build or public product API response does not establish that all customer and administrator workflows work correctly.

## 15. Frontend Architecture Review and Technical Debt

The existing frontend uses feature-based components, route-level pages, a shared Axios client and React contexts.

The architecture review identified these improvement opportunities:

- Consolidate overlapping responsibilities between `api/` and `services/`.
- Remove or complete placeholder service and component implementations.
- Improve consistent loading, error and empty states.
- Review unused stylesheets and inconsistent styling conventions.
- Ensure customer and administrator pages consistently use their intended shared layouts.
- Add a frontend automated test suite.
- Improve component and API integration coverage.

These are follow-up improvements, not claims of completed refactoring.

## 16. Known Limitations and Operational Considerations

### Application limitations

- No payment gateway.
- No shipping integration.
- No product image upload.
- No wishlist.
- No AI shopping assistant in the stable release.
- No frontend automated test suite.
- About and Contact pages remain minimal placeholders.

### Infrastructure considerations

- Render free services may sleep after periods of inactivity, resulting in cold starts.
- Free-tier compute resources can constrain Spring Boot memory and CPU usage.
- TiDB Starter has free-tier quota limitations. Usage restrictions may affect availability when quotas are exhausted.
- Database backup and restore procedures require further validation.
- Database collation differences require testing for case-sensitive behavior.
- Production security verification remains incomplete.

Hosting provider limits and free-tier terms can change. Refer to the respective provider documentation for current plan details.

## 17. Future Improvements

Recommended next steps:

1. Complete registration and login verification in production.
2. Complete customer cart and order workflow verification.
3. Complete administrator authorization verification.
4. Expand JWT security regression tests.
5. Test database email lookup and collation behavior.
6. Establish automated database backups and test restoration.
7. Monitor Render memory use, cold starts and application logs.
8. Add frontend automated tests.
9. Improve API and service-layer organization.
10. Review database schema migration strategy before further production schema changes.
11. Add current application screenshots.
12. Consider payment and shipping integration when the core application is stable.

AI integration is intentionally deferred from the current stable release.

## 18. GitHub Release History

Key commits associated with the stable release and deployment:

| Commit | Description |
|---|---|
| `0750509` | Prepare stable non-AI EazyStore release |
| `bde9d4b` | Prepare backend for Render deployment |
| `be84e2b` | Allow Vercel production origin in CORS |

The `main` branch is the stable non-AI application branch.

## 19. Further Reading

- [Docker Runbook](./DOCKER_RUNBOOK.md)
- [Docker Implementation](./DOCKER_IMPLEMENTATION.md)
## System Architecture

![EazyStore Production Architecture]
<img width="1802" height="873" alt="image" src="https://github.com/user-attachments/assets/ca2c0a2b-7deb-46f3-8dd5-595c197cc48d" />

## Backend Request Lifecycle

![Backend Request Lifecycle]
<img width="1581" height="850" alt="image" src="https://github.com/user-attachments/assets/68303024-fd96-4e73-85df-90e24b051474" />


## Customer and Administrator Workflows

![Customer and Administrator Workflows]
<img width="1523" height="907" alt="image" src="https://github.com/user-attachments/assets/2f870f5a-1e23-44e2-a7f5-5a7baade8411" />


---

**Project status:** EazyStore has been deployed using a React frontend, Spring Boot backend and TiDB Cloud database. The existing local application data was migrated and verified through record-count and relationship checks. Public product browsing is verified in production. Full customer and administrator workflow verification and further production security and operational checks remain.
