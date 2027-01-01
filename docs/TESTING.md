# Testing notes

## Verified in this workspace

- `npm run build`: passed (React compiled successfully).
- `npm test`: 7 tests passed, 0 failed.
- `npm run test:api`: blocked at setup by the environment denying a connection to localhost MongoDB (`EACCES`). The database operations have NOT been independently verified yet.

## Local acceptance checks (complete before submission)

| Check | Expected | Result after actual run |
| --- | --- | --- |
| Open app | Empty list or existing properties | Not run |
| Add demo PG | Card created and monthly/first-month costs correct | Not run |
| Refresh | The saved record persists | Not run |
| Edit cost and status | Correct totals and shortlist count | Not run |
| Filter/sort | Visible cards match selected criteria | Not run |
| Enter negative amount | Form or API rejects it | Not run |
| Delete a test record | Confirmation and successful removal | Not run |
| API integration tests | All 7 tests pass against actual MongoDB | Not run (sandbox connection blocked) |

After running on your machine, add actual observations; do not mark a check passed merely because its expected result is written here.

## Code0 persistence check

Code0 suggested the following checks after adding a sample property:

- Confirm the POST request returns 201 and a saved property object.
- Refresh the browser; the GET request should reload the stored property.
- Restart the server and refresh again to confirm the record is not just in React state.
- If using MongoDB Compass or mongosh, open the `renting` database (or the one in `MONGO_URI`) and inspect its `properties` collection.

These steps are verification instructions; do not mark them as passed until they have been performed.
