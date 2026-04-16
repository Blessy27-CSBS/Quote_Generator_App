import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(false);

  const getQuote = () => {
    setLoading(true);
    axios.get("http://localhost:5000/quote")
      .then(res => {
        setQuote(res.data.quote);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <div className="app-container">
      <div className="quote-card">
        <div className="header">
          <h1 className="title">✨ Quote of the Day ✨</h1>
          <p className="subtitle">Get inspired with daily quotes</p>
        </div>

        <div className="quote-section">
          <div className="quote-display">
            {quote ? (
              <p className="quote-text">
                <span className="quote-mark">"</span>
                {quote}
                <span className="quote-mark">"</span>
              </p>
            ) : (
              <p className="quote-placeholder">Click the button to generate a quote</p>
            )}
          </div>
        </div>

        <button 
          className="btn-generate" 
          onClick={getQuote}
          disabled={loading}
        >
          {loading ? "Loading..." : "Generate Quote"}
        </button>
      </div>
    </div>
  );
}

export default App;