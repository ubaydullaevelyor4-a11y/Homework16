document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("name-input");
  const button = document.getElementById("submit-button");
  const result = document.getElementById("result");

  button.addEventListener("click", async () => {
    const name = input.value.trim();

    if (!name) {
      result.textContent = "Нету имени введи своё имя!";
      return;
    }

    result.textContent = "Loading...";

    try {
      const res = await fetch(
        `https://api.nationalize.io/?name=${encodeURIComponent(name)}`
      );

      if (!res.ok) throw new Error("Request failed");

      const data = await res.json();
      const country = data.country || [];

      if (country.length === 0) {
        result.textContent = "Error text";
        return;
      }

      result.innerHTML = `
        <ul>
          ${country
            .map(({ country_id, probability }) => {
              const code = country_id.toLowerCase();
              return `
                <li>
                  <img src="https://flagcdn.com/w40/${code}.png" width="30" alt="${country_id}">
                  ${country_id} (${(probability * 100).toFixed(2)}%)
                </li>
              `;
            })
            .join("")}
        </ul>
      `;
    } catch (err) {
      console.error(err);
      result.textContent = "Error code";
    }
  });
});
