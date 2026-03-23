import { useState } from "react";
import axios from "axios";
import "./QuoteFetcher.css";

function QuoteFetcher() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchQuote = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/posts/1"
      );

      setQuote(response.data);
    } catch (err) {
      setError("Something went wrong while fetching data!");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="container">
    <button className="button" onClick={fetchQuote}>
      Fetch Quote
    </button>

    {loading && <p className="loading">Loading...</p>}

    {error && <p className="error">{error}</p>}

    {quote && (
      <div className="quote-box">
        <h2>{quote.title}</h2>
        <p>{quote.body}</p>
      </div>
    )}
  </div>
);
}

export default QuoteFetcher;