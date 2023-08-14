// ICONS
import { XCircleFill } from "react-bootstrap-icons";
// COMPONENTS
import UploadPicture from "./UploadPicture";

// COMPONENT FUNCTION
const DashboardSimpleModal = (props) => {
  // States

  // Handlers

  // Side Effects

  // Jsx
  return (
    <div
      className={`lsModal ${props.show ? "showLsModal" : ""}`}
      onClick={props.modalHandler}
    >
      <div
        className="lsModalContent simpleModalHeight"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lsModalCloseBtn" onClick={props.modalHandler}>
          <XCircleFill />
        </div>
        <div className="lsModalHeader">
          {props.modalFor === "uploadPicture" ? (
            <h4 className="lsModalTitle paragraphBold">
              Update <span className="primaryText">Picture</span>
            </h4>
          ) : (
            <h4 className="lsModalTitle paragraphBold">Search a Lifestone</h4>
          )}
        </div>
        <div className="lsModalBody">
          {props.modalFor === "uploadPicture" ? (
            <UploadPicture />
          ) : (
            "Search by scanning"
          )}
        </div>
        {/* <div className='lsModalFooter'>
        </div> */}
      </div>
    </div>
  );
};

export default DashboardSimpleModal;
