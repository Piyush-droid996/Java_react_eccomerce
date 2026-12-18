# EazyStore

EazyStore is an existing full-stack e-commerce application with a Spring Boot REST API and a React storefront. It supports a product catalogue, category browsing, search, cart and order flows, and administrator-managed catalogue and order functions.


## Features

- Public product and category browsing, product details, keyword search, category filtering and pagination.
- Registration and JWT login. Public registration always provisions a `USER`; role assignment is not part of the registration request.
- Authenticated cart and customer order workflows.
- Administrator product/category management, dashboard data, user status management and order operations.
- Product imagery served from the frontend `public` directory for the existing local catalogue paths.
- Docker Compose configuration for MySQL, Spring Boot and React/Nginx.

There is no payment gateway, product-image upload endpoint, or conversational shopping-assistant UI in the current implementation.

## Technology

| Area | Current project configuration |
|---|---|
| Java | 21 |
| Spring Boot | 3.5.16 |
| Persistence | Spring Data JPA / Hibernate |
| Database | MySQL Connector/J; Compose specifies MySQL 8.4 |
| Authentication | Spring Security, stateless JWT, JJWT 0.12.7 |
| API documentation | Springdoc OpenAPI 2.8.9 |
| Frontend | React 19, Vite 8, React Router 7 |
| Frontend libraries | Axios, Bootstrap 5, React Icons, Font Awesome |
| Packaging | Maven Wrapper, Docker Compose, Nginx frontend image |

Dependency versions are taken from the checked-in Maven and npm manifests; the Java runtime and database server versions can differ from these build declarations.

## Architecture

```text
React app (Vite in development / Nginx in Compose)
  ├─ React Router pages and shared layout
  ├─ feature components, contexts and hooks
  └─ feature API modules → shared Axios client
                    │ HTTP + Bearer JWT
                    ▼
Spring Boot REST controllers
  ├─ validation, DTO mapping and exception handling
  ├─ Spring Security + JWT filter
  ├─ service interfaces and implementations
  ├─ repositories / Spring Data JPA
  └─ MySQL

```

### Backend packages

`Eazy_Store/src/main/java/com/eazybytes/eazystore/` contains:

- `config/` — security and CORS configuration.
- `controller/` — REST endpoints.
- `dto/` — request/response transport objects.
- `entity/` — JPA entities.
- `exception/` — application exceptions and global exception handling.
- `repository/` — Spring Data repositories.
- `security/` — JWT handling, user details and authentication filter.
- `service/` — service contracts and service implementations (`service/impl/`).

### Frontend structure

`frontend/src/` is organized around:

- `api/` — Axios feature endpoints and shared `apiClient.js`.
- `components/` — common navigation, home/catalogue, product, cart, order and auth UI.
- `context/` — authentication and cart contexts.
- `hooks/` — authentication/cart access and product-loading logic.
- `layouts/` — shared application shell.
- `pages/` — customer and administrator screens.
- `routes/` — route definitions and UI-level protected-route handling.
- `services/` — existing adapters used by some features.
- `utils/` — storage, constants and formatting helpers.

The current frontend has both `api/` and `services/` abstractions, and usage is not fully consistent: some screens call API functions directly while others use service wrappers. `services/productService.js` is currently placeholder code. This is a cleanup opportunity, not a reason to duplicate or replace working API logic.

## Data model

The JPA entities map to the existing MySQL tables:

- `Category` has many `Product` records; each product stores a required category relationship.
- `User` owns related `Cart` rows and `Order` records.
- `Cart` references a user and product and stores the quantity.
- `Order` references a user; each `OrderItem` references its order and product and stores quantity and price.
- `Product` contains name, description, price, image URL, popularity and category fields.

The application targets an existing database. It does not require seed data for normal browsing. **Do not reset, drop, truncate, or recreate the database or its persistent volume to run the application.**

## Authentication and authorization

1. `POST /api/v1/auth/register` accepts first name, last name, email and password. It does not accept a trusted role; the service sets the account role to `USER`.
2. `POST /api/v1/auth/login` authenticates the submitted email/password and returns a JWT and the account role.
3. The frontend stores the JWT in browser local storage and the shared Axios client sends it as `Authorization: Bearer …` for API requests.
4. The backend JWT filter loads the account on requests and rejects disabled accounts.
5. Frontend protected routes improve navigation UX only. Backend Spring Security authorization is authoritative.

The shared Axios error interceptor removes the authorization header and request body from rejected request config before the error is propagated. UI forms display generic errors instead of printing raw authentication request details.

The current security rules include:

- Registration/login, product reads, category reads and Swagger documents are public.
- Product/category create, update and delete operations require `ADMIN`.
- Cart endpoints require `USER` or `ADMIN`.
- Customer order routes require authentication; `GET /api/v1/orders/admin` and `PUT /api/v1/orders/{orderId}/status` require `ADMIN`.
- `/api/v1/admin/**` routes require `ADMIN`.

