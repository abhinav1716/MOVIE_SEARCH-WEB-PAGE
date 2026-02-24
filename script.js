const API_KEY = "f5863b14ff0b319da93ce00537f90ea5";
const BASE_URL = "https://api.themoviedb.org/3/search/movie";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

async function searchMovies() {
    const query = document.getElementById("searchInput").value;

    if (query === "") {
        alert("Please enter a movie name");
        return;
    }

    const response = await fetch(
        `${BASE_URL}?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
    );

    const data = await response.json();

    displayMovies(data.results);
}

function displayMovies(movies) {
    const movieContainer = document.getElementById("movies");
    movieContainer.innerHTML = "";

    if (!movies || movies.length === 0) {
        movieContainer.innerHTML = "<h2>No movies found</h2>";
        return;
    }

    movies.forEach(movie => {
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `
            <img src="${movie.poster_path ? IMG_URL + movie.poster_path : 'noimage.png'}" 
                 alt="${movie.title}">
            <h3>${movie.title}</h3>
            <p>Release: ${movie.release_date || "N/A"}</p>
            <p>⭐ Rating: ${movie.vote_average}</p>
        `;

        movieContainer.appendChild(movieCard);
    });
}