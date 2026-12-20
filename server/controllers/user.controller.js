import bcryptjs from "bcryptjs";
import { getDemoStore, isDemoMode } from "../demoStore.js";
import Listing from "../models/listing.model.js";
import User from "../models/user.model.js";
import { errorHandler } from "../utils/error.js";

function stripPassword(user) {
  const { password, ...rest } = user;
  return rest;
}

export const test = (req, res) => {
  res.json({
    message: "Api route is working!",
  });
};

export const updateUser = async (req, res, next) => {
  if (req.user.id !== req.params.id)
    return next(errorHandler(401, "You can only update your own account!"));
  try {
    if (req.body.password) {
      req.body.password = bcryptjs.hashSync(req.body.password, 10);
    }

    if (isDemoMode()) {
      const store = getDemoStore();
      const user = store.users.find((u) => u._id === req.params.id);
      if (!user) return next(errorHandler(404, "User not found!"));
      if (req.body.username !== undefined) user.username = req.body.username;
      if (req.body.email !== undefined) user.email = req.body.email;
      if (req.body.password !== undefined) user.password = req.body.password;
      if (req.body.avatar !== undefined) user.avatar = req.body.avatar;
      user.updatedAt = new Date().toISOString();
      return res.status(200).json(stripPassword(user));
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          username: req.body.username,
          email: req.body.email,
          password: req.body.password,
          avatar: req.body.avatar,
        },
      },
      { new: true }
    );

    const { password, ...rest } = updatedUser._doc;
    res.status(200).json(rest);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  if (req.user.id !== req.params.id)
    return next(errorHandler(401, "You can only delete your own account!"));
  try {
    if (isDemoMode()) {
      const store = getDemoStore();
      store.users = store.users.filter((u) => u._id !== req.params.id);
      res.clearCookie("access_token");
      return res.status(200).json("User has been deleted!");
    }

    await User.findByIdAndDelete(req.params.id);
    res.clearCookie("access_token");
    res.status(200).json("User has been deleted!");
  } catch (error) {
    next(error);
  }
};

export const getUserListings = async (req, res, next) => {
  if (req.user.id === req.params.id) {
    try {
      if (isDemoMode()) {
        const store = getDemoStore();
        const listings = store.listings.filter(
          (l) => l.userRef === req.params.id
        );
        return res.status(200).json(listings);
      }

      const listings = await Listing.find({ userRef: req.params.id });
      res.status(200).json(listings);
    } catch (error) {
      next(error);
    }
  } else {
    return next(errorHandler(401, "You can only view your own listings!"));
  }
};

export const getUser = async (req, res, next) => {
  try {
    if (isDemoMode()) {
      const store = getDemoStore();
      const user = store.users.find((u) => u._id === req.params.id);
      if (!user) return next(errorHandler(404, "User not found!"));
      return res.status(200).json(stripPassword(user));
    }

    const user = await User.findById(req.params.id);
    if (!user) return next(errorHandler(404, "User not found!"));
    const { password: pass, ...rest } = user._doc;
    res.status(200).json(rest);
  } catch (error) {
    next(error);
  }
};
