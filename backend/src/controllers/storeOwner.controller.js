import prisma from "../config/prisma.js";

export const getStoreOwnerDashboard = async (req, res) => {
  try {

    const ownerId = req.user.id;

    const stores = await prisma.store.findMany({

      where: {
        ownerId,
      },

      include: {
        ratings: {
          include: {
            user: true,
          },
        },
      },

    });
    if (stores.length === 0) {

      return res.status(200).json({
        success: true,
        stores: [],
      });

    }
    const formattedStores = stores.map((store) => {

      const totalRatings = store.ratings.length;

      const averageRating =
        totalRatings > 0
          ? (
              store.ratings.reduce(
                (sum, item) => sum + item.rating,
                0
              ) / totalRatings
            ).toFixed(1)
          : 0;

      return {

        storeId: store.id,

        storeName: store.name,

        averageRating,

        ratings: store.ratings.map((item) => ({
          userName: item.user.name,
          rating: item.rating,
        })),

      };

    });

    res.status(200).json({
      success: true,
      stores: formattedStores,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};