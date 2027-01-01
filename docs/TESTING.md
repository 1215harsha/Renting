# Testing notes

Test date: 1 January 2027

The application was tested using GitHub Actions with Node.js, a real MongoDB 8 service, Express and Chromium. The database for the API tests is isolated from actual user data and is removed after testing. The browser screenshots contain fictional demonstration properties.

[Successful test run](https://github.com/1215harsha/Renting/actions/runs/53126237962)

| Check | Result |
| --- | --- |
| React production build | Passed |
| Unit tests (validation, totals, filtering) | 7 passed |
| GET returns empty list | Passed |
| POST creates a document; database read confirms it | Passed |
| GET returns the saved property | Passed |
| PUT changes rent and status in the database | Passed |
| POST rejects negative rent without adding a document | Passed |
| Invalid ID and missing record return proper errors | Passed |
| DELETE removes the document in the database | Passed |
| Browser adds two properties and refreshes | Passed |
| Monthly and first-month cost calculations | Passed |
| Budget, search and status filters; sorting | Passed |
| Browser edit and refresh confirms update | Passed |
| Browser delete and refresh confirms removal | Passed |
| Desktop and mobile screenshots | Captured |

## Bug fixed

The first browser screenshot revealed unclear currency labels. Replaced them with INR and reran the build, unit tests, database tests and browser checks. All passed.

## Running the same checks locally

Start MongoDB, then run `npm test` and `npm run test:api`. For a different MongoDB server, set `TEST_MONGO_URI`. The workflow in `.github/workflows/verify.yml` runs the same tests and captures screenshots.

The assistant's original local execution environment blocked connections to localhost MongoDB, so live testing was completed in GitHub Actions instead. These are automated test results, not a claim that the applicant personally ran them. The applicant should review the results and repeat the demo before submission.

## Known limitations

This learning project has no login or multi-user access control. The test run does not check production-scale performance or security. Server restart persistence was suggested by Code0 but was not separately tested; database reads and browser refresh persistence were tested.
