function Task({ text, done }) {
  return (
    <div
      style={{
        backgroundColor: done ? "#c8f7c5" : "#f8d7da",
        padding: "10px",
        marginBottom: "8px",
        borderRadius: "8px",
      }}
    >
      <p>{text}</p>
      <p>Status: {done ? "Concluída ✅" : "Pendente ⏳"}</p>
    </div>
  );
}

export default Task;
