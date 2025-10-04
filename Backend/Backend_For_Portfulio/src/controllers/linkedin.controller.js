// import axios from "axios";
// import { asyncHandler } from "../utils/asyncHandler.js";
// import { ApiError } from "../utils/ApiError.js";
// import { User } from "../models/user.model.js";
// import { generateAccessAndRefereshTokens } from "../utils/jwt.js";

// export const startLinkedInOAuth = asyncHandler(async (req, res) => {
//   const clientId = process.env.LINKEDIN_CLIENT_ID;
//   const redirectUri = process.env.LINKEDIN_REDIRECT_URI;
//   const scope = "r_liteprofile r_emailaddress";

//   const authUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(
//     redirectUri
//   )}&scope=${encodeURIComponent(scope)}`;

//   res.redirect(authUrl);
// });

// export const handleLinkedInCallback = asyncHandler(async (req, res) => {
//   const code = req.query.code;
//   const redirectUri = process.env.LINKEDIN_REDIRECT_URI;

//   if (!code) {
//     throw new ApiError(400, "No authorization code provided");
//   }

//   // Exchange code for access token
//   const tokenRes = await axios.post("https://www.linkedin.com/oauth/v2/accessToken", null, {
//     params: {
//       grant_type: "authorization_code",
//       code,
//       redirect_uri: redirectUri,
//       client_id: process.env.LINKEDIN_CLIENT_ID,
//       client_secret: process.env.LINKEDIN_CLIENT_SECRET,
//     },
//     headers: {
//       "Content-Type": "application/x-www-form-urlencoded",
//     },
//   });

//   const accessToken = tokenRes.data.access_token;

//   // Fetch LinkedIn profile data
//   const profileRes = await axios.get("https://api.linkedin.com/v2/me", {
//     headers: {
//       Authorization: `Bearer ${accessToken}`,
//     },
//   });

//   const emailRes = await axios.get(
//     "https://api.linkedin.com/v2/emailAddress?q=members&projection=(elements*(handle~))",
//     {
//       headers: {
//         Authorization: `Bearer ${accessToken}`,
//       },
//     }
//   );

//   const fullName = `${profileRes.data.localizedFirstName} ${profileRes.data.localizedLastName}`;
//   const email = emailRes.data.elements[0]["handle~"].emailAddress;
//   const linkedinId = profileRes.data.id;
//   const linkedinUrl = `https://www.linkedin.com/in/${linkedinId}`;

//   let user = await User.findOne({ email });

//   if (!user) {
//     user = await User.create({
//       fullname: fullName,
//       email: email,
//       username: email.split("@")[0],
//       password: linkedinId, // fallback, not used for login
//       linkedin: linkedinUrl,
//     });
//   }

//   // Generate JWT tokens
//   const { accessToken: jwtAccessToken, refreshToken } = await generateAccessAndRefereshTokens(user._id);

//   // Set cookies
//   const options = {
//     httpOnly: true,
//     secure: true,
//     sameSite: "Lax",
//   };

//   res.cookie("accessToken", jwtAccessToken, options);
//   res.cookie("refreshToken", refreshToken, options);

//   // Redirect to frontend
//   res.redirect("http://localhost:5173/home"); // Adjust this to your frontend route
// });
