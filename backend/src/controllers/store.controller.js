import prisma from "../config/prisma.js";

export const getAllStores = async (req, res) => {
  try {

    const search = req.query.search || "";
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const sortBy = req.query.sortBy || "name";
    const order = req.query.order || "asc";

    const skip = (page - 1) * limit;

    const stores = await prisma.store.findMany({
      where: {
        OR: [
          {
            name: {
              contains: search,
            },
          },
          {
            address: {
              contains: search,
            },
          },
        ],
      },

      include: {
        ratings: true,
      },

      orderBy: {
        [sortBy]: order,
      },

      skip,
      take: limit,
    });


    const totalStores = await prisma.store.count({
      where: {
        OR: [
          {
            name: {
              contains: search,
            },
          },
          {
            address: {
              contains: search,
            },
          },
        ],
      },
    });

    const formattedStores = stores.map((store) => {

      const totalRatings = store.ratings.length;

      const averageRating =
        totalRatings > 0
          ? (
              store.ratings.reduce(
                (acc, item) => acc + item.rating,
                0
              ) / totalRatings
            ).toFixed(1)
          : "No Ratings";

      const userRating = store.ratings.find(
        (item) => item.userId === req.user.id
      );

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating,
        userSubmittedRating: userRating
          ? userRating.rating
          : null,
      };

    });


    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(totalStores / limit),
      totalStores,
      stores: formattedStores,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};