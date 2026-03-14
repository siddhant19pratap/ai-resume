import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/auth", "routes/auth.tsx"),
  route("/upload", "routes/upload.tsx"),
  route("/result", "routes/result.tsx"),
  route("/jobs", "routes/jobs.tsx"),
  route("/post-job", "routes/post-job.tsx")
] satisfies RouteConfig;