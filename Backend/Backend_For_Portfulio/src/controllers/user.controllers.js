import { asyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from  "../utils/ApiError.js";
import {User} from "../models/user.models.js";
import {Contact} from "../models/contact.models.js";
import {uploadOnCloudinary} from "../utils/cloudinary.js"
import {ApiResponse} from "../utils/ApiResponse.js";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

const generateAccessAndRefereshTokens = async(userId) =>{
    try {
        const user = await User.findById(userId)
        const accessToken = user.generateAccessToken()
        const refreshToken = user.generateRefreshToken()

        user.refreshToken = refreshToken
        await user.save({ validateBeforeSave: false })

        return {accessToken, refreshToken}


    } catch (error) {
        //console.log("real token error",error)
        throw new ApiError(500, "Something went wrong while generating referesh and access token")
    }
}

const registerUser = asyncHandler(async (req, res) => {
  const { fullname, email, username, password, github, linkedin } = req.body;
  console.log("email:", email);

  if ([fullname, email, username, password].some((field) => field?.trim() === "")) {
    throw new ApiError(400, "All fields are required");
  }

  const existedUser = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (existedUser) {
    throw new ApiError(409, "Username or email already exists");
  }

  // Handle avatar (optional)
  let avatarUrl = "";
  const avatarLocalPath = req.files?.avatar?.[0]?.path;
  if (avatarLocalPath) {
    const avatar = await uploadOnCloudinary(avatarLocalPath);
    if (avatar?.url) {
      avatarUrl = avatar.url;
    }
  }

  // Handle cover image (optional)
  let coverImageUrl = "";
  const coverImageLocalPath = req.files?.coverImage?.[0]?.path;
  if (coverImageLocalPath) {
    const coverImage = await uploadOnCloudinary(coverImageLocalPath);
    if (coverImage?.url) {
      coverImageUrl = coverImage.url;
    }
  }

  // Create user
  const user = await User.create({
    fullname,
    email,
    username: username.toLowerCase(),
    password,
    avatar: avatarUrl,
    coverImage: coverImageUrl,
    github: github?.trim() || "",     // Optional string
    linkedin: linkedin?.trim() || ""  // Optional string
  });

  const createdUser = await User.findById(user._id).select("-password -refreshToken");

  if (!createdUser) {
    throw new ApiError(500, "Something went wrong while registering the user");
  }

  return res
    .status(201)
    .json(new ApiResponse(200, createdUser, "User registered successfully"));
});

 

const loginUser=asyncHandler(async (req,res)=>{
    //req body->data
    //username or email check
    //find the user
    //password check
    //access and refresh token generate and send back to user
    //send cookie
    //return res

    const {email,username,password} =req.body
    if(!username && !email){
        throw new ApiError(400,"username or email is required")
    }
    const user=await User.findOne({
        $or:[{username},{email}]
    })

if(!user){
    throw new ApiError(404,"user does not exist")
}
const isPasswordValid=await user.isPasswordCorrect(password)
if(!isPasswordValid){
    throw new ApiError(401,"invalid password")
}

const {accessToken,refreshToken}=await generateAccessAndRefereshTokens(user._id)

const loggedInUser=await User.findById(user._id).select("-password -refreshToken")

const options={
    httpOnly:true,
    secure:true
}

return res
.status(200)
.cookie("accessToken",accessToken,options)
.cookie("refreshToken",refreshToken,options)
.json(
    new ApiResponse(
        200,
        {
            user:loggedInUser,accessToken,refreshToken
        },
        "User logged in successfully"
    )
)

})

const logoutUser=asyncHandler(async(req,res)=>{
     User.findByIdAndUpdate(
        req.user._id,
        {
            $set:{
                refreshToken:undefined
            }
        },
        {
            new:true
        }
     )   

    const options={
    httpOnly:true,
    secure:true
    }

    return res
    .status(200)
    .clearCookie("accessToken",options)
    .clearCookie("refreshToken",options)
    .json(new ApiResponse(200,{},"User logged out"))
       
})

const submitContact = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    throw new ApiError(400, "All fields are required.");
  }

  const contact = await Contact.create({ name, email, phone });

  return res.status(201).json(
    new ApiResponse(201, contact, "Contact form submitted successfully.")
  );
});
// ✅ GET /api/v1/users/me (authenticated user profile)
const getCurrentUser = asyncHandler(async (req, res) => {
  const user = req.user;

  if (!user) {
    throw new ApiError(401, "User not authenticated");
  }

  return res.status(200).json(
    new ApiResponse(200, {
      _id: user._id,
      username: user.username,
      email: user.email,
      fullname: user.fullname,
      avatar: user.avatar,
      coverImage: user.coverImage,
      github: user.github,
      linkedin: user.linkedin,
    }, "Current user profile fetched successfully")
  );
});

const updateGithub = asyncHandler(async (req, res) => {
  const userId = req.user?._id;
  const { github } = req.body;

  if (!github || typeof github !== "string") {
    throw new ApiError(400, "GitHub link is required and must be a string");
  }

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: { github: github.trim() } },
    { new: true, runValidators: true }
  ).select("_id username github");

  if (!user) {
    throw new ApiError(404, "User not found or update failed");
  }

  return res.status(200).json(
    new ApiResponse(200, user, "GitHub ID updated successfully")
  );
});

const updateLinkedin = asyncHandler(async (req, res) => {
  const userId = req.user?._id;
  const { linkedin } = req.body;

  if (!linkedin || typeof linkedin !== "string") {
    throw new ApiError(400, "LinkedIn link is required and must be a string");
  }

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: { linkedin: linkedin.trim() } },
    { new: true, runValidators: true }
  ).select("_id username linkedin");

  if (!user) {
    throw new ApiError(404, "User not found or update failed");
  }

  return res.status(200).json(
    new ApiResponse(200, user, "LinkedIn ID updated successfully")
  );
});


export {
    registerUser,
    loginUser,
    logoutUser,
    submitContact,
    getCurrentUser,
    updateGithub,
    updateLinkedin
}


