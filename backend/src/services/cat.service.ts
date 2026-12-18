import CatModel from "../models/cat.model.ts";

// create service
export const createCatService = async (payload: object) => {
  return await CatModel.create(payload);
};

// getAllcats service
export const getAllCats = async () => {
  return await CatModel.find();
};

// getSingleCat service
export const getSingleCats = async (id: string) => {
  return await CatModel.findById(id);
};

//search cats service

export const searchCatsService = async (query: string) => {
  return await CatModel.find({
    $or: [
      {
        name: {
          $regex: query,
          $options: "i",
        },
      },
      {
        breed: {
          $regex: query,
          $options: "i",
        },
      },
    ],
  });
};

// cats recommend Service

export const recommendService = async (
    kidsFriendly: boolean,
    apartmentFriendly:boolean,
) => {
    return await CatModel.find({
        kidsFriendly,
        apartmentFriendly,
  })
};