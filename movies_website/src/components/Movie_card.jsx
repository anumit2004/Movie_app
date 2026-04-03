import React from 'react'

const Movie_card = ({
    movie :{title,release_date,vote_average,poster_path,original_language}}) => {
  return (
    <div className='movie-card'>
        <img src ={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : '/no-movie.png'}
        alt={title} />

        <div className='name text-lg'>{title}</div>
        <div className='content'> 
            <div className='rating'>
                <img src ='./star.svg' alt='star' />
                <span >{vote_average ? vote_average.toFixed(1):'N/A'}</span>
                <span> • </span>
                <div className='lang'>{original_language}</div>
                <span> • </span>
                <div className='year'>{release_date ? release_date.split('-')[0]:'N/A'}</div>
                 </div>
             </div>
      
    </div>
  )
}

export default Movie_card
