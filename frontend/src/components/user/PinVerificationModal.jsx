import { useState } from "react";

function PinVerificationModal({
  isOpen,
  onClose,
  onVerify,
}) {
  const [pin, setPin] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

      <div className="bg-zinc-900 rounded-xl p-8 w-96">

        <h2 className="text-3xl font-bold text-white mb-6">
          🔒 Enter Parent PIN
        </h2>

        <input
          type="password"
          placeholder="Enter PIN"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          className="w-full p-3 rounded bg-zinc-800 text-white border border-zinc-700"
        />

        <div className="flex gap-3 mt-6">

          <button
            onClick={() => onVerify(pin)}
            className="flex-1 bg-red-600 py-3 rounded"
          >
            Verify
          </button>

          <button
            onClick={onClose}
            className="flex-1 bg-zinc-700 py-3 rounded"
          >
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
}

export default PinVerificationModal;