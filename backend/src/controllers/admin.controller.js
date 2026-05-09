import bcrypt from "bcryptjs";
import prisma from "../config/prisma.js";
import {
  validateEmail,
  validatePassword,
  validateName,
  validateAddress,
} from "../utils/validation.js";

export const createStoreOwner = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;

if (!validateEmail(email)) {
  return res.status(400).json({
    success: false,
    message: "Invalid email",
  });
}

if (!validatePassword(password)) {
  return res.status(400).json({
    success: false,
    message:
      "Password must contain uppercase, symbol and minimum 8 characters",
  });
}

if (!validateName(name)) {
  return res.status(400).json({
    success: false,
    message: "Name must be between 20 and 60 characters",
  });
}

    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const storeOwner = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        address,
        role: "STORE_OWNER",
      },
    });

   res.status(201).json({
  success: true,
  message: "Store owner created successfully",
  storeOwner: {
    id: storeOwner.id,
    name: storeOwner.name,
    email: storeOwner.email,
    role: storeOwner.role,
  },
});
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createStore = async (req, res) => {
  try {
    const {
      name,
      email,
      address,
      ownerId,
    } = req.body;

    const owner = await prisma.user.findUnique({
      where: {
        id: ownerId,
      },
    });

    if (!owner) {
      return res.status(404).json({
        success: false,
        message: "Store owner not found",
      });
    }

    if (owner.role !== "STORE_OWNER") {
      return res.status(400).json({
        success: false,
        message: "User is not a store owner",
      });
    }

    const store = await prisma.store.create({
      data: {
        name,
        email,
        address,
        ownerId,
      },
    });

    res.status(201).json({
      success: true,
      message: "Store created successfully",
      store,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getAdminStats = async (req, res) => {
  try {

    const totalUsers = await prisma.user.count();

    const totalStores = await prisma.store.count();

    const totalRatings = await prisma.rating.count();

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalStores,
        totalRatings,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


export const getAllUsers = async (req, res) => {
  try {

    const search = req.query.search || "";

    const role = req.query.role || "";

    const sortBy = req.query.sortBy || "createdAt";

    const order = req.query.order || "desc";

    const page = Number(req.query.page) || 1;

    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const whereCondition = {

      AND: [

        role
          ? { role }
          : {},

        {
          OR: [
            {
              name: {
                contains: search,
              },
            },
            {
              email: {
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

      ],

    };

    const users = await prisma.user.findMany({

      where: whereCondition,

      skip,

      take: limit,

      orderBy: {
        [sortBy]: order,
      },

    });


    const totalUsers = await prisma.user.count({
      where: whereCondition,
    });


    res.status(200).json({
      success: true,

      currentPage: page,

      totalPages: Math.ceil(
        totalUsers / limit
      ),

      totalUsers,

      users,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const getAllStoresAdmin = async (req, res) => {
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

        owner: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },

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

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating,
        owner: store.owner,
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

const createUserByAdmin = async (req, res, role) => {
  try {
    const { name, email, password, address } = req.body;

    if (!validateName(name)) {
      return res.status(400).json({
        success: false,
        message: "Name must be between 20 and 60 characters",
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email",
      });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be 8-16 characters and include one uppercase letter and one special character",
      });
    }

    if (!validateAddress(address)) {
      return res.status(400).json({
        success: false,
        message: "Address must be maximum 400 characters",
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        address,
        role,
      },
    });

    res.status(201).json({
      success: true,
      message: `${role} created successfully`,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createNormalUser = async (req, res) => {
  return createUserByAdmin(req, res, "NORMAL_USER");
};

export const createAdminUser = async (req, res) => {
  return createUserByAdmin(req, res, "ADMIN");
};

export const getUserDetails = async (req, res) => {
  try {
    const userId = Number(req.params.id);

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        ownedStores: {
          include: {
            ratings: true,
          },
        },
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    let storeRating = null;

    if (user.role === "STORE_OWNER" && user.ownedStores.length > 0) {
      const store = user.ownedStores[0];
      const totalRatings = store.ratings.length;

      storeRating =
        totalRatings > 0
          ? (
              store.ratings.reduce((sum, item) => sum + item.rating, 0) /
              totalRatings
            ).toFixed(1)
          : "No Ratings";
    }

    res.status(200).json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role,
        storeRating,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};