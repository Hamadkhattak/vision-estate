import { getDemoStore, isDemoMode } from "../demoStore.js";
import Listing from "../models/listing.model.js";
import { errorHandler } from "../utils/error.js";

export const createListing = async (req, res, next) => {
  try {
    if (isDemoMode()) {
      const store = getDemoStore();
      const listing = {
        _id: `listing-${store.nextListingId++}`,
        ...req.body,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      store.listings.unshift(listing);
      return res.status(201).json(listing);
    }

    const listing = await Listing.create(req.body);
    return res.status(201).json(listing);
  } catch (error) {
    next(error);
  }
};

export const deleteListing = async (req, res, next) => {
  if (isDemoMode()) {
    const store = getDemoStore();
    const index = store.listings.findIndex((l) => l._id === req.params.id);
    if (index === -1) return next(errorHandler(404, "Listing not found!"));
    if (req.user.id !== store.listings[index].userRef) {
      return next(errorHandler(401, "You can only delete your own listings!"));
    }
    store.listings.splice(index, 1);
    return res.status(200).json("Listing has been deleted!");
  }

  const listing = await Listing.findById(req.params.id);

  if (!listing) {
    return next(errorHandler(404, "Listing not found!"));
  }

  if (req.user.id !== listing.userRef) {
    return next(errorHandler(401, "You can only delete your own listings!"));
  }

  try {
    await Listing.findByIdAndDelete(req.params.id);
    res.status(200).json("Listing has been deleted!");
  } catch (error) {
    next(error);
  }
};

export const updateListing = async (req, res, next) => {
  if (isDemoMode()) {
    const store = getDemoStore();
    const index = store.listings.findIndex((l) => l._id === req.params.id);
    if (index === -1) return next(errorHandler(404, "Listing not found!"));
    if (req.user.id !== store.listings[index].userRef) {
      return next(errorHandler(401, "You can only update your own listings!"));
    }
    store.listings[index] = {
      ...store.listings[index],
      ...req.body,
      _id: store.listings[index]._id,
      updatedAt: new Date().toISOString(),
    };
    return res.status(200).json(store.listings[index]);
  }

  const listing = await Listing.findById(req.params.id);
  if (!listing) {
    return next(errorHandler(404, "Listing not found!"));
  }
  if (req.user.id !== listing.userRef) {
    return next(errorHandler(401, "You can only update your own listings!"));
  }

  try {
    const updatedListing = await Listing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedListing);
  } catch (error) {
    next(error);
  }
};

export const getListing = async (req, res, next) => {
  try {
    if (isDemoMode()) {
      const store = getDemoStore();
      const listing = store.listings.find((l) => l._id === req.params.id);
      if (!listing) return next(errorHandler(404, "Listing not found!"));
      return res.status(200).json(listing);
    }

    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return next(errorHandler(404, "Listing not found!"));
    }
    res.status(200).json(listing);
  } catch (error) {
    next(error);
  }
};

export const getListings = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 9;
    const startIndex = parseInt(req.query.startIndex) || 0;
    const searchTerm = req.query.searchTerm || "";
    const sort = req.query.sort || "createdAt";
    const order = req.query.order || "desc";

    if (isDemoMode()) {
      const store = getDemoStore();
      const searchLower = searchTerm.toLowerCase();
      let results = store.listings.filter((l) => {
        if (searchLower && !l.name.toLowerCase().includes(searchLower)) {
          return false;
        }
        if (req.query.offer === "true" && !l.offer) return false;
        if (req.query.furnished === "true" && !l.furnished) return false;
        if (req.query.parking === "true" && !l.parking) return false;
        if (
          req.query.type &&
          req.query.type !== "all" &&
          l.type !== req.query.type
        ) {
          return false;
        }
        return true;
      });

      const modifier = order === "asc" ? 1 : -1;
      results = [...results].sort((a, b) => {
        const valA = a[sort];
        const valB = b[sort];
        if (typeof valA === "number" && typeof valB === "number") {
          return (valA - valB) * modifier;
        }
        return String(valA || "").localeCompare(String(valB || "")) * modifier;
      });

      return res.status(200).json(results.slice(startIndex, startIndex + limit));
    }

    let offer = req.query.offer;
    if (offer === undefined || offer === "false") {
      offer = { $in: [false, true] };
    }

    let furnished = req.query.furnished;
    if (furnished === undefined || furnished === "false") {
      furnished = { $in: [false, true] };
    }

    let parking = req.query.parking;
    if (parking === undefined || parking === "false") {
      parking = { $in: [false, true] };
    }

    let type = req.query.type;
    if (type === undefined || type === "all") {
      type = { $in: ["sale", "rent"] };
    }

    const listings = await Listing.find({
      name: { $regex: searchTerm, $options: "i" },
      offer,
      furnished,
      parking,
      type,
    })
      .sort({ [sort]: order })
      .limit(limit)
      .skip(startIndex);

    return res.status(200).json(listings);
  } catch (error) {
    next(error);
  }
};
