const renderGift = async () => {
	const requestedID = parseInt(window.location.href.split('/').pop());
	const response = await fetch('/popups');
	const data = await response.json();

	const giftContent = document.getElementById('gift-content');
	let popup;

	if (data) {
		popup = data.find(p => p.id === requestedID);
	}

	if (popup) {
		document.getElementById('image').src = popup.image
		document.getElementById('name').textContent = popup.name
		document.getElementById('submittedBy').textContent = 'Organizer: ' + popup.organizer
		document.getElementById('pricePoint').textContent = 'Time: ' + popup.time
		document.getElementById('audience').textContent = 'Niche: ' + popup.niche
		document.getElementById('description').textContent = popup.description
		document.title = `PopUps - ${popup.name}`
	} else {
		const message = document.createElement('h2');
		message.textContent = 'No Popups Available 😞';
		giftContent.appendChild(message);
	}
}

renderGift();