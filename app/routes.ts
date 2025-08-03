import { type RouteConfig,route,layout } from "@react-router/dev/routes";
export default [
  Layout(File: "routes/admin/admin-layout.tsx", [
    route(Path: 'dashboard', File: 'routes/admin/dashboard.tsx'),
    route(Path: 'all-users', File: 'routes/admin/all-users.tsx')
    ]),
] satisfies RouteConfig;
