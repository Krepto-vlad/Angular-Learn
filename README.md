# Angular-learn

## Project Startup

1. Install dependencies:
   ```powershell
   npm install
   ```

2. Start the Angular application:
   ```powershell
   npm start
   ```
   The app will be available at: http://localhost:4200

## Start the API (json-server)

1. Install json-server globally (if not installed):
   ```powershell
   npm install -g json-server
   ```

2. Start the server with the `db.json` file:
   ```powershell
   json-server --watch db.json --port 3000
   ```
   The fake API will be available at: http://localhost:3000

---

- `db.json` — file with test data for the API.
- Make sure both servers (Angular app and json-server) are running at the same time for correct operation.
