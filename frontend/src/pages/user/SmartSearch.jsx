import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  searchContent,
  autoComplete,
  getSearchHistory,
  getPopularSearches,
  saveSearchHistory,
} from "../../services/searchService";

function SmartSearch() {
  const userId = 1;

  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState([]);
  const [history, setHistory] = useState([]);
  const [popular, setPopular] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    loadExtras();
  }, []);

  const loadExtras = async () => {
    try {
      setHistory(await getSearchHistory(userId));
      setPopular(await getPopularSearches());
    } catch (error) {
      console.error(error);
    }
  };

  const handleSearch = async () => {
    if (!keyword.trim()) return;

    try {
      await saveSearchHistory({
        user_id: userId,
        keyword,
      });

      const data = await searchContent(keyword);

      setResults(data);

      loadExtras();
    } catch (error) {
      toast.error("Search failed");
    }
  };

  const handleChange = async (e) => {
    const value = e.target.value;

    setKeyword(value);

    if (value.length > 1) {
      const data = await autoComplete(value);
      setSuggestions(data);
    } else {
      setSuggestions([]);
    }
  };

  const startVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window)) {
      toast.error("Voice Search not supported");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setKeyword(text);
    };
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-8">
        Smart Search
      </h1>

      <div className="flex gap-4">

        <input
          value={keyword}
          onChange={handleChange}
          placeholder="Search movies..."
          className="flex-1 bg-zinc-900 p-4 rounded-lg"
        />

        <button
          onClick={startVoiceSearch}
          className="bg-blue-600 px-6 rounded-lg"
        >
          🎤
        </button>

        <button
          onClick={handleSearch}
          className="bg-red-600 px-8 rounded-lg"
        >
          Search
        </button>

      </div>

      {suggestions.length > 0 && (
        <div className="bg-zinc-900 mt-2 rounded-lg p-3">
          {suggestions.map((item, index) => (
            <div key={index}>
              {item.title || item[0]}
            </div>
          ))}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8 mt-10">

        <div>
          <h2 className="text-2xl font-bold mb-4">
            Search Results
          </h2>

          {results.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-900 p-4 rounded-lg mb-3"
            >
              {item.title}
            </div>
          ))}
        </div>

        <div>

          <h2 className="text-2xl font-bold mb-4">
            Recent Searches
          </h2>

          {history.map((item) => (
            <div key={item.id}>
              {item.keyword}
            </div>
          ))}

          <h2 className="text-2xl font-bold mt-8 mb-4">
            Popular Searches
          </h2>

          {popular.map((item, index) => (
            <div key={index}>
              {item.keyword} ({item.count})
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default SmartSearch;