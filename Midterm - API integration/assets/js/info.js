    function capitalize(str) {
      if (!str) return "";
      return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }

    async function loadItemDetail() {
      const detailContainer = document.getElementById("detailContainer");

      const urlParams = new URLSearchParams(window.location.search);
      const itemId = urlParams.get("id");

      if (!itemId) {
        detailContainer.innerHTML = `<div class="alert alert-warning text-center">No item specified in the URL.</div>`;
        return;
      }

      try {
        const response = await fetch(`https://api.hyrule-compendium.com/v3/compendium/entry/${encodeURIComponent(itemId)}`);

        if (!response.ok) {
          throw new Error("Item not found");
        }

        const result = await response.json();
        const item = result.data;

        document.title = `${capitalize(item.name)} - Hyrule Compendium`;

        detailContainer.innerHTML = `
          <div class="col-12 col-md-8 col-lg-6">
            <div class="card shadow-sm">
              <img src="${item.image}" class="card-img-top p-4 pb-2 bg-white object-fit-contain" style="max-height: 350px;" alt="${item.name}" />
              <div class="card-body p-4">
                <h2 class="card-title mb-3">${capitalize(item.name)}</h2>
                <p class="card-text text-secondary">${item.description || "No description available."}</p>

                <hr class="my-4" />

                ${item.common_locations && item.common_locations.length > 0 ? `
                  <div class="mb-3">
                    <strong>Common Locations:</strong>
                    <ul class="mt-1 mb-0">
                      ${item.common_locations.map(loc => `<li>${capitalize(loc)}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}

                ${item.drops && item.drops.length > 0 ? `
                  <div class="mb-3">
                    <strong>Drops:</strong>
                    <ul class="mt-1 mb-0">
                      ${item.drops.map(drop => `<li>${capitalize(drop)}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}

                ${item.properties ? `
                  <div class="mb-3">
                    <strong>Properties:</strong>
                    <ul class="mt-1 mb-0">
                      ${item.properties.attack ? `<li>Attack: ${item.properties.attack}</li>` : ''}
                      ${item.properties.defense ? `<li>Defense: ${item.properties.defense}</li>` : ''}
                    </ul>
                  </div>
                ` : ''}

              </div>
            </div>
          </div>
        `;
      } catch (error) {
        detailContainer.innerHTML = `
          <div class="col-12 col-md-6 text-center">
            <div class="alert alert-danger">
              Failed to load item entry. ${error.message}
            </div>
          </div>
        `;
      }
    }

    loadItemDetail();