import React from "react";
import PersonCard from "./PersonCard";

function App() {
  return (
    <div style={styles.container}>
      <h1>Person Class Hierarchy</h1>

      <PersonCard
        name="Alex Johnson"
        age={30}
        role="Person"
        description="Hello, my name is Alex Johnson."
      />

      <PersonCard
        name="Emma Watson"
        age={20}
        role="Student"
        description="Hello, my name is Emma Watson and I'm studying Computer Science."
        extra="Major: Computer Science"
      />

      <PersonCard
        name="Dr. James Wilson"
        age={45}
        role="Teacher"
        description="Hello, my name is Dr. James Wilson and I teach Mathematics."
        extra="Teaching: Mathematics"
      />
    </div>
  );
}

const styles = {
  container: {
    background: "#f4f6f8",
    minHeight: "100vh",
    padding: "30px",
    textAlign: "center"
  }
};

export default App;
