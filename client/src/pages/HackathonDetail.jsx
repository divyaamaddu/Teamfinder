import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  addInterest,
  getHackathon,
  getSeekers,
  removeInterest,
} from "../api/hackathons.js";
import SeekerList from "../components/SeekerList.jsx";
import { useAuth } from "../context/useAuth.js";

export default function HackathonDetail() {
  const { id } = useParams();
  const { user, token } = useAuth();

  const [hackathon, setHackathon] = useState(null);
  const [seekers, setSeekers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [busy, setBusy] = useState(false);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [h, s] = await Promise.all([getHackathon(id), getSeekers(id)]);
        if (!cancelled) {
          setHackathon(h);
          setSeekers(s);
          setError("");
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [id, reloadCount]);

  const isLooking = seekers.some((s) => s.id === user.id);

  async function toggleInterest() {
    setActionError("");
    setBusy(true);
    try {
      if (isLooking) {
        await removeInterest(id, token);
      } else {
        await addInterest(id, token);
      }
      setReloadCount((count) => count + 1);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <p>Loading hackathon...</p>;

  if (error) {
    return (
      <div>
        <p style={{ color: "crimson" }}>{error}</p>
        <Link to="/hackathons">Back to hackathons</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/hackathons">Back to hackathons</Link>
      <h2>{hackathon.name}</h2>
      <p>{hackathon.theme}</p>
      <p>
        <small>Starts: {hackathon.start_date}</small>
      </p>

      <button onClick={toggleInterest} disabled={busy}>
        {busy
          ? "Please wait..."
          : isLooking
            ? "Remove me"
            : "I'm looking for a team"}
      </button>
      {actionError && <p style={{ color: "crimson" }}>{actionError}</p>}

      <h3>Students looking for a team ({seekers.length})</h3>
      <SeekerList seekers={seekers} currentUserId={user.id} />
    </div>
  );
}