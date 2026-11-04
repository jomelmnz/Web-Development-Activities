const elCardsContainer = document.getElementById("cardsContainer");
      const elPageTitle = document.getElementById("pageTitle");
      var inSearchInput = document.getElementById("searchInput")

      function capitalize(str) {
        if (!str) return "";
        return str.charAt(0).toUpperCase() + str.slice(1);
      }

      function createCardHTML(item) {
        const name = capitalize(item.name);
        const description = item.description ? item.description.slice(0, 50) + "..." : "";

        return `
        <a href="view.html?id=${item.id}" class="text-decoration-none text-dark">
          <div class="card h-100" style="width: 13rem; cursor: pointer;">
            <img src="${item.image}" class="card-img-top" alt="${name}" />
            <div class="card-body p-3">
              <h6 class="card-title">${name}</h6>
            
              <p class="card-text small text-muted">${description}</p>
            </div>
          </div>
        </a>
      `;
      }

      async function loadCategory(category, titleText) {
        elPageTitle.textContent = titleText;
        elCardsContainer.innerHTML = '<p class="w-100 text-center my-5">Loading...</p>';

        try {
          const response = await fetch(`https://api.hyrule-compendium.com/v3/compendium/category/${category}`);
          const result = await response.json();
          const items = result.data;

          elCardsContainer.innerHTML = "";
          for (const item of items) {
            elCardsContainer.innerHTML += createCardHTML(item);
          }
        } catch (error) {
          elCardsContainer.innerHTML = '<p class="w-100 text-center my-5 text-danger">Failed to load category.</p>';
        }
      }

      function changeCategory(category, titleText, event) {
        event.preventDefault();
        elPageTitle.textContent = titleText;

        const allLinks = document.querySelectorAll(".menu-link");
        allLinks.forEach(link => link.classList.remove("active"));
        event.currentTarget.classList.add("active");

        inSearchInput.value = "";

        loadCategory(category, titleText);
      }

      async function getCompendiumEntry() {
        const query = inSearchInput.value.trim().toLowerCase();

        if (!query) {
          alert("Please enter an item name to search.");
          return;
        }
        document.querySelectorAll(".menu-link").forEach(link => link.classList.remove("active"));
        elPageTitle.textContent = `Search Results for "${inSearchInput.value}"`;
        elCardsContainer.innerHTML = '<p class="w-100 text-center my-5">Searching Hyrule...</p>';

        try {
          const response = await fetch(`https://api.hyrule-compendium.com/v3/compendium/entry/${encodeURIComponent(query)}`);

          if (!response.ok) {
            throw new Error("Item not found");
          }

          const result = await response.json();
          const item = result.data;

          elCardsContainer.innerHTML = "";
          elCardsContainer.innerHTML += createCardHTML(item);

        } catch (error) {
          elCardsContainer.innerHTML = `<p class="w-100 text-center my-5 text-muted">No compendium entry found for "${inSearchInput.value}".</p>`;
        }
      }

      inSearchInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
          getCompendiumEntry();
        }
      });

      loadCategory("creatures", "Creatures");