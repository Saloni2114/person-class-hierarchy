import React from "react";

const PersonCard = ({ name, age, role, description, extra }) => {
  return (
    <div style={styles.card}>
      <h2>{name} ({role})</h2>
      <p><strong>Age:</strong> {age}</p>
      <p style={{ fontStyle: "italic" }}>{description}</p>
      {extra && <p>{extra}</p>}
    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    margin: "15px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  }
};

export default PersonCard;
