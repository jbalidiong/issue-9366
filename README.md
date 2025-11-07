# Steps to replicate issue

1. Run `npm i` to install all dependencies
2. Update the `firebaseConfig` found in `src/config.ts`
3. Run the command `npm run dev`
4. Load the url and click the button "Sign in with Google (Redirect)"
5. Enter your credentials for login
6. In the developer console, you'll see the log "No pending redirect result." due to result is null.
