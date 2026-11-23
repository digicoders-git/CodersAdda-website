import Home from "../pages/Home";
import AboutApp from "../pages/AboutApp";
import AboutUs from "../pages/AboutUs";
import Services from "../pages/Services";
import Blogs from "../pages/Blogs";
import BlogDetails from "../pages/BlogDetails";
import Privacy from "../pages/Privacy";
import Terms from "../pages/Terms";
import Refund from "../pages/Refund";
import Disclaimer from "../pages/Disclaimer";
import DownloadApp from "../pages/Download";
import CategoryDetails from "../pages/CategoryDetails";
import ContactUs from "../pages/ContactUs";

export const routes = [
  { path: "/", element: <Home />, name: "Home" },
  { path: "/blogs", element: <Blogs />, name: "Blogs" },
  { path: "/blog/:id", element: <BlogDetails />, name: "Blog Details" },
  { path: "/services", element: <Services />, name: "Our Services" },
  { path: "/about-app", element: <AboutApp />, name: "About App" },
  { path: "/about-us", element: <AboutUs />, name: "About Us" },
  { path: "/contact", element: <ContactUs />, name: "Contact Us" },
  { path: "/privacy", element: <Privacy />, name: "Privacy and Policy" },
  { path: "/terms", element: <Terms />, name: "Terms and Condition" },
  { path: "/refund", element: <Refund />, name: "Refund Policy" },
  { path: "/disclaimer", element: <Disclaimer />, name: "Disclaimer" },
  { path: "/download", element: <DownloadApp />, name: "Download" },
  { path: "/cat-details", element: <CategoryDetails />, name: "Category Details" },
  { path: "/category-details", element: <CategoryDetails />, name: "Category Details" },
  { path: "/category-details/:id", element: <CategoryDetails />, name: "Category Details" },
];
