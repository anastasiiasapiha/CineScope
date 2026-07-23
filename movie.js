const API_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMGJmOWM1NmVhYjFlZjhlYWJlYTNkZTBkMDdhYzY1MCIsIm5iZiI6MTc4NDcyMTE4NC41NjE5OTk4LCJzdWIiOiI2YTYwYWYyMGNiMmM1NGMyMmFjZWI4MzkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.mFrnCo7AqsltY2ZDCu_sBJ7gWavN0d4GQE21vj-yfTY";

const BASE_URL = "https://api.themoviedb.org/3";


const IMAGE_URL = "https://image.tmdb.org/t/p/w500";


const movieDetails = document.getElementById("movieDetails");



const urlParams = new URLSearchParams(
    window.location.search
);


const movieId = urlParams.get("id");



let trailerKey = "";




// film data

async function getMovieDetails(){


    const response = await fetch(

        `${BASE_URL}/movie/${movieId}`,

        {

            headers:{

                Authorization:`Bearer ${API_TOKEN}`

            }

        }

    );


    const movie = await response.json();




    // получаем видео

    const videoResponse = await fetch(

        `${BASE_URL}/movie/${movieId}/videos`,

        {

            headers:{

                Authorization:`Bearer ${API_TOKEN}`

            }

        }

    );



    const videos = await videoResponse.json();




    const trailer = videos.results.find(video =>

        video.type === "Trailer" &&

        video.site === "YouTube"

    );



    if(trailer){

        trailerKey = trailer.key;

    }



    displayMovie(movie);


}





function displayMovie(movie){


    movieDetails.innerHTML = `



    <img 

    src="${IMAGE_URL + movie.poster_path}"

    alt="${movie.title}"

    >




    <div class="movie-content">



        <h1>

        ${movie.title}

        </h1>




        <div class="movie-meta">


            <span>
            ⭐ ${movie.vote_average.toFixed(1)}
            </span>


            <span>
            📅 ${movie.release_date.slice(0,4)}
            </span>


            <span>
            ⏱ ${movie.runtime} min
            </span>



        </div>





        <p>

        ${movie.overview}

        </p>




        <h3>
        Genres
        </h3>



        <p>

        ${movie.genres
        .map(genre=>genre.name)
        .join(", ")}

        </p>




        ${
            trailerKey ?

            `<button onclick="openTrailer()">
                ▶ Watch Trailer
            </button>`

            :

            ""

        }



    </div>


    `;


}





function openTrailer(){


    window.open(

        `https://www.youtube.com/watch?v=${trailerKey}`,

        "_blank"

    );


}



getMovieDetails();
