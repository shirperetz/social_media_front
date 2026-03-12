import "./styles/Layout.css";
import AuthCard from "./components/AuthCard";
import Dashboard from "./components/Dashboard";
import { useState } from "react";

function App() {
    const [currentUser, setCurrentUser] = useState(null);

    return (
        <div>
            {currentUser ? (
                <Dashboard user={currentUser} />
            ) : (
                <AuthCard onLoginSuccess={setCurrentUser} />
            )}
        </div>
    );
}

export default App;