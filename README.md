# Tech Mart

An electronics storefront with a React shopping experience and a Laravel product catalog. Shoppers can narrow the catalog by category and budget, while staff can add products, upload photos and track stock from the admin panel.

**React 19 · TypeScript · Tailwind CSS · Laravel 12 · SQLite**

## Explore the store

| Page | What to try |
| --- | --- |
| `/products` | Search for a keyboard, choose a category and adjust the maximum price. |
| `/cart` | Change quantities and reload the page. The browser keeps the cart in local storage. |
| `/admin` | Review inventory or add a product with a name, slug, price, stock count, category and image. |

## How the catalog works

The [catalog page](frontend/src/pages/Products.tsx) and [admin panel](frontend/src/pages/Admin/Product.tsx) both read from `GET /api/products`. The [Laravel controller](backend/app/Http/Controllers/Product/ProductController.php) validates submissions and stores uploaded images on the public disk. The [product resource](backend/app/Http/Resources/ProductResource.php) formats the response for the frontend.

The [product detail page](frontend/src/pages/ProductDetail.tsx) still uses [sample data](frontend/src/data/products.ts), so a newly added item may appear in the catalog before it has a matching detail view. Checkout is a UI preview. The current API covers products, with no payment or order processing.

## Run locally

Use PHP 8.2–8.4 with SQLite support, Composer, Node.js 22.12 or later and npm. Start each terminal at the repository root. The setup commands assume a fresh clone and a local development database.

### 1. Start the Laravel API

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php -r "if (!file_exists('database/database.sqlite')) touch('database/database.sqlite');"
php artisan migrate
php artisan db:seed --class=ProductSeeder
php artisan storage:link
php artisan serve --host=127.0.0.1 --port=8000
```

The [product seeder](backend/database/seeders/ProductSeeder.php) supplies 35 sample products. Open [the products endpoint](http://127.0.0.1:8000/api/products) to check the catalog before starting the UI.

### 2. Start the storefront

```bash
cd frontend
npm ci
npm run dev
```

Open [the catalog](http://localhost:3000/products) or [the admin panel](http://localhost:3000/admin). Keep the API on `127.0.0.1:8000` because the product pages call that address directly.

### 3. Check a change

Add a test item in the admin panel and search for its name in the catalog. Use `npm run lint` for type checking and `npm run build` for the production bundle from `frontend/`.

> Keep the demo on a local development network. Protect product write operations with server-side authorization before public deployment.
