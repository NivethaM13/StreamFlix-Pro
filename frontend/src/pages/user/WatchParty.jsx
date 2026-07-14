import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getWatchParties,
  createWatchParty,
  joinWatchParty,
  deleteWatchParty,
} from "../../services/watchPartyService";

function WatchParty() {
  const [parties, setParties] = useState([]);

  const [hostUserId, setHostUserId] = useState(1);
  const [contentId, setContentId] = useState("");
  const [partyCode, setPartyCode] = useState("");

  useEffect(() => {
    loadParties();
  }, []);

  const loadParties = async () => {
    try {
      const data = await getWatchParties();
      setParties(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load watch parties");
    }
  };

  const handleCreate = async () => {
    if (!contentId) {
      toast.error("Enter Content ID");
      return;
    }

    try {
      await createWatchParty({
        host_user_id: Number(hostUserId),
        content_id: Number(contentId),
      });

      toast.success("Watch Party Created");
      setContentId("");
      loadParties();
    } catch (error) {
      console.error(error);
      toast.error("Creation failed");
    }
  };

  const handleJoin = async () => {
    if (!partyCode) {
      toast.error("Enter Party Code");
      return;
    }

    try {
      const party = await joinWatchParty(partyCode);

      toast.success(
        `Joined Party ${party.party_code}`
      );
    } catch {
      toast.error("Invalid Party Code");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this watch party?")) {
      return;
    }

    try {
      await deleteWatchParty(id);
      toast.success("Party Deleted");
      loadParties();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        🎉 Watch Party
      </h1>

      <div className="bg-zinc-900 rounded-xl p-6 mb-8">

        <h2 className="text-2xl font-bold mb-4">
          Create Party
        </h2>

        <input
          type="number"
          placeholder="Content ID"
          value={contentId}
          onChange={(e) =>
            setContentId(e.target.value)
          }
          className="w-full bg-zinc-800 rounded p-3 mb-4"
        />

        <button
          onClick={handleCreate}
          className="bg-red-600 px-6 py-3 rounded-lg"
        >
          Create Watch Party
        </button>

      </div>

      <div className="bg-zinc-900 rounded-xl p-6 mb-10">

        <h2 className="text-2xl font-bold mb-4">
          Join Party
        </h2>

        <input
          type="text"
          placeholder="Party Code"
          value={partyCode}
          onChange={(e) =>
            setPartyCode(e.target.value.toUpperCase())
          }
          className="w-full bg-zinc-800 rounded p-3 mb-4"
        />

        <button
          onClick={handleJoin}
          className="bg-green-600 px-6 py-3 rounded-lg"
        >
          Join Party
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {parties.map((party) => (

          <div
            key={party.id}
            className="bg-zinc-900 rounded-xl p-6"
          >

            <h2 className="text-2xl font-bold text-red-500">
              Party #{party.id}
            </h2>

            <p className="mt-2">
              🎬 Content ID: {party.content_id}
            </p>

            <p>
              🔗 Invite Code: {party.party_code}
            </p>

            <p>
              📡 Status: {party.status}
            </p>

            <button
              onClick={() => handleDelete(party.id)}
              className="mt-5 bg-red-600 px-5 py-2 rounded-lg"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default WatchParty;