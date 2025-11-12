// Go Back Button
document.getElementById("goBackBtn").addEventListener("click", () => {
  window.history.back();
});

// Telegram Click with Welcome message
document.getElementById("telegramLink").addEventListener("click", () => {
  alert("👋 Welcome! Thanks for reaching out on Telegram!");
  window.open("https://t.me/netsi145", "_blank");
});

// GitHub Click with Welcome message
document.getElementById("githubLink").addEventListener("click", () => {
  alert("👋 Welcome! Thanks for checking out my GitHub!");
  window.open("https://github.com/netsina", "_blank");
});

// Email and Phone Welcome message
document
  .querySelectorAll("a[href^='mailto'], a[href^='tel']")
  .forEach((link) => {
    link.addEventListener("click", () => {
      alert("👋 Welcome! Thanks for contacting Netsanet Endale!");
    });
  });
