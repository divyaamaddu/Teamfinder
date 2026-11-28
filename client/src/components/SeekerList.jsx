export default function SeekerList({ seekers, currentUserId }) {
  if (seekers.length === 0) {
    return <p>Nobody is looking for a team yet. Be the first!</p>;
  }

  return (
    <ul style={{ paddingLeft: 20 }}>
      {seekers.map((s) => (
        <li key={s.id}>
          {s.name}
          {s.id === currentUserId && <strong> (you)</strong>}
        </li>
      ))}
    </ul>
  );
}