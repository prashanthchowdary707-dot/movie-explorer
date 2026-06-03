const moviesContainer = document.getElementById("moviesContainer");
const searchInput = document.getElementById("searchInput");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");

let currentPage = 1;
let currentSearch = "";


// FETCH TRENDING MOVIES

async function getTrendingMovies(){

  const response = await fetch(
    `${BASE_URL}/trending/movie/day?api_key=${API_KEY}&page=${currentPage}`
  );

  const data = await response.json();

  showMovies(data.results);
}


// SHOW MOVIES

function showMovies(movies){

  moviesContainer.innerHTML = "";

  movies.forEach(movie => {

    const movieDiv = document.createElement("div");

    movieDiv.classList.add("movie-card");

    movieDiv.innerHTML = `
      <img src="${IMAGE_URL + movie.poster_path}" alt="">

      <div class="movie-info">

        <h3>${movie.title}</h3>

        <p>⭐ ${movie.vote_average}</p>

        <p>${movie.release_date}</p>

        <button onclick='addToWatchlist(${JSON.stringify(movie)})'>
          Add to Watchlist
        </button>

      </div>
    `;

    moviesContainer.appendChild(movieDiv);

  });

}


// SEARCH MOVIES

async function searchMovies(query){

  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&page=${currentPage}`
  );

  const data = await response.json();

  showMovies(data.results);
}


// DEBOUNCING

let timer;

searchInput.addEventListener("input", () => {

  clearTimeout(timer);

  timer = setTimeout(() => {

    currentSearch = searchInput.value;

    if(currentSearch === ""){
      getTrendingMovies();
    }else{
      searchMovies(currentSearch);
    }

  }, 500);

});


// PAGINATION

nextBtn.addEventListener("click", () => {

  currentPage++;

  pageNumber.innerText = currentPage;

  if(currentSearch === ""){
    getTrendingMovies();
  }else{
    searchMovies(currentSearch);
  }

});


prevBtn.addEventListener("click", () => {

  if(currentPage > 1){

    currentPage--;

    pageNumber.innerText = currentPage;

    if(currentSearch === ""){
      getTrendingMovies();
    }else{
      searchMovies(currentSearch);
    }

  }

});


// WATCHLIST

function addToWatchlist(movie){

  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

  watchlist.push(movie);

  localStorage.setItem("watchlist", JSON.stringify(watchlist));

  alert("Movie Added!");
}


// CATEGORY FILTERS

async function getActionMovies(){

  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`
  );

  const data = await response.json();

  showMovies(data.results);

}


async function getComedyMovies(){

  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35`
  );

  const data = await response.json();

  showMovies(data.results);

}


// INITIAL LOAD

getTrendingMovies();