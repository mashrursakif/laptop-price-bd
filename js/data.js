(async () => {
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

		console.log(data);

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

		const displayData = shuffledData.slice(0, 40);

		const container = document.querySelector('.listing-container');

		for (const item of displayData) {
			const content = `
				<a class="listing-link" href="/listings/${item.id}">
                    <div class="listing">
						<img src="${item.image_link}" />

						<div class="info">
							<h2 class="model">${item.model}</h2>
							<p class="cpu">CPU: <b>${item.cpu}</b></p>
							<p class="ram">RAM: <b>${item.ram}</b></p>
							<p class="storage">Storage: <b>${item.storage}</b></p>
							<p class="retailer">Retailer: <b>${item.retailer_name.charAt(0).toUpperCase() + item.retailer_name.slice(1)}</b></p>
							<p class="price"><b>${item.price}</b></p>
						</div>
					</div
                </a>
            `;

			container.insertAdjacentHTML('beforeend', content);
		}
	} catch (err) {
		console.log(err);
	}
})();
