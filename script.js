function checkURL() {
  const url = document.getElementById("urlInput").value.toLowerCase();
  const result = document.getElementById("result");

  let score = 0;

  // Rule 1: URL length
  if (url.length > 75) score++;

  // Rule 2: Suspicious keywords
  const keywords = ["login", "verify", "free", "secure", "account"];
  keywords.forEach(word => {
    if (url.includes(word)) score++;
  });

  // Rule 3: HTTP instead of HTTPS
  if (url.startsWith("http://")) score++;

  // Final decision
  if (score <= 1) {
    result.innerText = "✅ Safe Link";
    result.style.color = "green";
  } else if (score <= 3) {
    result.innerText = "⚠️ Suspicious Link";
    result.style.color = "orange";
  } else {
    result.innerText = "❌ Dangerous Link";
    result.style.color = "red";
  }
}