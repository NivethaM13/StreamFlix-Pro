import { useLanguage } from "../context/LanguageContext";

function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
      className="bg-zinc-900 text-white border border-zinc-700 rounded-lg px-3 py-2"
    >
      <option value="en">🇬🇧 English</option>
      <option value="ta">🇮🇳 Tamil</option>
      <option value="hi">🇮🇳 Hindi</option>
      <option value="te">🇮🇳 Telugu</option>
      <option value="ml">🇮🇳 Malayalam</option>
    </select>
  );
}

export default LanguageSelector;