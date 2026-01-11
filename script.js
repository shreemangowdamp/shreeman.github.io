function toggleDetails(id, btn) {
  const el = document.getElementById(id);

  if (el.style.display === "none" || el.style.display === "") {
    el.style.display = "block";
    btn.innerText = "Show Less";
  } else {
    el.style.display = "none";
    btn.innerText = "Read More";
  }
}
