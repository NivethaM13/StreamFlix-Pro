import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getLanguages,
  deleteLanguage,
} from "../../services/languageService";

function Languages() {
  const [languages, setLanguages] = useState([]);

  useEffect(() => {
    loadLanguages();
  }, []);

  const loadLanguages = async () => {
    try {
      const data = await getLanguages();
      setLanguages(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load languages");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this language?")) return;

    try {
      await deleteLanguage(id);
      toast.success("Language deleted");
      loadLanguages();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-4xl font-bold">
          Language Management
        </h1>

        <Link
          to="/admin/languages/add"
          className="bg-red-600 px-5 py-3 rounded-lg"
        >
          + Add Language
        </Link>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {languages.map((language) => (

          <div
            key={language.id}
            className="bg-zinc-900 rounded-xl p-6"
          >

            <h2 className="text-2xl font-bold">
              {language.language_name}
            </h2>

            <p className="mt-4">
              <strong>Code:</strong> {language.language_code}
            </p>

            <p className="mt-2">
              <strong>Status:</strong>{" "}
              {language.is_active
                ? "Active"
                : "Inactive"}
            </p>

            <div className="flex gap-3 mt-6">

              <Link
                to={`/admin/languages/edit/${language.id}`}
                className="flex-1 bg-blue-600 py-2 rounded text-center"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(language.id)}
                className="flex-1 bg-red-600 py-2 rounded"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Languages;