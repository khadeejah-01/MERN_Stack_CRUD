# MERN CRUD App

A full-stack app to **create, read, update and delete users**. The React frontend talks to an Express + MongoDB backend through a REST API using axios.

- **Live app:** https://merncrud-mu.vercel.app/
- **API (Render):** https://mern-stack-crud-2q9r.onrender.com
- **Docs:** see [DOCUMENTATION.md](./DOCUMENTATION.md) for the steps, the errors I fixed and what I learned

## Tech Stack

| Part       | Tools                                            |
| ---------- | ------------------------------------------------ |
| Frontend   | React (Vite), react-router-dom, axios, Bootstrap |
| Backend    | Node.js, Express, Mongoose, cors                 |
| Database   | MongoDB (Atlas)                                  |
| Deployment | Vercel (client), Render (server)                 |

## Features

- View all users in a table
- Add, edit and delete a user
- The table refreshes after every operation
- `.catch` error handling on every request, on both the client and the server

## API

| Method | Route             | What it does  |
| ------ | ----------------- | ------------- |
| GET    | `/`               | Get all users |
| GET    | `/getUser/:id`    | Get one user  |
| POST   | `/createUser`     | Create a user |
| PUT    | `/updateUser/:id` | Update a user |
| DELETE | `/deleteUser/:id` | Delete a user |

## Run Locally

```bash
# server
cd server
npm install
# create .env with MONGO_URL=<your mongodb connection string>
npm run dev            # http://localhost:8001

# client (new terminal)
cd client
npm install
# create .env with VITE_API_URL=http://localhost:8001
npm run dev            # http://localhost:5173
```

## Folder Structure

```
client/   React app (src/Users.jsx, CreateUser.jsx, UpdateUser.jsx, App.jsx)
server/   Express app (index.js, models/Users.js)
```
