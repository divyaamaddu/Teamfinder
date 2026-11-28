export default function HackathonCard({ hackathon }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
      }}
    >
      <h3 style={{ margin: "0 0 4px" }}>{hackathon.name}</h3>
      <p style={{ margin: "0 0 4px" }}>{hackathon.theme}</p>
      <small>Starts: {hackathon.start_date}</small>
    </div>
  );
}