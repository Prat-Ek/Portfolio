import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "../pages/HomePage";
import AboutUs from "../pages/AboutUs";
import Skills from "../pages/Skills";
import Experience from "../pages/Experience";
import Contact from "../pages/Contact";
import Projects from "../pages/Projects";
import LoginPage from "../pages/auth/LoginPage";
import AdminLayout from "../pages/admin/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import Profile from "../pages/admin/Profile";
import AdminSkills from "../pages/admin/AdminSkills";
import AdminProjects from "../pages/admin/AdminProjects";
import AdminExperience from "../pages/admin/AdminExperience";
import AdminMessages from "../pages/admin/AdminMessages";
import AdminAbout from "../pages/admin/AdminAbout";
import AuthProvider from "../lib/provider/AuthProvider";

const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { path: "", Component: Dashboard },
      { path: "skills", Component: AdminSkills },
      { path: "projects", Component: AdminProjects },
      { path: "experience", Component: AdminExperience },
      { path: "messages", Component: AdminMessages },
      { path: "profile", Component: Profile },
      { path: "about", Component: AdminAbout },
    ],
  },
  { path: "/", Component: HomePage },
  { path: "/about", Component: AboutUs },
  { path: "/skills", Component: Skills },
  { path: "/projects", Component: Projects },
  { path: "/experience", Component: Experience },
  { path: "/contact", Component: Contact },
]);

const RouterConfig = () => {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
};

export default RouterConfig;