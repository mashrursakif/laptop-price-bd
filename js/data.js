(async function () {
	const data = await getData();

	const shuffledData = [...data];
	let currentIndex = shuffledData.length;

	while (currentIndex != 0) {
		let randomIndex = Math.floor(Math.random() * currentIndex);
		currentIndex--;

		[shuffledData[currentIndex], shuffledData[randomIndex]] = [
			shuffledData[randomIndex],
			shuffledData[currentIndex],
		];
	}

	loadListings(shuffledData, 0, 40);

	initSearch(data);
	// search(data);
})();

async function getData() {
	try {
		const res = await fetch(
			'https://raw.githubusercontent.com/mashrursakif/laptop-price-tracker/main/data/current_stock.csv',
		);
		if (typeof Papa === 'undefined') {
			throw new Error('PapaParse is not loaded');
		}

		const csvData = await res.text();
		const parsed = Papa.parse(csvData, {
			header: true,
			skipEmptyLines: true,
		});

		const data = parsed.data;
		return data;
	} catch (err) {
		console.log(err);
	}
}

function loadListings(displayData = data, start = 0, end = 40) {
	const container = document.querySelector('.listing-container');

	for (const item of displayData) {
		const content = `
				<a class="listing-link" href="/listings/${item.id}">
                    <div class="listing">
						<img src="${item.image_link}" />

						<div class="info">
							<h2 class="model">${item.brand} ${item.model}</h2>
							<p class="cpu">CPU: <b>${item.cpu}</b></p>
							<p class="ram">RAM: <b>${item.ram}</b></p>
							<p class="storage">Storage: <b>${item.storage}</b></p>
							<p class="retailer">Retailer: <b>${item.retailer_name}</b></p>
							<p class="price"><b>${item.price}</b></p>
						</div>
					</div
                </a>
            `;

		container.insertAdjacentHTML('beforeend', content);
	}
}

function resetListings() {
	const container = document.querySelector('.listing-container');
	container.innerHTML = '';
}

function initSearch(data) {
	const searchForm = document.querySelector('#search-form');
	// const searchButton = document.querySelector('#search-button');
	const searchInput = document.querySelector('#search-input');

	searchForm.addEventListener('submit', function (e) {
		e.preventDefault();

		search(data, searchInput.value.trim());
	});
}

function search(data, query) {
	const results = [];

	for (const item of data) {
		const specs = [
			item['brand'],
			item['model'],
			item['cpu'],
			item['gpu'],
			item['retailer_name'],
		]
			.join(' ')
			.toLowerCase();

		let match = true;
		for (const q of query.toLowerCase().split(' ')) {
			if (!specs.includes(q)) {
				match = false;
			}
		}
		if (match) {
			results.push(item);
		}
	}

	resetListings();
	loadListings(results);
}
