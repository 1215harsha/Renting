# Code0 development activity log

Date: 1 January 2027. Code0 (CodeZero VS Code extension) was used through a connected free OpenRouter provider for four completed learning and review activities. The initial starter implementation was prepared with ChatGPT assistance. These are the actual questions and summaries of the returned answers, followed by checks against the source code and test results. The candidate should repeat the checks and explain the code before submitting.

## 1. Understand how the frontend and backend connect

**Question:** `how does fetch post send json to express just explain no tools`

- Code0 read `client/src/api.js`, `PropertyForm.jsx`, `App.jsx`, `properties.js` and `Property.js`. It described how the React form makes a POST request, Express receives the JSON, validation checks it, and Mongoose creates a document.
- Verification: Traced `PropertyForm.handleSubmit` to `App.saveProperty`, then `request()` and the POST route. Confirmed `express.json()` parses the body in `server/app.js`. The form converts cost strings to numbers before sending; the route picks allowed fields rather than blindly saving the entire request.
- Outcome: The existing connection flow was retained. No code changes were needed for this activity.

## 2. Understand backend validation

**Question:** `why do i need to check negative rent on the backend too`

- Code0 explained why a browser's input minimum is insufficient: direct API requests can bypass frontend restrictions. It also noted that returning a validation message with HTTP 400 is clearer than allowing a save operation to fail.
- Verification: Checked `min="0"` in the React form, `validateProperty()` in `server/validation.js`, and the `min: 0` Mongoose model rules. The Mongoose rule is application-layer schema validation, not a separate MongoDB server schema constraint. `npm test` includes rejection of negative rent and other invalid inputs.
- Outcome: Kept the form checks and explicit backend validation; the unit tests passed.

## 3. Review the cost calculations

**Question:** `is rent plus food plus utilities the monthly cost and where does deposit go`

- Code0 read `client/src/budget.mjs` and confirmed that the deposit belongs only in first-month cost. It identified where the form, monthly-budget filter, average and sorting use the respective totals.
- Verification: Checked the two functions directly. For a sample PG, 8000 + 1500 + 500 = 10000 per month, and 10000 + 5000 deposit = 15000 in the first month. The existing tests verify the totals and filtering.
- Outcome: Kept the existing formulas; all unit tests passed.

## 4. Understand how to verify MongoDB persistence

**Question:** `how can i check if adding a pg really saves it in mongodb just explain`

- Code0 suggested checking HTTP 201, refreshing to fetch the list again, restarting the application, and querying the `properties` collection. It also pointed to the existing API tests.
- Verification: Checked `server/index.js` and confirmed the connection variable is `MONGO_URI`. Reviewed the integration test which checks the API response and reads the record back using `Property.findById()`. A generated ID on its own is not definitive evidence of persistence; reading it back is stronger evidence.
- Outcome: Added these concrete checks to the test plan. The assistant ran the integration suite on GitHub Actions with actual MongoDB 8: all seven API tests passed, including direct database reads after create, edit and delete. The browser refreshed successfully after each operation. [Test run](https://github.com/1215harsha/Renting/actions/runs/53126237962). A separate server restart was not tested. The applicant should repeat the demo and understand the checks before submission.

## Setup note

An initial question failed because OpenRouter was not connected. After the connection was established, one response was interrupted when the automatic model did not finish. Neither attempt is counted in the four completed activities above. The successful reviews used the free-tier provider and made no application feature changes.
