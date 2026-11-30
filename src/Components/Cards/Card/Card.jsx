import React from 'react'
import './Card.css'

const Card = ({ movie, onSelect }) => {
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'

  return (
    
    <button
      className='card-container'
      type='button'
      onClick={() => onSelect(movie)}
      aria-label={`View details for ${movie.Title}`}
    >
      {hasPoster ? (
        <img
          className='card-poster'
          src={movie.Poster}
          alt={`${movie.Title} poster`}
          loading='lazy'
        />
      ) : (
        <span className='card-poster card-poster-placeholder'>
          No poster available
        </span>
      )}
      <span className='card'>
        <span className='card-title'>{movie.Title}</span>
        <span className='card-subtitle'>{movie.Year} &middot; {movie.Type}</span>
      </span>
    </button>
  )
}

export default Card