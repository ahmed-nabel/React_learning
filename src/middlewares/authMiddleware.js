import { redirect } from "react-router";

export default async function authMiddleware({ request }, next) {
  const token = localStorage.getItem("token");
  console.log("✅ middleware hit for:", request.url);

  if (!token) {
    throw redirect("/login");
  }

  // 🚀 continue to the next middleware or loader
  return next();
}
