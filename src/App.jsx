import "./App.css";

export default function StudentPage() {
  const student = {
    name: "Priya",
    roll: "21A91A05G5",
    department: "Computer Science and Engineering",
    image: "/student.jpg"
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <img
          src={student.image}
          alt={student.name}
          style={styles.image}
        />
        <h2 style={styles.name}>{student.name}</h2>
        <div style={styles.info}>
          <p style={styles.infoText}><strong>Roll No:</strong> {student.roll}</p>
          <p style={styles.infoText}><strong>Department:</strong> {student.department}</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f3f4f6",
    padding: "20px",
  },
  card: {
    background: "#fff",
    padding: "25px",
    borderRadius: "16px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
  },
  image: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    marginBottom: "12px",
    border: "4px solid #ddd",
    objectFit: "cover",
  },
  name: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#333",
    marginBottom: "15px",
  },
  info: {
    marginTop: "15px",
  },
  infoText: {
    textAlign: "left",
    color: "#000",
    fontSize: "16px",
    margin: "5px 0",
  }
};
