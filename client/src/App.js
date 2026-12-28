import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  Home,
  Register,
  Login,
  ErrorPage,
  Dashboard,
  EditBlogPage,
  ContactUs,
  BlogPage,
  CommentPage,
} from "./pages";
import {
  Navigation,
  Footer,
  ProtectedRoute,
  ScrollToTop,
  Toast,
} from "./components";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <main id="main" className="page" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/blog/:id" element={<BlogPage />} />
          <Route path="/add-comment/:blogId" element={
            <ProtectedRoute>
              <CommentPage />
            </ProtectedRoute>
          } />
          <Route path="/blog/edit-blog/:blogId" element={
            <ProtectedRoute>
              <EditBlogPage />
            </ProtectedRoute>
          } />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </main>
      <Footer />
      <Toast />
    </BrowserRouter>
  );
}

export default App;
