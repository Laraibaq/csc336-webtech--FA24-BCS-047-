# Assignment 4 - A Real Backend: API, Database, and Login

Name: Laraib Qadeer
Roll No: FA24-BCS-047

Same reference site as Assignment 2.

## What is done
- Express server with MongoDB (Mongoose)
- GET /api/products and GET /api/products/:id
- Custom middleware: logger
- The frontend loads products with fetch from the API; the cart is kept in localStorage

## Not done
Register, login and orders are not implemented (Lecture 25 is not covered yet).

## How to run
Needs Node.js, and MongoDB running on localhost:27017.
1. cd "Assignment 4/server"
2. npm install
3. node seed.js   (adds 8 products, run once)
4. npm start      (API on http://localhost:5001)
5. Open "Assignment 4/index.html" with VS Code Live Server.