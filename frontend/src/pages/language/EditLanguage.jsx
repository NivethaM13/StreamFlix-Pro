import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getLanguageById,
  updateLanguage,
} from "../../services/languageService";

function EditLanguage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    language_name: "",
    language_code: "",
    is_active: true,
  });

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    try {
      const data = await getLanguageById(id);

      setFormData({
        language_name: data.language_name,
        language_code: data.language_code,
        is_active: data.is_active,
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to load language");
    }
  };

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateLanguage(id, formData);

      toast.success("Language Updated Successfully");

      navigate("/admin/languages");
    } catch (error) {
      console.error(error);
      toast.error("Update Failed");
    }
  };

    return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-3xl mx-auto bg-zinc-900 rounded-xl p-8">

        <h1 className="text-4xl font-bold mb-8">
          Edit Language
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <div>
            <label className="block mb-2">
              Language Name
            </label>

            <input
              type="text"
              name="language_name"
              value={formData.language_name}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div>
            <label className="block mb-2">
              Language Code
            </label>

            <input
              type="text"
              name="language_code"
              value={formData.language_code}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="is_active"
              checked={formData.is_active}
              onChange={handleChange}
            />

            <label>
              Active
            </label>
          </div>

          <div className="flex gap-4 pt-6">

            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg"
            >
              Update
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/languages")}
              className="bg-zinc-700 hover:bg-zinc-600 px-8 py-3 rounded-lg"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default EditLanguage;