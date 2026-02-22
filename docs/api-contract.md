🔐 AUTH
POST /api/auth/register

Request:

{
  "email": "string",
  "password": "string",
  "name": "string"
}

Response:

{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "string",
    "token": "jwt"
  }
}
POST /api/auth/login

Request:

{
  "email": "string",
  "password": "string"
}

Response:

{
  "success": true,
  "data": {
    "token": "jwt",
    "user": {
      "id": "uuid",
      "email": "string",
      "role": "user|admin"
    }
  }
}
🛍 PRODUCTS
GET /api/products

Response:

{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "string",
      "slug": "string",
      "price": 0,
      "category": "string",
      "image": "string"
    }
  ]
}
GET /api/products/:slug

Response:

{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "string",
    "description": "string",
    "price": 0,
    "seoTitle": "string",
    "seoDescription": "string"
  }
}
POST /api/products (Admin)

Request:

{
  "name": "string",
  "slug": "string",
  "price": 0,
  "categoryId": "uuid",
  "description": "string"
}
📦 ORDERS
POST /api/orders

Request:

{
  "items": [
    {
      "productId": "uuid",
      "quantity": 1
    }
  ]
}

Response:

{
  "success": true,
  "data": {
    "orderId": "uuid",
    "total": 0
  }
}
GET /api/orders/me

Returns user purchase history.

🔑 LICENSES
GET /api/licenses/:orderId

Response:

{
  "success": true,
  "data": [
    {
      "productName": "string",
      "licenseKey": "XXXXX-XXXXX"
    }
  ]
}