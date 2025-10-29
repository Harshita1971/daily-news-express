import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar({ categories, selectedCategory, setSelectedCategory, fetchNews, onAccountClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md p-4 flex justify-between items-center sticky top-0 z-20">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-gray-900 dark:text-[#FFFACD]">
        🗞 Daily News Express
      </h1>

      {/* Hamburger + Account */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onAccountClick}
          className="hidden md:block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          👤 Account
        </button>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-gray-800 dark:text-[#FFFACD] md:hidden"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Categories (Desktop) */}
      <div className="hidden md:flex space-x-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              fetchNews(cat, 1, true);
            }}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              selectedCategory === cat
                ? "bg-blue-600 text-white"
                : "bg-gray-200 dark:bg-gray-800 dark:text-[#FFFACD]"
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white dark:bg-gray-900 shadow-md flex flex-col items-center py-4 space-y-3 md:hidden">
          <button
            onClick={onAccountClick}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            👤 Account
          </button>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                fetchNews(cat, 1, true);
                setMenuOpen(false);
              }}
              className={`px-4 py-2 rounded-full font-semibold w-40 text-center transition ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-800 dark:text-[#FFFACD]"
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
