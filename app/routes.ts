import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/auth", "routes/auth.tsx"),
<<<<<<< HEAD
  route("/upload", "routes/upload.tsx"),
  route("/result", "routes/result.tsx"),
  route("/jobs", "routes/jobs.tsx"),
  route("/post-job", "routes/post-job.tsx")
=======
  route("/upload", "routes/upload.tsx")  // ADD THIS LINE
>>>>>>> 04d6e0920d9ccd4f008fb17a986b834bba3a6665
] satisfies RouteConfig;