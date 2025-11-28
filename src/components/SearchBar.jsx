function SearchBar({ searchTerm, onSearchChange, resultCount }) {
  return (
    <div className="search-section">
      <input
        type="text"
        placeholder="Search by name or roll number..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
      <p className="result-count">
        Found {resultCount} student{resultCount !== 1 ? 's' : ''}
      </p>
    </div>
  )
}

export default SearchBar
