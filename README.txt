PROJECT TITLE: CONTACT-MANAGER


1. PROJECT OVERVIEW
--------------------------------------------------------------------
This is a RESTful Contact-Managing API built with:
- Node.js / Express.js
- MongoDB (local database)
- Postman for API testing
The API supports:
- CRUD operations (Create, Read, Update, Delete) for Contacts
- User authentication (register & login)
- Protected routes requiring authentication
- It Have custom middleware to handle error


2. VIDEO DEMONSTRATION
--------------------------------------------------------------------
Watch the full testing walkthrough (local run + Postman + MongoDB):

🔗 Video Link: https://app.screencastify.com/watch/jkHkAYVMNbVtsC5KjL8E?checkOrg=6b1417f2-e83b-4f6e-94bf-409f88d8247f

The video shows:
- Starting the Express server locally
- MongoDB running on localhost
- Postman requests (GET, POST, PUT, DELETE)
- Data changes verified in MongoDB Compass & Postman


3. TECHNOLOGIES USED
--------------------------------------------------------------------
- Express.js 5.2
- MongoDB 7.0
- Mongoose 9.6
- Node.js 23.11
- bcryptjs 3.0
- dotenv 17.4
- jsonwebtoken 9.0
- Postman (for testing)

4. LOCAL SETUP INSTRUCTIONS
--------------------------------------------------------------------
Prerequisites:
- Node.js installed
- MongoDB installed and running locally

Steps to run the project:
   1. Clone the repository (or extract the project folder)
   2. Open terminal inside the project root
   3. Install dependencies:
      npm install
   4. Create a `.env` file in the root directory and add:
   - PORT = Your Port You Want The Project to Use
   - MONGO_URL = Your MongoDB You Want to Use Weather Local or on Atlas
   - JWT_SECRET = The Secret Key You Want to Use


   5. Run the server:
      node index.js
      or
      npx nodemon index.js

   6. Server will run at: http://localhost:5000
   **Note:** If the PORT value in .env file is already in use the server will default to port 3000


5. API ENDPOINTS (TEST WITH POSTMAN)
--------------------------------------------------------------------
Base URL: http://localhost:5000/api

| Method | Endpoint                      | Description                                    |
|--------|-------------------------------|------------------------------------------------|
| Post   | /user/register                | Register New User                              |
| Post   | /user/login                   | Login User                                     |
| Get    | /contacts                     | Get All Contacts Info related to the user login|
| Get    | /contacts/:id                 | Get Contacts Info By Id                        |
| Post   | /contacts                     | Add New Contact                                |
| Put    | /contacts/:id                 | Update Contacts Info                           |
| Delete | /contacts/:id                 | Delete Contacts                                |

 **Note:**
 Public endpoints (no token needed): /auth/register, /auth/login, and most GET
 endpoints (except /user/getUser).
 All POST, PUT, DELETE endpoints require authentication.
 To authenticate: After login, copy the JWT token and add to headers as: token: your-jwt-token.


6. POSTMAN TESTING (as shown in video)
--------------------------------------------------------------------