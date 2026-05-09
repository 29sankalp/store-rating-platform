import { useEffect, useState } from "react";
import API from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";

function Stores() {

  const [stores, setStores] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [sortBy, setSortBy] = useState("name");

  const [order, setOrder] = useState("asc");

  const fetchStores = async () => {

    try {

      setLoading(true);

      const res = await API.get(
        `/admin/stores?search=${search}&page=${page}&limit=5&sortBy=${sortBy}&order=${order}`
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
  }, [search, page, sortBy, order]);

return (

  <DashboardLayout role="ADMIN">

    <div className="space-y-8">

      {/* HEADER */}

      <div className="
        flex
        flex-col
        lg:flex-row
        lg:items-center
        lg:justify-between
        gap-5
      ">

        <div>

          <h1 className="
            text-4xl
            font-black
            text-gray-900
            tracking-tight
          ">
            Stores Management
          </h1>

          <p className="
            text-gray-500
            mt-2
          ">
            Manage stores and monitor ratings
          </p>

        </div>

      </div>

      {/* FILTERS */}

      <div className="
        bg-white
        rounded-3xl
        border
        border-gray-100
        shadow-sm
        p-5
      ">

        <div className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-4
        ">

          {/* SEARCH */}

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
              rounded-2xl
              border
              border-gray-300
              bg-gray-50
              px-4
              py-3
              outline-none
              focus:ring-4
              focus:ring-blue-100
              focus:border-blue-500
            "
          />

          {/* SORT */}

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
            className="
              rounded-2xl
              border
              border-gray-300
              bg-gray-50
              px-4
              py-3
              outline-none
              focus:ring-4
              focus:ring-blue-100
            "
          >

            <option value="name">
              Sort By Name
            </option>

            <option value="email">
              Sort By Email
            </option>

            <option value="address">
              Sort By Address
            </option>

          </select>

          {/* ORDER */}

          <select
            value={order}
            onChange={(e) =>
              setOrder(e.target.value)
            }
            className="
              rounded-2xl
              border
              border-gray-300
              bg-gray-50
              px-4
              py-3
              outline-none
              focus:ring-4
              focus:ring-blue-100
            "
          >

            <option value="asc">
              Ascending
            </option>

            <option value="desc">
              Descending
            </option>

          </select>

        </div>

      </div>

      {/* TABLE */}

      <div className="
        bg-white
        rounded-3xl
        border
        border-gray-100
        shadow-sm
        overflow-hidden
      ">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="px-6 py-5 text-left text-sm font-bold text-gray-600">
                  Store
                </th>

                <th className="px-6 py-5 text-left text-sm font-bold text-gray-600">
                  Email
                </th>

                <th className="px-6 py-5 text-left text-sm font-bold text-gray-600">
                  Address
                </th>

                <th className="px-6 py-5 text-left text-sm font-bold text-gray-600">
                  Rating
                </th>

                <th className="px-6 py-5 text-left text-sm font-bold text-gray-600">
                  Owner
                </th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan="5"
                    className="
                      text-center
                      py-12
                      text-lg
                      text-gray-500
                    "
                  >
                    Loading stores...
                  </td>

                </tr>

              ) : stores.length === 0 ? (

                <tr>

                  <td
                    colSpan="5"
                    className="
                      text-center
                      py-12
                      text-lg
                      text-gray-500
                    "
                  >
                    No Stores Found
                  </td>

                </tr>

              ) : (

                stores.map((store) => (

                  <tr
                    key={store.id}
                    className="
                      border-t
                      border-gray-100
                      hover:bg-gray-50
                      transition
                    "
                  >

                    {/* STORE */}

                    <td className="px-6 py-5">

                      <div>

                        <p className="
                          font-semibold
                          text-gray-900
                        ">
                          {store.name}
                        </p>

                      </div>

                    </td>

                    {/* EMAIL */}

                    <td className="px-6 py-5 text-gray-600">
                      {store.email}
                    </td>

                    {/* ADDRESS */}

                    <td className="
                      px-6
                      py-5
                      text-gray-600
                      max-w-xs
                    ">
                      {store.address}
                    </td>

                    {/* RATING */}

                    <td className="px-6 py-5">

                      <span className="
                        inline-flex
                        items-center
                        gap-2
                        bg-yellow-100
                        text-yellow-700
                        px-4
                        py-1.5
                        rounded-full
                        text-sm
                        font-bold
                      ">
                        ⭐ {store.averageRating}
                      </span>

                    </td>

                    {/* OWNER */}

                    <td className="px-6 py-5">

                      <div>

                        <p className="
                          font-semibold
                          text-gray-900
                        ">
                          {store.owner.name}
                        </p>

                        <p className="
                          text-sm
                          text-gray-500
                          mt-1
                        ">
                          {store.owner.email}
                        </p>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* PAGINATION */}

      <div className="
        flex
        items-center
        justify-center
        gap-4
      ">

        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="
            bg-white
            border
            border-gray-200
            hover:bg-gray-100
            px-5
            py-3
            rounded-2xl
            font-semibold
            transition
            disabled:opacity-50
          "
        >
          Prev
        </button>

        <div className="
          bg-white
          border
          border-gray-200
          px-5
          py-3
          rounded-2xl
          font-semibold
        ">
          Page {page} of {totalPages}
        </div>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-5
            py-3
            rounded-2xl
            font-semibold
            transition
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

export default Stores;