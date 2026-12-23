import {useEffect, useState} from "react";
import {checkHealth} from "./services/api";

function App() {
  const [status, setStatus] = useState("Checking...");

  useEffect(() => {
    checkHealth()
    .then((data) => setStatus(data.status))
    .catch(() => setStatus("Disconnected"))
  }, []);

return (
  <main>
     <h1>AI Expense Tracker</h1>
      <p>Backend status: {status}</p>
  </main>
);
}

export default App;