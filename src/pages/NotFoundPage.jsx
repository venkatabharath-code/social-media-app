import { Link } from "react-router-dom";
import { FileQuestion } from "lucide-react";
import "./NotFoundPage.css";

const NotFoundPage = () => (
  <div className="not-found-root d-flex justify-content-center align-items-center">
    <div className="not-found-card d-flex flex-column align-items-center text-center">
      <FileQuestion className="not-found-icon" />
      <h1 className="not-found-title">Page not found</h1>
      <p className="not-found-sub">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/dashboard" className="not-found-btn">
        Back to Dashboard
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
