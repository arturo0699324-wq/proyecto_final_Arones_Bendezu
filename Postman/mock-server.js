const http = require("http");
const PORT = process.env.PORT || 4500;
const JSON_HEADER = { "Content-Type": "application/json" };
let cartItems = [];
const server = http.createServer(async (req, res) => {
 const { method, url } = req;
 // @endpoint POST /users/login
 if (method === "POST" && url === "/users/login") {
 res.writeHead(200, JSON_HEADER);
 return res.end(
 JSON.stringify({
 access_token: "abc123456789",
 token_type: "Bearer"
 })
 );
 }
 // @endpoint POST /users/login-error
 if (method === "POST" && url === "/users/login-error") {
 res.writeHead(200, JSON_HEADER);
 return res.end(
 JSON.stringify({
 message: "Token not found"
 })
 );
 }
 // @endpoint GET /users/me
 if (method === "GET" && url === "/users/me") {
 res.writeHead(200, JSON_HEADER);
 return res.end(
 JSON.stringify({
 id: "mock-user-01",
 first_name: "John",
 last_name: "Doe",
 email: "customer@practicesoftwaretesting.com",
 address: {
 street: "Av Peru",
 house_number: "123",
 city: "Pisco",
 state: "Ica",
 country: "Peru",
 postal_code: "11601"
 },
 phone: "987654321",
 dob: "1990-01-01",
 provider: "local",
 totp_enabled: false,
 enabled: true,
 failed_login_attempts: 0,
 created_at: "2026-01-01 00:00:00"
 })
 );
 }
 // @endpoint GET /users/me-unauthorized
 if (method === "GET" && url === "/users/me-unauthorized") {
 res.writeHead(401, JSON_HEADER);
 return res.end(
 JSON.stringify({
 message: "Unauthorized"
 })
 );
 }
 // @endpoint GET /products
 if (method === "GET" && url === "/products") {
 res.writeHead(200, JSON_HEADER);
 return res.end(
 JSON.stringify([
 {
 id: "prod-01",
 name: "Combination Pliers",
 price: 14.15,
 in_stock: true
 },
 {
 id: "prod-02",
 name: "Bolt Cutters",
 price: 48.41,
 in_stock: true
 }
 ])
 );
 }
 // @endpoint GET /products/:id
 if (method === "GET" && url.startsWith("/products/")) {
 const id = url.replace("/products/", "");
 if (id === "prod-01") {
 res.writeHead(200, JSON_HEADER);
 return res.end(
 JSON.stringify({
 id: "prod-01",
 name: "Combination Pliers",
 price: 14.15,
 in_stock: true
 })
 );
 }
 res.writeHead(404, JSON_HEADER);
 return res.end(JSON.stringify({ message: "Product not found" }));
 }
 // @endpoint POST /cart/items
 if (method === "POST" && url === "/cart/items") {
 const b = await new Promise((resolve) => {
 let raw = "";
 req.on("data", (c) => (raw += c));
 req.on("end", () => {
 try {
 resolve(raw ? JSON.parse(raw) : {});
 } catch {
 resolve({});
 }
 });
 });
 cartItems.push({
 id: `item-${Date.now()}`,
 name: b.name || "Combination Pliers",
 price: b.price ?? 14.15,
 qty: b.qty ?? 1
 });
 res.writeHead(201, JSON_HEADER);
 return res.end(JSON.stringify({ id: "mock-cart-01", items: cartItems }));
 }
 // @endpoint GET /cart y GET /carts
 if (method === "GET" && (url === "/cart" || url === "/carts")) {
 res.writeHead(200, JSON_HEADER);
 return res.end(JSON.stringify({ id: "mock-cart-01", items: cartItems }));
 }
 // @endpoint GET /cart/:id
 if (method === "GET" && url.startsWith("/cart/")) {
 const id = url.replace("/cart/", "");
 if (id === "mock-cart-01") {
 res.writeHead(200, JSON_HEADER);
 return res.end(JSON.stringify({ id: "mock-cart-01", items: cartItems }));
 }
 res.writeHead(404, JSON_HEADER);
 return res.end(JSON.stringify({ message: "Cart not found" }));
 }
 // @endpoint POST /payment/check (Caso 05 - Payment)
 if (method === "POST" && url === "/payment/check") {
 const body = await new Promise((resolve) => {
 let raw = "";
 req.on("data", (c) => (raw += c));
 req.on("end", () => {
 try {
 resolve(raw ? JSON.parse(raw) : {});
 } catch {
 resolve({});
 }
 });
 });
 if (!body.payment_method) {
 res.writeHead(400, JSON_HEADER);
 return res.end(
 JSON.stringify({ message: "Payment method is required" })
 );
 }
 res.writeHead(200, JSON_HEADER);
 return res.end(
 JSON.stringify({
 message: "Success status"
 })
 );
 }
 res.writeHead(404, JSON_HEADER);
 res.end(
 JSON.stringify({
 error: "Endpoint not defined",
 message: `Please add ${url} endpoint to this mock.`
 })
 );
});
server.listen(PORT, () =>
 console.log(`Mock server running on port ${PORT}`)
);
