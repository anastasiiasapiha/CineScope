const API_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMGJmOWM1NmVhYjFlZjhlYWJlYTNkZTBkMDdhYzY1MCIsIm5iZiI6MTc4NDcyMTE4NC41NjE5OTk4LCJzdWIiOiI2YTYwYWYyMGNiMmM1NGMyMmFjZWI4MzkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.mFrnCo7AqsltY2ZDCu_sBJ7gWavN0d4GQE21vj-yfTY";


const BASE_URL = "https://api.themoviedb.org/3";


const IMAGE_URL = "https://image.tmdb.org/t/p/w500";



const favoritesContainer = document.getElementById("favorites");



let favorites = JSON.parse(

    localStorage.getItem("favorites")

) || [];





async function getFavoriteMovies(){


    favoritesContainer.innerHTML = "";



    if(favorites.length === 0){


        favoritesContainer.innerHTML = `

        <h3>
        No favorites yet ❤️
        </h3>

        `;


        return;

    }




    for(let id of favorites){


        const response = await fetch(

            `${BASE_URL}/movie/${id}`,

            {

                headers:{

                    Authorization:`Bearer ${API_TOKEN}`

                }

            }

        );



        const movie = await response.json();



        createMovieCard(movie);


    }


}





function createMovieCard(movie){


    const card = document.createElement("div");


    card.classList.add("movie-card");



    card.innerHTML = `


        <img

        src="${IMAGE_URL + movie.poster_path}"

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
                📅 ${movie.release_date.slice(0,4)}
                </span>


            </div>



            <button onclick="removeFavorite(${movie.id})">

            ❌ Remove

            </button>



        </div>


    `;



    favoritesContainer.appendChild(card);


}





function removeFavorite(id){


    favorites = favorites.filter(

        movieId => movieId !== id

    );



    localStorage.setItem(

        "favorites",

        JSON.stringify(favorites)

    );



    location.reload();


}





getFavoriteMovies();