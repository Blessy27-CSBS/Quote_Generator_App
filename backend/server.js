const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());

let lastQuotes = [];

const quotes = [
  { text: "Success usually comes to those who are too busy looking for it.", author: "Henry David Thoreau" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "Push yourself because no one else will.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Everything you want is on the other side of fear.", author: "George Addair" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "I have learned over the years that when one's mind is made up, this diminishes fear.", author: "Rosa Parks" },
  { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "Only a life lived for others is a life worthwhile.", author: "Albert Einstein" }
];

function getUniqueQuote() {
  let availableQuotes = quotes.filter(q => !lastQuotes.includes(q.text));
  
  if (availableQuotes.length === 0) {
    lastQuotes = [];
    availableQuotes = quotes;
  }
  
  const randomQuote = availableQuotes[Math.floor(Math.random() * availableQuotes.length)];
  lastQuotes.push(randomQuote.text);
  
  if (lastQuotes.length > 5) {
    lastQuotes.shift();
  }
  
  return `"${randomQuote.text}" — ${randomQuote.author}`;
}

app.get("/quote", async (req, res) => {
  try {
    const response = await axios.get("https://zenquotes.io/api/random", {
      timeout: 5000
    });
    
    const data = response.data[0];
    const quote = `"${data.q}" — ${data.a.replace(/,.*/, "")}`;
    
    res.json({ quote });
  } catch (error) {
    console.error("Error fetching from API:", error.message);
    const quote = getUniqueQuote();
    res.json({ quote });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});