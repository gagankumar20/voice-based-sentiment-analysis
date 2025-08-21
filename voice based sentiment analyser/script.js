function startSpeech() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-US";

  recognition.onstart = () => {
    document.getElementById("spokenText").textContent = "Listening...";
  };

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;
    document.getElementById("spokenText").textContent = "You said: " + text;
    analyzeSentiment(text);
  };

  recognition.onerror = (event) => {
    alert("Error: " + event.error);
  };

  recognition.start();
}

function analyzeSentiment(text) {
  text = text.toLowerCase();
  const positiveWords = ["good", "happy", "love", "great", "awesome", "excellent", "fantastic", "amazing"];
  const negativeWords = ["bad", "sad", "hate", "terrible", "awful", "poor", "worst", "angry"];

  let score = 0;

  positiveWords.forEach(word => {
    if (text.includes(word)) score++;
  });

  negativeWords.forEach(word => {
    if (text.includes(word)) score--;
  });

  let sentiment, emoji, className;
  if (score > 0) {
    sentiment = "Positive";
    emoji = "😊";
    className = "positive";
  } else if (score < 0) {
    sentiment = "Negative";
    emoji = "😠";
    className = "negative";
  } else {
    sentiment = "Neutral";
    emoji = "😐";
    className = "neutral";
  }
  const resultEl = document.getElementById("result");
  resultEl.innerHTML = `${emoji} Sentiment: <span class="${className}">${sentiment}</span>`;
}