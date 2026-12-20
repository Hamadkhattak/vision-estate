import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import {
  cookieOptions,
  getDemoStore,
  isDemoMode,
  JWT_SECRET,
} from "../demoStore.js";
import User from "../models/user.model.js";
import { errorHandler } from "../utils/error.js";

function stripPassword(user) {
  const { password, ...rest } = user;
  return rest;
}

export const signup = async (req, res, next) => {
  const { username, email, password } = req.body;
  const hashedPassword = bcryptjs.hashSync(password, 10);

  if (isDemoMode()) {
    const store = getDemoStore();
    if (
      store.users.some((u) => u.email === email || u.username === username)
    ) {
      return next(errorHandler(409, "User already exists!"));
    }
    const newUser = {
      _id: `demo-user-${store.nextUserId++}`,
      username,
      email,
      password: hashedPassword,
      avatar:
        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    store.users.push(newUser);
    return res.status(201).json("User created successfully!");
  }

  const newUser = new User({ username, email, password: hashedPassword });
  try {
    await newUser.save();
    res.status(201).json("User created successfully!");
  } catch (error) {
    next(error);
  }
};

export const signin = async (req, res, next) => {
  const { email, password } = req.body;
  try {
    if (isDemoMode()) {
      const store = getDemoStore();
      const validUser = store.users.find((u) => u.email === email);
      if (!validUser) return next(errorHandler(404, "User not found!"));
      const validPassword = bcryptjs.compareSync(password, validUser.password);
      if (!validPassword) return next(errorHandler(401, "Wrong credentials!"));
      const token = jwt.sign({ id: validUser._id }, JWT_SECRET);
      return res
        .cookie("access_token", token, cookieOptions())
        .status(200)
        .json(stripPassword(validUser));
    }

    const validUser = await User.findOne({ email });
    if (!validUser) return next(errorHandler(404, "User not found!"));
    const validPassword = bcryptjs.compareSync(password, validUser.password);
    if (!validPassword) return next(errorHandler(401, "Wrong credentials!"));
    const token = jwt.sign({ id: validUser._id }, JWT_SECRET);
    const { password: pass, ...rest } = validUser._doc;
    res
      .cookie("access_token", token, cookieOptions())
      .status(200)
      .json(rest);
  } catch (error) {
    next(error);
  }
};

export const google = async (req, res, next) => {
  try {
    if (isDemoMode()) {
      const store = getDemoStore();
      let user = store.users.find((u) => u.email === req.body.email);
      if (!user) {
        const generatedPassword =
          Math.random().toString(36).slice(-8) +
          Math.random().toString(36).slice(-8);
        user = {
          _id: `demo-user-${store.nextUserId++}`,
          username:
            (req.body.name || "guest").split(" ").join("").toLowerCase() +
            Math.random().toString(36).slice(-4),
          email: req.body.email,
          password: bcryptjs.hashSync(generatedPassword, 10),
          avatar: req.body.photo,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        store.users.push(user);
      }
      const token = jwt.sign({ id: user._id }, JWT_SECRET);
      return res
        .cookie("access_token", token, cookieOptions())
        .status(200)
        .json(stripPassword(user));
    }

    const user = await User.findOne({ email: req.body.email });
    if (user) {
      const token = jwt.sign({ id: user._id }, JWT_SECRET);
      const { password: pass, ...rest } = user._doc;
      res
        .cookie("access_token", token, cookieOptions())
        .status(200)
        .json(rest);
    } else {
      const generatedPassword =
        Math.random().toString(36).slice(-8) +
        Math.random().toString(36).slice(-8);

      const hashedPassword = bcryptjs.hashSync(generatedPassword, 10);
      const newUser = new User({
        username:
          req.body.name.split(" ").join("").toLowerCase() +
          Math.random().toString(36).slice(-4),
        email: req.body.email,
        password: hashedPassword,
        avatar: req.body.photo,
      });
      await newUser.save();
      const token = jwt.sign({ id: newUser._id }, JWT_SECRET);
      const { password: pass, ...rest } = newUser._doc;
      res
        .cookie("access_token", token, cookieOptions())
        .status(200)
        .json(rest);
    }
  } catch (error) {
    next(error);
  }
};

export const signOut = async (req, res, next) => {
  try {
    res.clearCookie("access_token");
    res.status(200).json("User has been logged out!");
  } catch (error) {
    next(error);
  }
};
