const SearchBar = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Search..."
      value={value}
      onChange={onChange}
      className="
        w-full
        border
        p-3
        rounded-xl
        mb-6
      "
    />
  );
};

export default SearchBar;