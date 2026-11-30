import React from 'react'
import './MovieDetails.css'

const formatValue = (value) => {
  if (value === 'N/A' || value == null || value === '') {
    return 'Not available'
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === 'object' && item !== null) {
          return `${item.Source}: ${item.Value}`
        }
        return item
      })
      .join(', ')
  }

  return String(value)
}

const MovieDetails = ({ movie, loading, error, onBack }) => {
  const excludedFields = ['Response', 'Poster', 'Title', 'Plot']
  const fields = movie
    ? Object.entries(movie).filter(([key]) => !excludedFields.includes(key))
    : []

  return (
    <main className='movie-details'>
      <button className='movie-details-back' type='button' onClick={onBack}>
        ← Back
      </button>

      {loading && <p role='status'>Loading movie details...</p>}
      {error && <p role='alert'>{error}</p>}

      {movie && (
        <article className='movie-details-content'>
          {movie.Poster && movie.Poster !== 'N/A' ? (
            <img
              className='movie-details-poster'
              src={movie.Poster}
              alt={`${movie.Title} poster`}
            />
          ) : (
            <div className='movie-details-poster movie-details-poster-placeholder'>
              No poster available
            </div>
          )}

          <div className='movie-details-info'>
            <h1>{movie.Title}</h1>
            <p className='movie-details-plot'>
              {formatValue(movie.Plot)}
            </p>

            <dl className='movie-details-fields'>
              {fields.map(([key, value]) => (
                <div className='movie-details-field' key={key}>
                  <dt>{key.replace(/([A-Z])/g, ' $1')}</dt>
                  <dd>{formatValue(value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      )}
    </main>
  )
}

export default MovieDetails