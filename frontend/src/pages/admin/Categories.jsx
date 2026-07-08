import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getCategories,
  deleteCategory,
} from "../../services/categoryService";

import { useAuth } from "../../context/AuthContext";

function Categories() {
  const { user } = useAuth();

  const [categories, setCategories] = useState([]);

  const basePath =
    user?.role === "CONTENT_MANAGER"
      ? "/manager/categories"
      : "/admin/categories";

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load categories");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) return;

    try {
      await deleteCategory(id);
      toast.success("Category deleted");
      loadCategories();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">
          Categories
        </h1>

        <Link
          to={`${basePath}/add`}
          className="bg-red-600 px-5 py-3 rounded-lg"
        >
          + Add Category
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-zinc-900 rounded-xl p-6"
          >
            <img
              src={
                category.image ||
                "https://placehold.co/400x250?text=Category"
              }
              alt={category.category_name}
              className="rounded-lg h-40 w-full object-cover"
            />

            <h2 className="text-2xl font-bold mt-4">
              {category.category_name}
            </h2>

            <p className="text-gray-400 mt-2">
              {category.description}
            </p>

            <div className="flex gap-3 mt-6">
              <Link
                to={`${basePath}/edit/${category.id}`}
                className="flex-1 bg-blue-600 py-2 rounded text-center"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(category.id)}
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

export default Categories;