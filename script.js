const quotes = [
  "Start before you're ready.",
  "Small steps matter.",
  "Consistency beats motivation."
];

function newQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[random];
}