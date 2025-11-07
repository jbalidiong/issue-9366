import './App.css'
import React, { useEffect, useState } from 'react';
import { 
  GoogleAuthProvider, 
  signInWithRedirect, 
  getRedirectResult 
} from "firebase/auth";
import { auth } from './config'
const googleProvider = new GoogleAuthProvider();

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * 1. useEffect for getRedirectResult()
   * This runs when the component mounts, which is on the initial load 
   * AND when the browser redirects back from Google.
   */
  useEffect(() => {
    const handleRedirectResult = async () => {
      setLoading(true);
      
      try {
        // Attempt to retrieve the result from the redirect operation.
        const result = await getRedirectResult(auth);

        if (result) {
          // A result is available (meaning the user just signed in successfully)
          const credential = GoogleAuthProvider.credentialFromResult(result);
          const token = credential.accessToken;
          const signedInUser = result.user;

          setUser(signedInUser);
          console.log("✅ Sign-in successful via redirect!");
          console.log("User:", signedInUser.displayName);
          // Typically, you'd redirect the user to a dashboard here.
          
        } else {
          // No pending redirect result.
          // This happens on the *very first* load before the user clicks the button,
          // OR if the user is already logged in (which can be checked via onAuthStateChanged).
          console.log("No pending redirect result.");
        }
      } catch (e) {
        // Handle Errors here.
        setError(e.message);
        console.error("❌ Redirect Error:", e.code, e.message);
      } finally {
        setLoading(false);
      }
    };

    handleRedirectResult();
    
    // NOTE: For a complete solution, you would also use onAuthStateChanged 
    // here to persist user state across refreshes once the initial redirect check is done.
  }, []); // Run only on mount

  /**
   * 2. Function to Initiate signInWithRedirect()
   */
  const handleSignIn = async () => {
    try {
      setError(null);
      // This function redirects the browser to the Google sign-in page.
      await signInWithRedirect(auth, googleProvider);
      // NOTE: Code execution stops here as the page navigates away.
    } catch (e) {
      // This catch is usually for errors *before* the redirect occurs.
      setError(e.message);
      console.error("❌ Initiation Error:", e.message);
    }
  };

  if (loading) {
    return <div>Checking sign-in status... (This runs after redirect!)</div>;
  }

  if (user) {
    return (
      <div>
        <h2>Welcome, {user.displayName}!</h2>
        <p>Your authentication was successfully validated by `getRedirectResult`.</p>
      </div>
    );
  }

  return (
    <div>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      <p>Click the button to sign in with Google.</p>
      <button onClick={handleSignIn}>
        Sign in with Google (Redirect)
      </button>
    </div>
  )
}

export default App
