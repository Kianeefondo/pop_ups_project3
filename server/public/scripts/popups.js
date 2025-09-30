const renderGifts = async () => {
    
    const response = await fetch('/popups')
    const data = await response.json()

    const mainContent = document.getElementById('main-content')

    if (data) {

        data.map(popup => {
            const card = document.createElement('div')
            card.classList.add('card')

            const topContainer = document.createElement('div')
            topContainer.classList.add('top-container')

            const bottomContainer = document.createElement('div')
            bottomContainer.classList.add('bottom-container')

            topContainer.style.backgroundImage = `url(${popup.image})`

            const name = document.createElement('h3')
            name.textContent = popup.name
            bottomContainer.appendChild(name)

            const time = document.createElement('p')
            time.textContent = 'Time: ' + popup.time
            bottomContainer.appendChild(time)

            const niche = document.createElement('p')
            niche.textContent = 'Niche: ' + popup.niche
            bottomContainer.appendChild(niche)

            const link = document.createElement('a')
            link.textContent = 'Read More >'
            link.setAttribute('role', 'button')
            link.href = `/popups/${popup.id}`
            bottomContainer.appendChild(link)

            card.appendChild(topContainer)
            card.appendChild(bottomContainer) 
            mainContent.appendChild(card)
        })
    }
    else {
        const message = document.createElement('h2')
        message.textContent = 'No Gifts Available 😞'
        mainContent.appendChild(message)
    }
}

const requestedUrl = window.location.href.split('/').pop()

if (requestedUrl) {
    window.location.href = '../404.html';
} else {
    renderGifts();
}