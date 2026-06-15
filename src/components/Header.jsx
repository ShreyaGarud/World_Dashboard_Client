import { FaGlobeAmericas } from "react-icons/fa";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="left-section">
          <div className="icon-box">
            <FaGlobeAmericas size={45} />
          </div>

          <div>
            <h1 className="title">World Dashboard</h1>

            <p className="subtitle">
              One dashboard for exploring the world's key metrics
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Header;