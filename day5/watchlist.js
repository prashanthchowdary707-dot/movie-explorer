const watchlistContainer = document.getElementById("watchlistContainer");

let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

displayWatchlist();

function displayWatchlist(){

  watchlistContainer.innerHTML = "";

  watchlist.forEach((movie,index) => {

    const movieDiv = document.createElement("div");

    movieDiv.classList.add("movie-card");

    movieDiv.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}">

      <div class="movie-info">

        <h3>${movie.title}</h3>

        <button onclick="removeMovie(${index})">
          Remove
        </button>

      </div>
    `;

    watchlistContainer.appendChild(movieDiv);

  });

}


function removeMovie(index){

  watchlist.splice(index,1);

  localStorage.setItem("watchlist", JSON.stringify(watchlist));

  displayWatchlist();

}