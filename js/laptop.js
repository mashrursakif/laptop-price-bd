(async function () {
	const params = new URLSearchParams(window.location.search);
	const modelID = params.get('id');

	const allModels = await getModels();

	let laptop = null;
	for (const model of allModels) {
		if (model.id == modelID) {
			laptop = model;
			break;
		}
	}

	const container = document.querySelector('#laptop-container .main');

	let mainContent = `
		<h1 class="mb-20 mt-12" id="model-name">Laptop model not found</h1>
        <a href="/listings.html>Go back to listings</a>
    `;

	if (!laptop) {
		console.error('Laptop model not found');
		container.innerHTML = mainContent;
		return;
	}

	mainContent = `
        <img src="https://www.startech.com.bd/image/cache/catalog/laptop/lenovo/legion-5-15agp11/legion-5-15agp11-01-500x500.webp">

        <div class="info">
            <h1 class="mb-20" id="model-name">${laptop.model}</h1>
            <p class="cpu">CPU: <b>${laptop.cpu}</b></p>
            <p class="gpu">GPU: <b>${laptop.gpu}</b></p>
            <p class="ram">RAM: <b>${laptop.ram}</b></p>
            <p class="storage">Storage: <b>${laptop.storage}</b></p>
            <p class="retailer">Screen Size: <b>${laptop.screen_size}</b></p>
        </div>
    `;
	container.innerHTML = mainContent;

	const specTable = document.querySelector('#laptop-container .spec-table');
	const specContent = `
        <tbody>
            <tr>
            <th>CPU</th>
            <td>${laptop.cpu}</td>
            </tr>
            <tr>
            <th>RAM</th>
            <td>${laptop.ram}</td>
            </tr>
            <tr>
            <th>Storage</th>
            <td>${laptop.storage}</td>
            </tr>
            <tr>
            <th>GPU</th>
            <td>${laptop.gpu}</td>
            </tr>
            <tr>
            <th>GPU Memory</th>
            <td>${laptop.gpu_memory}</td>
            </tr>
            <tr>
            <th>Screen Size</th>
            <td>${laptop.screen_size}</td>
            </tr>
            <tr>
            <th>Resolution</th>
            <td>${laptop.resolution}</td>
            </tr>
            <tr>
            <th>Refresh Rate</th>
            <td>${laptop.refresh_rate}</td>
            </tr>
            <tr>
            <th>Battery Capacity</th>
            <td>${laptop.battery_capacity}</td>
            </tr>
        </tbody>
    `;
	specTable.innerHTML = specContent;

	const allHistory = await getPricingHistory();

	const history = [];
	for (const entry of allHistory) {
		if (entry.id == modelID) {
			history.push(entry);
		}
	}
	console.log(history);

	const retailers = [];
	const offerIndices = [];
	for (let i = history.length - 1; i >= 0; i--) {
		if (!retailers.includes(history[i].retailer_name)) {
			retailers.push(history[i].retailer_name);
			offerIndices.push(i);
		}
	}

	const retailersContainer = document.querySelector(
		'#laptop-container .retailer-links',
	);
	let retailerContent = ``;
	for (let i = 0; i < retailers.length; i++) {
		const offerData = history[offerIndices[i]];
		retailerContent += `
            <a href=${offerData.retailer_link} target="_blank" rel="noopener noreferrer">
                <div class="retailer-offer">
                    <img src="images/${retailers[i]}_logo.webp">
                    <p>Price: <b>${offerData.price}</b></p>
                </div>
            </a>
        `;
	}

	retailersContainer.innerHTML = retailerContent;
})();

async function getModels() {
	try {
		const res = await fetch(
			'https://raw.githubusercontent.com/mashrursakif/laptop-price-tracker/main/data/models.csv',
		);

		if (Papa == undefined) {
			throw new Error('PapaParse is not loaded');
		}
		const csvData = await res.text();
		const parsed = Papa.parse(csvData, {
			header: true,
			skipEmptyLines: true,
		});

		const models = parsed.data;
		return models;
	} catch (err) {
		console.log(err);
	}
}

async function getPricingHistory() {
	try {
		const res = await fetch(
			'https://raw.githubusercontent.com/mashrursakif/laptop-price-tracker/main/data/price_history.csv',
		);

		if (Papa == undefined) {
			throw new Error('PapaParse is not loaded');
		}
		const csvData = await res.text();
		const parsed = Papa.parse(csvData, {
			header: true,
			skipEmptyLines: true,
		});

		const history = parsed.data;
		return history;
	} catch (err) {
		console.log(err);
	}
}