The security regression tests cover order authorization, disabled-account JWT behavior and role assignment during registration.

## REST API

All API paths are prefixed with `/api/v1`. JSON is used for request and response bodies unless noted.

### Authentication

| Method | Path | Access | Request |
|---|---|---|---|
| POST | `/auth/register` | Public | `{"firstName":"Asha","lastName":"Rao","email":"asha@example.test","password":"example-password"}` |
| POST | `/auth/login` | Public | `{"email":"asha@example.test","password":"example-password"}` |

A successful login response contains `message`, `token` and `role`. Never paste a real token or password into documentation, issue reports or logs.

### Products

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/products` | Public | Paginated catalogue; accepts `keyword`, `page`, `size`, `sortBy`, `direction`, optional `categoryId`. |
| GET | `/products/{id}` | Public | Product details. |
| GET | `/products/category/{categoryId}` | Public | Products for one category (list response). |
| POST | `/products` | ADMIN | Create using `ProductRequest`. |
| PUT | `/products/{id}` | ADMIN | Update using `ProductRequest`. |
| DELETE | `/products/{id}` | ADMIN | Delete a product. |

Catalogue query defaults are `keyword=""`, `page=0`, `size=5`, `sortBy=productId`, and `direction=asc`. `GET /products` returns a Spring `Page<ProductResponse>` with fields such as `content`, `totalElements`, `totalPages` and `number`. Each product response includes identifiers, name, description, price, image URL, category ID/name and timestamps.

Example:

```http
GET /api/v1/products?keyword=Java&categoryId=4&page=0&size=8&sortBy=productId&direction=asc
```

Create/update request shape:

```json
{
  "name": "Example product",
  "description": "Product description",
  "price": 899.00,
  "imageUrl": "/seed-products/electronics.svg",
  "popularity": 0,
  "categoryId": 1
}
```

The frontend search form places `keyword` in the URL; category selection uses `categoryId`. Search and category filters are sent together and changing a filter resets the listing page.

### Categories

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/categories` | Public | List categories. |
| GET | `/categories/{id}` | Public | Category details. |
| POST | `/categories` | ADMIN | Create from `{"name":"Books","description":"..."}`. |
| PUT | `/categories/{id}` | ADMIN | Update category. |
| DELETE | `/categories/{id}` | ADMIN | Delete category. |

### Cart

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/cart` | USER/ADMIN | List the authenticated account's cart entries. |
| POST | `/cart` | USER/ADMIN | Add product: `{"productId":1,"quantity":1}`. |
| PUT | `/cart/{cartId}` | USER/ADMIN | Update entry quantity (request DTO also includes `productId`). |
| DELETE | `/cart/{cartId}` | USER/ADMIN | Remove cart entry. |

### Orders and administration

| Method | Path | Access | Purpose |
|---|---|---|---|
| POST | `/orders` | USER/ADMIN | Place an order from the authenticated cart; no request body. |
| GET | `/orders` | USER/ADMIN | Read the authenticated customer's orders. |
| GET | `/orders/{orderId}` | USER/ADMIN | Read order details; ownership is enforced by the service. |
| GET | `/orders/admin` | ADMIN | List all orders. |
| PUT | `/orders/{orderId}/status` | ADMIN | Update status with `{"status":"SHIPPED"}`. |
| GET | `/admin/dashboard` | ADMIN | Dashboard summary. |
| GET | `/admin/users` | ADMIN | List users. |
| PUT | `/admin/users/{userId}/status?enabled=false` | ADMIN | Change account enabled status. |

## Product images

`ProductResponse.imageUrl` is rendered by the product card and product detail image components. Vite serves files under `frontend/public/` from the web root, so the bundled sample asset `frontend/public/seed-products/electronics.svg` is addressed as `/seed-products/electronics.svg`. Existing product records may also contain other relative or absolute URLs; the backend returns the stored URL and the frontend uses it directly. Product image upload is not implemented.

## Local development

### Prerequisites

- JDK 21.
- Node.js/npm compatible with the installed Vite version.
- The existing MySQL database reachable from the host at `localhost:3307` (the local Spring profile uses database `eazystore`).
- Existing database credentials provided through environment variables.

The repository does not include credentials. `Eazy_Store/src/main/resources/application-local.properties` reads `MYSQL_USER` and `MYSQL_PASSWORD` (or `MYSQL_ROOT_PASSWORD`) from the environment and uses Hibernate `validate`. Do not commit `.env` files.

PowerShell example that prompts without echoing the password:

```powershell
cd Eazy_Store
$env:MYSQL_USER = Read-Host "MySQL user"
$securePassword = Read-Host "MySQL password" -AsSecureString
$env:MYSQL_PASSWORD = [System.Net.NetworkCredential]::new("", $securePassword).Password
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
```

For a Unix-like shell, export `MYSQL_USER` and `MYSQL_PASSWORD` in the shell that launches Maven, then run:

```sh
./mvnw spring-boot:run -Dspring-boot.run.profiles=local
```

The backend listens on port `8080`. Use the `local` profile for host development: it connects to `localhost:3307/eazystore` and validates the existing schema. The default profile uses the Compose hostname `mysql` and `ddl-auto=update`; it is not the host-development profile.

### Frontend development

In a second terminal:

```powershell
cd frontend
$env:VITE_API_BASE_URL = "http://localhost:8080/api/v1"
npm install
npm run dev
```

Open `http://localhost:5173`. The backend CORS configuration allows both `localhost:5173` and the older `localhost:3000` origin. `VITE_API_BASE_URL` is optional because the Axios client defaults to `http://localhost:8080/api/v1`.

