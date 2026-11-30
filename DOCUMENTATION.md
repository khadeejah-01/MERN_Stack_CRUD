# MERN CRUD App: My Documentation

**Objective:** Connect a React frontend to an Express + MongoDB backend and implement full Create, Read, Update, Delete (CRUD) end to end.

- **Deployed frontend:** https://merncrud-mu.vercel.app/
- **Deployed backend:** https://mern-stack-crud-2q9r.onrender.com
- **GitHub repo:** https://github.com/khadeejah-01/MERN_Stack_CRUD

---

## 1. Task Checklist

| Requirement                                         | How I covered it                                                                                                                                                                                           |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frontend calls the backend API using fetch or axios | I used **axios** for every request (GET, POST, PUT, DELETE) in `Users.jsx`, `CreateUser.jsx` and `UpdateUser.jsx`                                                                                          |
| UI updates on CRUD operations                       | After create and update I go back to the home page, which fetches the latest data from the database. After delete the page reloads and fetches it again, so the table always shows what is in the database |
| Basic error handling on client and server           | Every axios call on the client has a `.catch`, and every route on the server has a `.catch`, so a failed request doesn't crash the app. See section 7                                                      |
| Deployed app URL + GitHub repo                      | Client on Vercel (checked that it works), server on Render, database on MongoDB Atlas. See section 8                                                                                                       |

---

## 2. Project Setup (Client)

1. Created the project with `npm init vite` and ran it at `http://localhost:5173/`.
2. Chose **ESLint** as the linter. I did not add Vite DevTools because I don't need it for a CRUD app.
3. Installed Prettier so that ESLint and formatting don't clash:
   `npm install -D prettier eslint-config-prettier`
4. Installed the libraries I need:
   - **axios**: to send HTTP requests and get responses
   - **react-router-dom**: for routing between pages
   - **bootstrap**: for quick styling
5. Cleaned up the template: emptied `App.css`, deleted `index.css` (and removed its import from `main.jsx`), removed the logo imports and the default code inside `App.jsx`'s `return`.

---

## 3. Building the Frontend

I started from `App.jsx` and worked outwards.

**Step 1: Routes.** I made three routes in `App.jsx` and created a file for each page:

| Path          | Component    | Purpose             |
| ------------- | ------------ | ------------------- |
| `/`           | `Users`      | table of all users  |
| `/create`     | `CreateUser` | form to add a user  |
| `/update/:id` | `UpdateUser` | form to edit a user |

**Step 2: Users table.** I built a Bootstrap table in `Users.jsx`. The rows come from a state variable (`users`), so the table fills dynamically. At first I used dummy rows, and later replaced them with data from the backend.

**Step 3: Navigation.** With `react-router-dom` I used `<Link>` instead of `<a>`, so clicking doesn't reload the page:

```jsx
<Link to="/create" className="btn btn-success">Add +</Link>
<Link to={`/update/${user._id}`} className="btn btn-success">Update</Link>
```

The Update link carries the user's `_id` in the URL. That's how the update page knows which user to edit.

**Step 4: Forms.** `CreateUser` and `UpdateUser` use state variables (`name`, `email`, `age`) that store what the user types. Each input has `value` and `onChange`, which makes it a _controlled input_.

---

## 4. Building the Backend (Server)

1. Made a `server` folder and ran `npm init -y`.
2. Installed the libraries:
   - **express**: framework for building REST APIs in Node
   - **mongoose**: connects to MongoDB and defines schemas
   - **cors**: lets the frontend (another origin) call the backend
   - **nodemon** (dev only): restarts the server automatically when I save
3. In `index.js` I added `app.use(express.json())` so the JSON coming from the frontend is parsed into `req.body`.
4. **Database:** MongoDB has no command to create a database. It is created when the first collection or document is saved. Mongoose names the collection from the model name in lowercase plural, so the `users` model gives a `users` collection.
5. **Schema and model** (`models/Users.js`):

```js
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});
const UserModel = mongoose.model("users", UserSchema);
module.exports = UserModel;
```

---

## 5. CRUD, One Operation at a Time

### Create (POST)

