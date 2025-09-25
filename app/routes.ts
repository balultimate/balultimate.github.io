import {
  type RouteConfig,
  index,
  route,
  layout,
  prefix } from "@react-router/dev/routes";

export default [
  index("./routes/_index.tsx"),
  route("tournaments", "./routes/tournaments.tsx"),
  route("rounds", "./routes/rounds.tsx"),
  route("games", "./routes/games.tsx"),
  route("404", "./routes/404.tsx"),
  layout("./routes/staff/layout.tsx", 
    prefix("staff", [
      index("./routes/staff/_index.tsx"),
      route("tournaments", "./routes/staff/tournaments.tsx"),
      route("rounds", "./routes/staff/rounds.tsx"),
      route("games", "./routes/staff/games.tsx")
    ])
  )
] satisfies RouteConfig;
