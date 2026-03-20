import TimeDisplay from "./components/TimeDisplay";

function App() {
  const hour = new Date().getHours();
  let greeting = "";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon ";
  } else {
    greeting = "Good Evening";
  }

  return (
    <div className="container" style={{ textAlign: "center", marginTop: "50px" }}>
      
      <h1>Rishita Pathak</h1>

      <p>Full Stack Engineering Bootcamp 2026</p>

      <h2>{greeting}</h2>

      <TimeDisplay />

      <ul>
        <li>React- Day 01 Assignment</li>
        <li>Using JSX </li>
        <li>Using Date()toLocaleString</li>
      </ul>

    </div>
  );
}

export default App;