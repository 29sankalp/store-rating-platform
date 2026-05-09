import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";

function Users() {

  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [role, setRole] = useState("");
  const [sortBy, setSortBy] =
  useState("name");

const [order, setOrder] =
  useState("asc");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);


  const fetchUsers = async () => {

    try {

      setLoading(true);

      const res = await API.get(
        `/admin/users?search=${search}&role=${role}&page=${page}&limit=5&sortBy=${sortBy}&order=${order}`
      );

      setUsers(res.data.users);

      setTotalPages(res.data.totalPages);

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed to fetch users"
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchUsers();
  }, [
  search,
  role,
  page,
  sortBy,
  order,
]);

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
            Users Management
          </h1>

          <p className="
            text-gray-500
            mt-2
          ">
            Manage platform users and permissions
          </p>

        </div>

        <Link
          to="/admin/create-user"
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-6
            py-3
            rounded-2xl
            font-semibold
            transition
            shadow-lg
            w-fit
          "
        >
          + Create User
        </Link>

      </div>

      {/* FILTER SECTION */}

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
          md:grid-cols-2
          xl:grid-cols-4
          gap-4
        ">

          {/* SEARCH */}

          <input
            type="text"
            placeholder="Search users..."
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

          {/* ROLE */}

          <select
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setPage(1);
            }}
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

            <option value="">
              All Roles
            </option>

            <option value="ADMIN">
              ADMIN
            </option>

            <option value="NORMAL_USER">
              NORMAL USER
            </option>

            <option value="STORE_OWNER">
              STORE OWNER
            </option>

          </select>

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
                  Name
                </th>

                <th className="px-6 py-5 text-left text-sm font-bold text-gray-600">
                  Email
                </th>

                <th className="px-6 py-5 text-left text-sm font-bold text-gray-600">
                  Address
                </th>

                <th className="px-6 py-5 text-left text-sm font-bold text-gray-600">
                  Role
                </th>

                <th className="px-6 py-5 text-left text-sm font-bold text-gray-600">
                  Action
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
                    Loading users...
                  </td>

                </tr>

              ) : users.length === 0 ? (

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
                    No Users Found
                  </td>

                </tr>

              ) : (

                users.map((user) => (

                  <tr
                    key={user.id}
                    className="
                      border-t
                      border-gray-100
                      hover:bg-gray-50
                      transition
                    "
                  >

                    <td className="px-6 py-5 font-semibold text-gray-900">
                      {user.name}
                    </td>

                    <td className="px-6 py-5 text-gray-600">
                      {user.email}
                    </td>

                    <td className="px-6 py-5 text-gray-600">
                      {user.address}
                    </td>

                    <td className="px-6 py-5">

                      <span
                        className={`
                          px-4
                          py-1.5
                          rounded-full
                          text-xs
                          font-bold
                          ${
                            user.role === "ADMIN"
                              ? "bg-red-100 text-red-600"
                              : user.role === "STORE_OWNER"
                              ? "bg-green-100 text-green-600"
                              : "bg-blue-100 text-blue-600"
                          }
                        `}
                      >
                        {user.role}
                      </span>

                    </td>

                    <td className="px-6 py-5">

                      <Link
                        to={`/admin/users/${user.id}`}
                        className="
                          inline-flex
                          items-center
                          bg-blue-600
                          hover:bg-blue-700
                          text-white
                          px-4
                          py-2
                          rounded-xl
                          text-sm
                          font-semibold
                          transition
                        "
                      >
                        View Details
                      </Link>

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

export default Users;