import { useState } from "react";
import Chat from "./Chat";
import Security from "./security";
import "./App.css";

function App() {
  const [user, setUser] = useState(null); 

  return (
    <div className="app">
      {!user ? (
        <Security onLogin={(userData) => setUser(userData)} />
      ) : (
        <>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', maxWidth: '520px', marginBottom: '10px'}}>
             <h1>ASHOKA</h1>
             <button onClick={() => setUser(null)} style={{background: 'transparent', color: 'red', border: '1px solid red', padding: '5px 10px'}}>Logout</button>
          </div>
         <Chat user={user} onLogout={() => setUser(null)} />
        </>
      )}
    </div>
  );
}

export default App;