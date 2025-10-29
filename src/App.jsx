import { useState, useEffect, useRef } from "react";

function App() {
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("general");
  const [darkMode, setDarkMode] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const API_KEY = "0cf20379495b43b08216fe79ada64c35";
  const observer = useRef();

  const categories = [
    "general",
    "technology",
    "business",
    "sports",
    "health",
    "science",
    "entertainment",
  ];

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => {
    fetchNews(selectedCategory, 1, true);
  }, []);

  const fetchNews = async (
    categoryOrQuery = selectedCategory,
    pageNumber = 1,
    replace = false
  ) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://newsapi.org/v2/top-headlines?country=us&category=${categoryOrQuery}&q=${query}&pageSize=10&page=${pageNumber}&apiKey=${API_KEY}`
      );
      const data = await res.json();
      if (data.status === "ok") {
        if (replace) setArticles(data.articles);
        else setArticles((prev) => [...prev, ...data.articles]);
        setHasMore(data.articles.length > 0);
      } else setError("Something went wrong!");
    } catch {
      setError("Something went wrong!");
    }
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchNews(query, 1, true);
  };

  const lastArticleRef = (node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        setPage((prev) => prev + 1);
        fetchNews(selectedCategory, page + 1);
      }
    });
    if (node) observer.current.observe(node);
  };

  return (
    <div className="min-h-screen bg-sky-100 dark:bg-gray-900 text-black dark:text-[#FFFACD] transition-colors duration-500 relative">
      {/* 🌗 Toggle Button */}
      <div className="flex justify-center py-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 transition"
        >
          {darkMode ? "Switch to Light Mode 🌞" : "Switch to Dark Mode 🌙"}
        </button>
      </div>

      {/* 📰 Heading */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          backgroundColor: darkMode ? "#111827" : "#ffffff",
          paddingTop: "10px",
          paddingBottom: "10px",
          marginBottom: "10px",
        }}
      >
        <h1
          style={{
            color: darkMode ? "#E0E0E0" : "#000000",
            fontSize: "2.2rem",
            fontWeight: "900",
            letterSpacing: "2px",
            textAlign: "center",
            textTransform: "uppercase",
          }}
        >
          🗞 Daily News Express
        </h1>

        <p
          style={{
            color: darkMode ? "#E0E0E0" : "#444444",
            fontSize: "1rem",
            marginTop: "10px",
            fontWeight: "500",
          }}
        >
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
          })}{" "}
          | Bringing Truth to Light
        </p>
      </div>

      {/* 🔍 Search Bar */}
      <form onSubmit={handleSearch} className="flex justify-center mb-8">
        <div className="relative w-full max-w-2xl">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="🔍 Search articles, topics or keywords..."
            className="w-full py-4 pl-14 pr-6 text-lg rounded-2xl border border-gray-300 
              focus:border-blue-500 outline-none shadow-md focus:shadow-lg 
              transition-all duration-300 bg-white dark:bg-gray-800 
              dark:border-gray-700 dark:text-[#FFFACD] placeholder-gray-400"
          />
        </div>
      </form>

      {/* 🏷️ Categories */}
      <div className="sticky top-0 z-10 flex justify-center bg-white dark:bg-gray-900 shadow-md py-3 overflow-x-auto scrollbar-hide">
        <div className="flex space-x-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setPage(1);
                fetchNews(cat, 1, true);
              }}
              className={`px-5 py-2 rounded-full font-semibold transition-all duration-300
                ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 dark:bg-gray-800 dark:text-[#FFFACD] hover:bg-gray-300 dark:hover:bg-gray-700"
                }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* 📰 Articles */}
      <div className="grid md:grid-cols-2 gap-5 px-4 md:px-10">
        {articles.map((article, index) => (
          <div
            key={index}
            ref={index === articles.length - 1 ? lastArticleRef : null}
            className="border rounded-xl p-4 shadow-lg hover:shadow-xl 
              transform hover:scale-105 transition-all duration-300 
              bg-white dark:bg-gray-800 dark:border-gray-700"
          >
            {article.urlToImage && (
              <img
                src={article.urlToImage}
                alt={article.title}
                className="mb-4 w-full h-48 object-cover rounded-lg"
              />
            )}
            <h2 className="font-semibold text-xl mb-2 text-gray-900 dark:text-blue-400">
              {article.title}
            </h2>
            <p className="text-gray-700 dark:text-[#FFFACD]">
              {article.description}
            </p>
            <a
              href={article.url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 dark:text-blue-400 mt-3 inline-block hover:underline"
            >
              Read more →
            </a>
          </div>
        ))}
      </div>

      {loading && <p className="text-center mt-5">Loading...</p>}
      {error && <p className="text-red-500 text-center">{error}</p>}
    </div>
  );
}

export default App;
