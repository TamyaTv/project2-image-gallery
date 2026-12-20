// Search and filter the landmark cards on the home page.
document.addEventListener("DOMContentLoaded", () => {
  const search = document.querySelector("#landmark-search");
  const cards = Array.from(document.querySelectorAll(".landmark-card"));
  const status = document.querySelector("#landmark-results");

  if (!search || !status || cards.length === 0) return;

  search.addEventListener("input", () => {
    const query = search.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.querySelector(".card-title")?.textContent ?? "";
      const matches = title.toLocaleLowerCase().includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    status.textContent = query
      ? `Showing ${visibleCount} of ${cards.length} landmarks.`
      : `Showing all ${cards.length} landmarks.`;
  });
});