### Docker

`Eazy_Store/docker-compose.yml` declares `mysql-db` (MySQL 8.4), `eazystore-backend` and `eazystore-frontend`.

Compose obtains database and port settings from environment variables; keep the local `.env` private and provide the values required by the Compose file. Before starting Compose in an existing environment, verify that it will attach to the intended existing MySQL volume/container. Do not remove or recreate the volume. In particular, never run `docker compose down -v` for the existing database.

The Docker image starts Spring with the `docker` profile. That profile now reads datasource configuration from `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, and `SPRING_DATASOURCE_PASSWORD`, with database environment-variable fallbacks. Compose supplies the datasource environment variables to the backend. The local `application-local.properties` configuration remains separate.

More environment-specific operational notes are in [DOCKER_RUNBOOK.md](./DOCKER_RUNBOOK.md) and [DOCKER_IMPLEMENTATION.md](./DOCKER_IMPLEMENTATION.md).

## Testing and quality checks

Backend tests are under `Eazy_Store/src/test/java/` and include:

- `OrderAuthorizationTest`
- `JwtAuthenticationFilterTest`
- `AuthServiceImplTest`
- `ProductControllerFilterTest`
- `ProductServiceImplTest`

Run backend tests:

```powershell
cd Eazy_Store
.\mvnw.cmd test
```

Run frontend checks:

```powershell
cd frontend
npm run lint
npm run build
```

The frontend manifest currently has no `test` script or frontend test runner. Backend unit/MVC tests do not replace browser-to-database integration checks. Record live API verification separately from test results; a successful build alone does not establish that MySQL or the HTTP server is available.

## Screenshots

Screenshots are not maintained as local project assets. Add current screenshots here after capturing them from a running instance:

- `<!-- TODO: add current storefront screenshot -->`
- `<!-- TODO: add product detail and cart screenshots -->`
- `<!-- TODO: add administrator dashboard screenshot -->`

## Frontend architecture audit

### Existing approach

- Feature-based React component folders and route-level page components.
- A shared Axios client with feature API modules.
- Auth and cart contexts; `useProducts` handles listing requests and cancellation.
- Bootstrap layout primitives with component-specific CSS files.
- UI protected routes for redirect/navigation; backend security independently protects API operations.

### Findings and follow-up opportunities

- `api/` and `services/` overlap, and pages use them inconsistently. Consolidate only in a dedicated refactor after call-site/test coverage is established.
- `services/productService.js`, `Features.jsx`, and `Newsletter.jsx` contain placeholder/scaffold code. They are not represented as working features.
- Styling mixes Bootstrap, global styles and component styles; several older stylesheets were unused or targeted selectors not present in the rendered JSX.
- Previously, product-listing failures looked like an empty result and some pages did not provide clear loading/error states.
- The cart context previously attempted an API fetch before authentication, producing an avoidable unauthenticated request.
- Customer and administrator screens previously did not consistently share the same header/footer shell.
- Frontend route protection is a usability feature, not the authorization boundary; server-side role checks remain required.

### Recommended direction

Continue the existing route → page → feature component → hook/API layering. Prefer one API boundary per feature, reusable form/button/card primitives where repeated patterns emerge, and page-level loading/error/empty states. Keep customer and admin presentation separated without creating duplicate domain services. Introduce a query/state-management library only if future data flows justify it.

## Known limitations and planned work

- No payment provider, shipping integration, wishlist, product image upload, or frontend automated test suite is present.
- About and Contact pages are currently minimal placeholders.
- The existing frontend lint configuration reports issues in some legacy files; validate changed files and the build separately, and avoid unrelated cleanup during feature work.
- Docker profile schema behavior remains `update`; local development uses `validate`. Review any schema-strategy change separately before applying it to the persistent database.

## Further reading

- [DOCKER_RUNBOOK.md](./DOCKER_RUNBOOK.md)
- [DOCKER_IMPLEMENTATION.md](./DOCKER_IMPLEMENTATION.md)