When the form is submitted, React sends the data to `/createUser`, and the server saves it with Mongoose:

```js
app.post("/createUser", (req, res) => {
  UserModel.create(req.body)
    .then((user) => res.json(user))
    .catch((err) => res.json(err));
});
```

```jsx
axios.post(API + "/createUser", { name, email, age }).then(() => navigate("/"));
```

### Read (GET)

`Users.jsx` fetches all users when the page loads, using `useEffect`. The server uses `find({})`, which returns an array of every user:

```js
app.get("/", (req, res) => {
  UserModel.find({})
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});
```

There is also `GET /getUser/:id`, which uses `findById` to get one user. The update form uses it to fill in the current values.

### Update (PUT)

The update page reads the `id` from the URL with `useParams()`, fetches that user, and fills the form. On submit it sends the new values:

```jsx
axios.put(API + "/updateUser/" + id, { name, email, age });
```

```js
app.put("/updateUser/:id", (req, res) => {
  UserModel.findByIdAndUpdate(req.params.id, {
    name: req.body.name,
    email: req.body.email,
    age: req.body.age,
  })
    .then((user) => res.json(user))
    .catch((err) => res.json(err));
});
```

### Delete (DELETE)

The Delete button calls `handleDelete(id)`, which sends the request. The server removes the document, and the page reloads so the table shows the updated data:

```jsx
const handleDelete = (id) => {
  axios
    .delete(API + "/deleteUser/" + id)
    .then(() => window.location.reload())
    .catch((err) => console.log(err));
};
```

```js
app.delete("/deleteUser/:id", (req, res) => {
  UserModel.findByIdAndDelete(req.params.id)
    .then((deletedUser) => res.json(deletedUser))
    .catch((err) => res.json(err));
});
```

---

## 6. Errors I Faced and How I Fixed Them

| #   | Error / problem                                        | Cause                                                                                                                      | Fix                                                                         |
| --- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 1   | Blank white page                                       | Pages were used in `App.jsx` but never imported                                                                            | Imported `Users`, `CreateUser`, `UpdateUser`                                |
| 2   | `useState is not defined`, `useEffect is not defined`  | Hooks are not global, so each file must import what it uses                                                                | `import { useState, useEffect } from "react"`                               |
| 3   | Table rows not showing                                 | `users.map(...)` used `{ }` without `return`                                                                               | Used `( )` so the JSX is returned                                           |
| 4   | "Each child in a list should have a unique key"        | No `key` on `<tr>`                                                                                                         | Added `key={user._id}` (never shows on screen)                              |
| 5   | Placeholder text not showing                           | Typo `palceholder`                                                                                                         | Fixed the spelling. React ignores unknown attributes, so there was no error |
| 6   | Server crash: `Cannot use 'in' operator ... undefined` | Wrote `mongoose.model("users", "UserSchema")`, passing the schema as a string                                              | Removed the quotes: `mongoose.model("users", UserSchema)`                   |
| 7   | `mongoose is not defined`                              | Typo: `const monsoogse = require("mongoose")`                                                                              | Fixed the variable name                                                     |
| 8   | "No routes matched location /update"                   | Link went to `/update` but the route needed an id                                                                          | Link to `/update/${user._id}` and route `/update/:id`                       |
| 9   | The word "CastError" appeared inside the name field    | `findById({ id })` passed an object instead of the id, so Mongoose threw a CastError and my `.catch` sent it back to React | `findById(req.params.id)`                                                   |
| 10  | Request to `/getUser/$%7Buser_id%7D`                   | The id was written as plain text, not a template string                                                                    | Used backticks and `user._id`                                               |
| 11  | Update did nothing                                     | Missing slash in the URL: `"/updateUser" + id`                                                                             | `"/updateUser/" + id`                                                       |
| 12  | Vite: "Failed to reload ... 500"                       | That message is only a symptom of a syntax error                                                                           | Read the real error in the terminal that runs Vite                          |
| 13  | `ERR_CONNECTION_REFUSED`                               | Server was not running (restarting)                                                                                        | Waited for nodemon, then refreshed                                          |
| 14  | "Uncontrolled input changed to controlled"             | `useState()` started as `undefined`                                                                                        | `useState("")`                                                              |
| 15  | Vercel 404 and wrong settings                          | Root directory was not set to `client`                                                                                     | Set Root Directory to `client`, preset Vite, then redeployed                |

