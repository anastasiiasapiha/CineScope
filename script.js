const API_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMGJmOWM1NmVhYjFlZjhlYWJlYTNkZTBkMDdhYzY1MCIsIm5iZiI6MTc4NDcyMTE4NC41NjE5OTk4LCJzdWIiOiI2YTYwYWYyMGNiMmM1NGMyMmFjZWI4MzkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.mFrnCo7AqsltY2ZDCu_sBJ7gWavN0d4GQE21vj-yfTY";

const BASE_URL = "https://api.themoviedb.org/3";

const IMAGE_URL = "https://image.tmdb.org/t/p/w500";


const moviesContainer = document.getElementById("moviesContainer");

const searchInput = document.getElementById("searchInput");

const searchBtn = document.getElementById("searchBtn");



async function getMovies(){

    const response = await fetch(`${BASE_URL}/movie/popular`, {

        headers: {

            Authorization: `Bearer ${API_TOKEN}`

        }

    });


    const data = await response.json();


    displayMovies(data.results);

}



function displayMovies(movies){


    moviesContainer.innerHTML = "";


    movies.forEach(movie => {


        const movieCard = document.createElement("div");

        movieCard.classList.add("movie-card");



        movieCard.innerHTML = `

    <img 
    src="${IMAGE_URL + movie.poster_path}"
    alt="${movie.title}"
    >


    <div class="movie-info">

        <h3>
            ${movie.title}
        </h3>


        <div class="movie-meta">

            <span>
                ⭐ ${movie.vote_average.toFixed(1)}
            </span>


            <span>
                📅 ${movie.release_date?.slice(0,4)}
            </span>

        </div>


       <div class="card-buttons">

    <button onclick="openMovie(${movie.id})">

        Details

    </button>


    <button onclick="addFavorite(${movie.id})">

        ❤️

    </button>

</div>

    </div>

`;


        moviesContainer.appendChild(movieCard);


    });


}
async function searchMovies(query){


    const response = await fetch(

        `${BASE_URL}/search/movie?query=${query}`,

        {

            headers:{

                Authorization:`Bearer ${API_TOKEN}`

            }

        }

    );


    const data = await response.json();


    displayMovies(data.results);

}
getMovies();

searchBtn.addEventListener("click",()=>{


    const query = searchInput.value;


    if(query){

        searchMovies(query);

    }


});


searchInput.addEventListener("keypress",(e)=>{


    if(e.key==="Enter"){


        searchMovies(searchInput.value);


    }


});
function openMovie(id){

    window.location.href = `movie.html?id=${id}`;

}
function addFavorite(id){


    let favorites = JSON.parse(
        localStorage.getItem("favorites")
    ) || [];



    if(!favorites.includes(id)){


        favorites.push(id);


        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );


        alert("Added to Favorites ❤️");


    }


}
