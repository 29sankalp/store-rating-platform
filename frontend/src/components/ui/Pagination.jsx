const Pagination = ({
  currentPage,
  totalPages,
  setCurrentPage,
}) => {
  return (
    <div className="flex justify-center items-center gap-5 mt-10">

      <button
        disabled={currentPage === 1}
        onClick={() =>
          setCurrentPage(currentPage - 1)
        }
        className="
          bg-gray-500
          text-white
          px-5
          py-2
          rounded
          disabled:opacity-50
        "
      >
        Prev
      </button>

      <h2>
        Page {currentPage} of {totalPages}
      </h2>

      <button
        disabled={currentPage === totalPages}
        onClick={() =>
          setCurrentPage(currentPage + 1)
        }
        className="
          bg-gray-500
          text-white
          px-5
          py-2
          rounded
          disabled:opacity-50
        "
      >
        Next
      </button>

    </div>
  );
};

export default Pagination;