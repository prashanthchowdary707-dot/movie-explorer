let moviesDiv = document.getElementById("movies")
let searchInput = document.getElementById("search")

let prevBtn = document.getElementById("prevBtn")
let nextBtn = document.getElementById("nextBtn")

let allMovies = []

let currentPage = 1
let moviesPerPage = 8

async function getMovies(){

    let response = await fetch("https://api.tvmaze.com/search/shows?q=all")

    let data = await response.json()

    allMovies = data.map(function(item){
        return item.show
    })

    displayMovies()
}

getMovies()

function displayMovies(){

    moviesDiv.innerHTML = ""

    let start = (currentPage - 1) * moviesPerPage
    let end = start + moviesPerPage

    let paginatedMovies = allMovies.slice(start, end)

    paginatedMovies.forEach(function(movie){

        let div = document.createElement("div")

        div.className = "card"

        div.innerHTML = `
            <img src="${movie.image?.medium}">
            <h3>${movie.name}</h3>
            <p>${movie.genres}</p>
        `

        moviesDiv.appendChild(div)
    })
}

//Next Button
nextBtn.addEventListener("click", function(){

    if(currentPage * moviesPerPage < allMovies.length){
        currentPage++
        displayMovies()
    }

})

// Prev Button
prevBtn.addEventListener("click", function(){

    if(currentPage > 1){
        currentPage--
        displayMovies()
    }

})

// Search 
searchInput.addEventListener("input", function(){

    let value = searchInput.value.toLowerCase()

    let filteredMovies = allMovies.filter(function(movie){

        return movie.name.toLowerCase().includes(value)

    })

    moviesDiv.innerHTML = ""

    filteredMovies.forEach(function(movie){

        let div = document.createElement("div")

        div.className = "card"

        div.innerHTML = `
            <img src="${movie.image?.medium}">
            <h3>${movie.name}</h3>
            <p>${movie.genres}</p>
        `

        moviesDiv.appendChild(div)

    })

})