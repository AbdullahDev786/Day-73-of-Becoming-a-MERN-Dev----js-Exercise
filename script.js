console.log("Script is working...")

let container = document.querySelector(".container")

const formattedViews = (views) => {
    if (views >= 1000000000) return (views / 1000000000).toFixed(1) + "B"
    if (views >= 1000000) return (views / 1000000).toFixed(1) + "M"
    if (views >= 1000) return (views / 1000).toFixed(1) + "K"
}

const formatTimeAgo = (months) => {
    if (months <= 12) return months + " months ago"
    if (months % 12 === 0) return Math.floor(months / 12) + " years ago"
    return Math.floor(months / 12) + " years " + (months % 12) + " months ago"
}

const CreateCard = (thumbnail, duration, title, channelName, views, monthsAgo) => {
    let card = document.createElement("div")
    card.className = "card"
    container.appendChild(card)

    let imgDurationDiv = document.createElement("div")
    imgDurationDiv.className = "imgDurationDiv"
    card.append(imgDurationDiv)

    let image = document.createElement("img")
    image.src = thumbnail
    image.alt = "Image not loaded or found"
    image.className = "thumbnail"
    imgDurationDiv.append(image)


    let length = document.createElement("p")
    length.className = "duration"
    length.innerText = duration
    imgDurationDiv.append(length)

    let infoDiv = document.createElement("div")
    infoDiv.className = "info"
    card.append(infoDiv)

    let name = document.createElement("p")
    name.className = "title"
    name.innerText = title
    infoDiv.append(name)

    let vidInfo = document.createElement("div")
    vidInfo.className = "vidInfo"
    infoDiv.append(vidInfo)

    let cName = document.createElement("p")
    cName.className = "ChannelName"
    cName.innerText = channelName
    vidInfo.append(cName)

    let viewers = document.createElement("p")
    viewers.className = "views"
    viewers.innerText = formattedViews(views) + " views"
    vidInfo.append(viewers)


    let months = document.createElement("p")
    months.className = "monthsOld"
    months.innerText = formatTimeAgo(monthsAgo)
    vidInfo.append(months)




}

// CreateCard("../bg.png","2:59:34","How Actually Websites Backend Works | Sigma Web Development Course - Tutorial #1","Code with Abdullah",35000,17)
CreateCard("../bg.png", "13:00", "First Video of my Channel -- Code with Abdullah","Code with Abdullah", "1300", "2")