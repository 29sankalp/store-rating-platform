import prisma from "../config/prisma.js";
import { validateRating } from "../utils/validation.js";

export const submitRating = async (req, res) => {
  try {

    const userId = req.user.id;

    const { storeId, rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    const existingRating = await prisma.rating.findUnique({
      where: {
        userId_storeId: {
          userId,
          storeId,
        },
      },
    });

    if (existingRating) {

      const updatedRating = await prisma.rating.update({
        where: {
          id: existingRating.id,
        },
        data: {
          rating,
        },
      });

      return res.status(200).json({
        success: true,
        message: "Rating updated successfully",
        updatedRating,
      });
    }

    const newRating = await prisma.rating.create({
      data: {
        userId,
        storeId,
        rating,
      },
    });

    res.status(201).json({
      success: true,
      message: "Rating submitted successfully",
      newRating,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const updateRating = async (req, res) => {
  try {
    const userId = req.user.id;
    const storeId = Number(req.params.storeId);

    const { rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5"
      });
    }

    const existingRating = await prisma.rating.findUnique({
      where: {
        userId_storeId: {
          userId,
          storeId
        }
      }
    });

    if (!existingRating) {
      return res.status(404).json({
        success: false,
        message: "Rating not found"
      });
    }

    const updatedRating = await prisma.rating.update({
      where: {
        id: existingRating.id
      },
      data: {
        rating
      }
    });

    res.status(200).json({
      success: true,
      message: "Rating updated successfully",
      updatedRating
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};