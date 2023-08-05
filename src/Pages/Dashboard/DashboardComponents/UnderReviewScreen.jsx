import React from "react";
// COMPONENTS
import DashboardNav from "./DashNav/DashboardNav";
// ICONS
import { FileEarmarkCheck } from "react-bootstrap-icons";
import { Link } from "react-router-dom";

const UnderReviewScreen = () => {
  return (
    <div className="dashboardBody pb-md-5 pb-4">
      <DashboardNav />
      <div className="customContainer">
        <div className="row g-0 justify-content-center align-items-center uderReviewBox">
          <div className="col-12 col-md-6 col-lg-5 col-xl-4">
            <div className="underReviewWrapper">
              <div className="underReviewIcons">
                <FileEarmarkCheck />
              </div>
              <h3 className="tertiaryHeading text-center">
                Your Post is <span className="primaryText">under review</span>
              </h3>
              <p className="paragraphStandard text-center">
                Wo We will keep you updated on when it is ready for publication.
              </p>
              <Link to="/lifestones">
                <button className="btnBase primaryBg mt-4 mt-md-5 w-100 rounded-1">
                  Back to Lifestone
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnderReviewScreen;
