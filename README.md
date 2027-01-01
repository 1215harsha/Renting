# Renting

Renting is a small PG and rental budget tracker built using the MERN stack. It helps students and people moving to a new city save accommodation options and compare their actual monthly costs.

## Features

- Add, view, edit and delete PG and rental details
- Calculate monthly rent, food and utility expenses
- Calculate first-month cost including the deposit
- Search by city or area and filter by monthly budget
- Shortlist properties and compare costs
- Basic input validation and error messages

## Technologies used

- React.js, HTML, CSS and JavaScript - frontend
- Node.js and Express.js - backend
- MongoDB and Mongoose - database

## Project structure

```text
client/    React frontend
server/    Express backend, model and routes
scripts/   Frontend startup and build script
docs/      Testing and Code0 notes
```

## How it works

React form -> Express API -> Mongoose -> MongoDB

React sends data to the backend using fetch. Express validates the data and uses Mongoose to store it in MongoDB. The API returns the saved data and React updates the property list.

## Setup and run

Install Node.js and MongoDB first. Then open the project folder and run:

```bash
npm install
```

Copy `.env.example` to `.env` and set `MONGO_URI` to your MongoDB connection string. The example uses a local MongoDB database called `renting`. Make sure MongoDB is running.

Run these commands in two separate terminals:

```bash
npm run dev:server
npm run dev:client
```

Open http://localhost:5173 in your browser.

You can also run `npm run build` followed by `npm start` and open http://localhost:5000.

## API routes

| Method | Route | Use |
| --- | --- | --- |
| GET | /api/properties | View properties |
| POST | /api/properties | Add a property |
| PUT | /api/properties/:id | Edit a property |
| DELETE | /api/properties/:id | Delete a property |

## Demo

Add a sample PG with rent 8000, food 1500, utilities 500 and deposit 5000. Its monthly cost should be INR 10000 and its first-month cost should be INR 15000. Add another property, filter by budget, edit a record, refresh the page to check saved data and delete the sample property.

## Screenshots

The following screenshot was captured from the running application with sample data.

![Renting desktop view](docs/screenshots/desktop.png)

[Mobile view](docs/screenshots/mobile.png)

## Testing

```bash
npm test
npm run test:api
```

The React build passed. All 7 unit tests and all 7 API tests passed against a real MongoDB 8 instance using GitHub Actions. The browser checks also passed for adding, filtering, sorting, editing, deleting and refreshing saved properties. See [test results](https://github.com/1215harsha/Renting/actions/runs/53126237962) and [testing notes](docs/TESTING.md).

## Code0 usage

Code0 was used with OpenRouter for four learning activities:

1. Understanding how React sends JSON to Express and MongoDB
2. Reviewing why the backend must check negative rent
3. Checking monthly cost and deposit calculations
4. Understanding how to verify that MongoDB saves the property

The actual questions, answers and code checks are documented in [Code0 activity log](docs/CODE0-LOG.md). ChatGPT assisted with the starter implementation.

## Limitations

This is a small single-user learning application. Property details are entered manually, and there is no login, live listing search or payment system.
