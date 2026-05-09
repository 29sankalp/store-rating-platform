import { useEffect, useState } from "react";
import API from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";

function StoreList() {

  const [stores, setStores] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const [selectedRatings, setSelectedRatings] = useState({});

  const [totalPages, setTotalPages] = useState(1);


  const fetchStores = async () => {

    try {

      setLoading(true);

      const res = await API.get(
        `/store/all?search=${search}&page=${page}&limit=5`
      );

      setStores(res.data.stores);

      setTotalPages(res.data.totalPages);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchStores();
  }, [search, page]);

  

  const handleRating = async (
  storeId,
  rating,
  existingRating
) => {

  try {

  

    if (existingRating) {

      await API.put(
        `/rating/update/${storeId}`,
        {
          rating: Number(rating),
        }
      );

      alert("Rating updated successfully");

    }


    else {

      await API.post(
        "/rating/submit",
        {
          storeId,
          rating: Number(rating),
        }
      );

      alert("Rating submitted successfully");

    }


    fetchStores();

  } catch (error) {

    console.log(error);

    alert(
      error.response?.data?.message
    );

  }
};

  return (

  <DashboardLayout role="NORMAL_USER">

    <div className="space-y-8">

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        <div>

          <h1 className="
            text-4xl
            font-black
            text-gray-900
            tracking-tight
          ">
            Store Listings
          </h1>

          <p className="
            text-gray-500
            mt-2
          ">
            Browse stores and submit ratings
          </p>

        </div>

      </div>

      {/* SEARCH */}

      <div className="
        bg-white
        rounded-3xl
        border
        border-gray-100
        shadow-sm
        p-5
      ">

        <input
          type="text"
          placeholder="Search stores..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="
            w-full
            bg-gray-50
            border
            border-gray-200
            rounded-2xl
            px-5
            py-4
            outline-none
            text-gray-800
            focus:ring-4
            focus:ring-blue-100
            focus:border-blue-500
            transition
          "
        />

      </div>

      {/* LOADING */}

      {loading ? (

        <div className="
          bg-white
          rounded-3xl
          p-10
          text-center
          shadow-sm
        ">

          <p className="
            text-xl
            font-semibold
            text-gray-600
          ">
            Loading stores...
          </p>

        </div>

      ) : stores.length === 0 ? (

        <div className="
          bg-white
          rounded-3xl
          p-10
          text-center
          shadow-sm
        ">

          <p className="
            text-xl
            font-semibold
            text-gray-600
          ">
            No Stores Found
          </p>

        </div>

      ) : (

        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-8
        ">

          {stores.map((store) => (

            <div
              key={store.id}
              className="
                bg-white
                rounded-3xl
                border
                border-gray-100
                shadow-sm
                hover:shadow-xl
                transition
                overflow-hidden
              "
            >

              {/* TOP */}

              <div className="p-6 border-b border-gray-100">

                <div className="
                  flex
                  items-start
                  justify-between
                  gap-4
                ">

                  <div>

                    <h2 className="
                      text-2xl
                      font-bold
                      text-gray-900
                    ">
                      {store.name}
                    </h2>

                    <p className="
                      text-gray-500
                      mt-2
                      text-sm
                    ">
                      {store.address}
                    </p>

                  </div>

                  <div className="
                    bg-yellow-50
                    text-yellow-700
                    px-4
                    py-2
                    rounded-2xl
                    font-bold
                    text-sm
                    whitespace-nowrap
                  ">
                    ⭐ {store.averageRating}
                  </div>

                </div>

              </div>

              {/* BODY */}

              <div className="p-6 space-y-5">

                {/* USER RATING */}

                <div className="
                  bg-gray-50
                  rounded-2xl
                  p-4
                ">

                  <p className="
                    text-sm
                    text-gray-500
                    mb-2
                  ">
                    Your Rating
                  </p>

                  <h3 className="
                    text-2xl
                    font-black
                    text-gray-900
                  ">

                    {
                      store.userSubmittedRating
                        ? `⭐ ${store.userSubmittedRating}`
                        : "Not Rated"
                    }

                  </h3>

                </div>

                {/* SELECT */}

                <select
                  value={
                    selectedRatings[store.id]
                    || store.userSubmittedRating
                    || ""
                  }
                  onChange={(e) =>
                    setSelectedRatings({
                      ...selectedRatings,
                      [store.id]: e.target.value,
                    })
                  }
                  className="
                    w-full
                    bg-gray-50
                    border
                    border-gray-200
                    rounded-2xl
                    px-4
                    py-3
                    outline-none
                    focus:ring-4
                    focus:ring-blue-100
                    focus:border-blue-500
                  "
                >

                  <option value="">
                    Select Rating
                  </option>

                  <option value="1">
                    1 - Very Bad
                  </option>

                  <option value="2">
                    2 - Bad
                  </option>

                  <option value="3">
                    3 - Average
                  </option>

                  <option value="4">
                    4 - Good
                  </option>

                  <option value="5">
                    5 - Excellent
                  </option>

                </select>

                {/* BUTTON */}

                <button
                  onClick={() =>
                    handleRating(
                      store.id,
                      selectedRatings[store.id],
                      store.userSubmittedRating
                    )
                  }
                  disabled={!selectedRatings[store.id]}
                  className="
                    w-full
                    bg-blue-600
                    hover:bg-blue-700
                    disabled:bg-gray-300
                    disabled:cursor-not-allowed
                    text-white
                    py-3.5
                    rounded-2xl
                    font-semibold
                    transition
                  "
                >

                  {
                    store.userSubmittedRating
                      ? "Update Rating"
                      : "Submit Rating"
                  }

                </button>

              </div>

            </div>

          ))}

        </div>

      )}

      {/* PAGINATION */}

      <div className="
        flex
        items-center
        justify-center
        gap-5
        pt-4
      ">

        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="
            px-5
            py-3
            rounded-2xl
            bg-white
            border
            border-gray-200
            shadow-sm
            font-semibold
            hover:bg-gray-50
            disabled:opacity-50
          "
        >
          Prev
        </button>

        <div className="
          bg-white
          border
          border-gray-200
          rounded-2xl
          px-6
          py-3
          shadow-sm
          font-semibold
          text-gray-700
        ">

          Page {page} of {totalPages}

        </div>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="
            px-5
            py-3
            rounded-2xl
            bg-white
            border
            border-gray-200
            shadow-sm
            font-semibold
            hover:bg-gray-50
            disabled:opacity-50
          "
        >
          Next
        </button>

      </div>

    </div>

  </DashboardLayout>

);
}

export default StoreList;