import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import Login from "./Login";
import Signup from "./Signup";
import Chat from "./Chat";

export default function App() {
  const [session, setSession] = useState(null);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => setSession(session)
    );

    return () => subscription.unsubscribe();
  }, []);

  if (session) return <Chat supabase={supabase} user={session.user} />;

  return showSignup
    ? <Signup supabase={supabase} onSwitchToLogin={() => setShowSignup(false)} />
    : <Login supabase={supabase} onSwitchToSignup={() => setShowSignup(true)} />;
}