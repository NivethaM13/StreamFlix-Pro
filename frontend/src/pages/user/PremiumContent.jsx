import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getPremiumContents,
  validateMembership,
} from "../../services/premiumContentService";

function PremiumContent() {
  const userId = 1;

  const [contents, setContents] = useState([]);
  const [hasMembership, setHasMembership] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const premium = await getPremiumContents();
      const membership = await validateMembership(userId);

      setContents(premium);
      setHasMembership(membership.has_membership);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load premium content");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        💎 Premium Exclusive Content
      </h1>

      {!hasMembership && (
        <div className="bg-yellow-500 text-black rounded-xl p-5 mb-8">
          <h2 className="text-2xl font-bold">
            Premium Membership Required
          </h2>

          <p className="mt-2">
            Upgrade your subscription to unlock all premium movies and series.
          </p>

          <button className="mt-5 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700">
            Upgrade Membership
          </button>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        {contents.map((content) => (

          <div
            key={content.id}
            className="relative bg-zinc-900 rounded-xl overflow-hidden"
          >

            <img
              src={
                content.thumbnail ||
                "https://via.placeholder.com/400x250?text=Premium"
              }
              alt={content.title}
              className="w-full h-56 object-cover"
            />

            <div className="absolute top-3 right-3 bg-yellow-500 text-black px-3 py-1 rounded-full font-bold">
              PREMIUM
            </div>

            {!hasMembership && (
              <div className="absolute inset-0 bg-black/75 flex flex-col justify-center items-center">

                <div className="text-6xl mb-4">
                  🔒
                </div>

                <p className="text-center px-4">
                  Subscribe to watch this content.
                </p>

                <button className="mt-5 bg-red-600 px-6 py-3 rounded-lg">
                  Preview
                </button>

              </div>
            )}

            <div className="p-5">

              <h2 className="text-xl font-bold">
                {content.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {content.description}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default PremiumContent;