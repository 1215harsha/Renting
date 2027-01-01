# Renting - beginner learning guide

## 1. Explain the project in simple words

A person looking for a PG or rental often compares the advertised rent, but forgets food, utilities and deposit. Renting saves those details, calculates the monthly and moving-in expenses, and helps shortlist options within a budget.

## 2. Understand the four MERN parts

- **MongoDB:** stores documents (JSON-like records) in a collection.
- **Express:** defines URLs and HTTP methods, receives requests and returns responses.
- **React:** creates the page from components and updates the screen when state changes.
- **Node.js:** runs JavaScript outside the browser, including the Express server.
- **Mongoose:** connects JavaScript code to MongoDB and defines the structure of a property document.

## 3. Learn the flow by tracing one feature

Save property:

1. `PropertyForm.jsx` has a form and uses `useState` to remember values. `handleChange` updates one field when you type.
2. `handleSubmit` calls `preventDefault()` so the browser does not reload. It converts numeric inputs from strings into numbers and calls `onSave`.
3. `App.jsx` defines `saveProperty`. It calls `request()` with POST for new data or PUT for editing. `JSON.stringify` converts the object to JSON.
4. `api.js` uses `fetch` to send an HTTP request. `await` waits for the result; it throws an error if `response.ok` is false.
5. `server/app.js` enables JSON parsing and mounts the property routes under `/api/properties`.
6. `routes/properties.js` validates the request and uses the `Property` model. `Property.create()` inserts a document.
7. MongoDB stores the data and assigns it a unique `_id`. Express sends JSON back to React.
8. React adds the returned property to its state. React re-renders the cards, counts and averages. A later refresh uses GET to reload saved data from MongoDB.

## 4. Important syntax to understand

- `const`: a variable binding that cannot be reassigned.
- `function`: a named block of code that can be reused.
- `async/await`: a way to wait for operations such as HTTP requests or database calls.
- `try/catch`: handles errors so the app can show a useful message.
- `map`: creates a new array; used to create cards and replace an updated property.
- `filter`: creates a new array containing matching items; used for search and delete.
- `useState`: stores a component's values and causes a re-render when updated.
- `useEffect`: performs an action after render; used to load properties once when the app opens.
- `props`: values passed from a parent component to a child component.
- `...form`: copies the object's existing fields so only a changed field is replaced.

## 5. Interview practice

**What is the difference between GET and POST?** GET reads existing records. POST sends a new record for the server to create.

**How did you connect frontend and backend?** The React frontend sends JSON using fetch to `/api/properties`, and the Express backend receives the request using an API route. In development Vite forwards it to port 5000. The server returns JSON and React updates its state.

**Why do you validate in the backend if HTML already validates?** A user can bypass the webpage and send a request directly to the API. Backend validation protects the database from invalid inputs.

**What happens when the database connection fails?** The server catches the connection error and does not start listening. If an API operation fails later, the backend returns a message and React displays it.

**Why not add authentication?** The scope is a small single-user learning application. Authentication and account-specific access are meaningful next steps before public deployment.

**How did you test your project?** Describe the tests you actually ran, including the MongoDB test status. Demonstrate a cost calculation and a CRUD workflow. Do not exaggerate.

## 6. Learning exercises

- Change the default food price and observe the form's monthly estimate.
- Add a sample PG and find its document in MongoDB Compass.
- Change the rent and confirm the monthly total changes without altering the deposit calculation.
- Follow the API response in the browser Network panel.
- Ask Code0 why `try/catch` and backend validation exist. Verify the advice in the actual files.
- Explain every file before submitting. If you cannot explain something, ask questions and simplify it.