---

## 7. Error Handling

**Client:** every axios call (GET, POST, PUT, DELETE) ends with a `.catch`, which logs the error in the browser console. A failed request doesn't break the page.

**Server:** every route has a `.catch` that sends the error back as JSON, so the server doesn't crash when a database operation fails.

While fixing the CastError (error #9), I learned that whatever the server sends in `.catch` is exactly what React receives. So when something goes wrong I check two places: the **browser console** (and Network tab) for the client side, and the **server terminal** for the backend.

---

## 8. Deployment

I deployed the three parts separately, in this order, because each one needs the URL of the one before it.

1. **MongoDB Atlas (database):** created a free cluster and a database user. Added `0.0.0.0/0` under Network Access because Render's free servers don't have a fixed address. Built the connection string with the real username, password and the database name `crud`.
2. **Render (server):** connected the GitHub repo, set Root Directory to `server`, build command `npm install`, start command `npm start`, and added `MONGO_URL` as an environment variable. I did not set `PORT` because Render sets it and the code reads `process.env.PORT`.
3. **Vercel (client):** connected the repo, set Root Directory to `client` with the Vite preset, and added `VITE_API_URL` (the Render URL) as an environment variable. Added `client/vercel.json` so refreshing on routes like `/update/123` doesn't give a 404.

I replaced every hardcoded `http://localhost:8001` in the client with `import.meta.env.VITE_API_URL`.

**Note:** Render's free plan sleeps after about 15 minutes without traffic, so the first request after a break can take around 30 to 50 seconds.

---

## 9. What I Understood

### React

1. HTML-like code (JSX) is written in a component's `return`. Curly braces `{}` let me put JavaScript inside it. Styles are passed as an object: `style={{ color: "red" }}`.
2. A component's `return` can give back only one parent element. To return two, I wrap them in one `<div>` or an empty fragment `<> </>`.
3. Component names must start with a capital letter.
4. `export default Navbar` is imported as `import Navbar from ...`. A plain `export { Navbar }` is imported with braces: `import { Navbar } from ...`.
5. I can write normal JavaScript outside the `return`, inside the component's function.
6. **Why every file needs `import { useState }`:** hooks are exports of the `react` package, not globals, so each file must import what it uses.
7. Controlled inputs need both `value` and `onChange`. Without `onChange` the input is stuck.

### Client-side vs server-side rendering

- In my Node.js blog app (EJS), the **server renders the HTML** (SSR) and keeps the user logged in with a cookie holding the token.
- In React, the **client renders** (CSR) and the server only sends **JSON**. This follows REST principles, because the client may not be a browser (it could be a mobile app). In that case the token is usually sent in a header and not in a cookie.

### REST and Express

- HTTP methods match the operation: **POST** creates, **GET** reads, **PUT** updates, **DELETE** removes.
- The **id** says _which record_. The method says _what to do_. Delete needs only the id, because there's nothing to change. Update needs the id plus the new values in the body.
- `req.params.id` reads the URL part, `req.body` reads the JSON sent from the frontend (it needs `express.json()`).
- Order of a request: React → axios → Express route → Mongoose → MongoDB, and back as JSON.

### Understanding the create route

```js
app.post("/createUser", (req, res) => {
  UserModel.create(req.body)
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});
```

This sets up a backend route that saves a new user in MongoDB.

- `.create(...)` is a Mongoose method that takes data and saves it as a new document.
- `req.body` is the data sent from the React form, for example `{ name: "Ali", email: "ali@example.com" }`.
- `.then()` gives me the saved document, including the database-generated `_id`, which I send back to the frontend.

---

## 10. Results

- Backend running and returning data as JSON (open the Render URL to see the list of users)
- Frontend deployed on Vercel: https://merncrud-mu.vercel.app/
- All four operations (Create, Read, Update, Delete) work end to end
