// Keep the footer year current
document.getElementById("year").textContent = new Date().getFullYear();

// Open the Privacy Policy or Disclaimer when its link is used
function openFromHash() {
  const target = document.getElementById(location.hash.slice(1));
  if (target && target.tagName === "DETAILS") {
    target.open = true;
    target.scrollIntoView();
  }
}
window.addEventListener("hashchange", openFromHash);
openFromHash();
