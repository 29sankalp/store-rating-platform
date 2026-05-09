import { useEffect, useState } from "react";

import API from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";

const OwnerDashboard = () => {

  const [dashboard, setDashboard] =
    useState(null);

  const [loading, setLoading] =
    useState(true);


  const fetchDashboard = async () => {

    try {

      const response = await API.get(
        "/store-owner/dashboard"
      );

      setDashboard(response.data);

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed to load store owner dashboard"
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  

  if (loading) {

    return (

      <DashboardLayout role="STORE_OWNER">

        <div className="p-6">

          <h1 className="text-2xl font-bold">
            Loading...
          </h1>

        </div>

      </DashboardLayout>

    );
  }


  if (!dashboard) {

    return (

      <DashboardLayout role="STORE_OWNER">

        <div className="p-6">

          <h1 className="text-2xl font-bold">
            Dashboard not found
          </h1>

        </div>

      </DashboardLayout>

    );
  }

 
return (

  <DashboardLayout role="STORE_OWNER">

    <div className="space-y-8">

      {/* HEADER */}

      <div>

        <h1 className="
          text-4xl
          font-black
          text-gray-900
          tracking-tight
        ">
          Store Owner Dashboard
        </h1>

        <p className="
          text-gray-500
          mt-2
        ">
          Monitor your stores and customer ratings
        </p>

      </div>

      {/* NO STORES */}

      {dashboard?.stores?.length === 0 ? (

        <div className="
          bg-white
          rounded-3xl
          border
          border-gray-100
          shadow-sm
          p-10
          text-center
        ">

          <h2 className="
            text-2xl
            font-bold
            text-gray-800
          ">
            No Stores Found
          </h2>

          <p className="
            text-gray-500
            mt-3
          ">
            No stores are assigned to this owner yet.
          </p>

        </div>

      ) : (

        <div className="space-y-8">

          {dashboard?.stores?.map((store) => (

            <div
              key={store.storeId}
              className="
                bg-white
                rounded-3xl
                border
                border-gray-100
                shadow-sm
                overflow-hidden
              "
            >

              {/* TOP SECTION */}

              <div className="
                flex
                flex-col
                lg:flex-row
                lg:items-center
                lg:justify-between
                gap-6
                p-8
                border-b
                border-gray-100
              ">

                {/* STORE INFO */}

                <div>

                  <h2 className="
                    text-3xl
                    font-bold
                    text-gray-900
                  ">
                    {store.storeName}
                  </h2>

                  <p className="
                    text-gray-500
                    mt-2
                  ">
                    Customer ratings overview
                  </p>

                </div>

                {/* RATING CARD */}

                <div className="
                  bg-yellow-50
                  border
                  border-yellow-100
                  px-8
                  py-5
                  rounded-2xl
                ">

                  <p className="
                    text-sm
                    font-semibold
                    text-yellow-700
                    uppercase
                    tracking-wide
                  ">
                    Average Rating
                  </p>

                  <h3 className="
                    text-5xl
                    font-black
                    text-yellow-500
                    mt-2
                  ">
                    ⭐ {store.averageRating}
                  </h3>

                </div>

              </div>

              {/* RATINGS TABLE */}

              <div className="p-8">

                <div className="
                  flex
                  items-center
                  justify-between
                  mb-6
                ">

                  <h3 className="
                    text-2xl
                    font-bold
                    text-gray-900
                  ">
                    User Ratings
                  </h3>

                  <span className="
                    bg-blue-50
                    text-blue-700
                    px-4
                    py-2
                    rounded-full
                    text-sm
                    font-semibold
                  ">
                    {store.ratings.length} Ratings
                  </span>

                </div>

                {store.ratings.length === 0 ? (

                  <div className="
                    bg-gray-50
                    rounded-2xl
                    p-8
                    text-center
                  ">

                    <p className="
                      text-gray-500
                      text-lg
                    ">
                      No ratings yet
                    </p>

                  </div>

                ) : (

                  <div className="
                    overflow-x-auto
                    rounded-2xl
                    border
                    border-gray-100
                  ">

                    <table className="w-full">

                      <thead className="bg-gray-50">

                        <tr>

                          <th className="
                            px-6
                            py-4
                            text-left
                            text-sm
                            font-bold
                            text-gray-600
                          ">
                            User
                          </th>

                          <th className="
                            px-6
                            py-4
                            text-left
                            text-sm
                            font-bold
                            text-gray-600
                          ">
                            Rating
                          </th>

                        </tr>

                      </thead>

                      <tbody>

                        {store.ratings.map(
                          (item, index) => (

                            <tr
                              key={index}
                              className="
                                border-t
                                border-gray-100
                                hover:bg-gray-50
                                transition
                              "
                            >

                              <td className="
                                px-6
                                py-5
                                font-medium
                                text-gray-900
                              ">
                                {item.userName}
                              </td>

                              <td className="
                                px-6
                                py-5
                              ">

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
                                  ⭐ {item.rating}
                                </span>

                              </td>

                            </tr>

                          )
                        )}

                      </tbody>

                    </table>

                  </div>

                )}

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  </DashboardLayout>

);
};

export default OwnerDashboard;