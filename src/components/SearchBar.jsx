export default function SearchBar({ search, setSearch }) {
    return (
      <input
        type="text"
        placeholder="Search patients by name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding:'8px', width:'80%', margin:'20px auto', display:'block' }}
      />
    );
  }
  