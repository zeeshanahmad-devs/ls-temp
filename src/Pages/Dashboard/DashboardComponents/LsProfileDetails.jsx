import React, { useState } from 'react';
// ICONS
import { ShareFill, GeoAltFill, ChevronBarExpand, ChevronBarContract } from 'react-bootstrap-icons';
// IMAGES
import rankBadge from "../../../Assets/img/rank.svg";


// COMPONENT FUNCTION
const LsProfileDetails = ({ rank }) => {
  // States
  const [expnadDetails, setExpandDetails] = useState(false);

  // Handlers
  const handleExpandDetails = () => {
    setExpandDetails(!expnadDetails);
  }


  // Jsx
  return (
    <div className='petLsProfileDetails customMarginTop'>
      {/* Header */}
      <div className='petLsProfileHeader row g-0 align-item-center px-4'>
        <div className='col-12 col-md-auto'>
          <div className='lsProfileHeaderTitle fw-bold'>
            <h2 className='fw-bold secondaryHeading'>
              Hazel
            </h2>
          </div>
        </div>
        <div className='col-12 col-sm-auto col-md-auto align-self-center fw-bold'>
          <span className='ms-md-2 me-1 paragraphStandard locationPin'>
            <GeoAltFill />
          </span>
          &#40;Location&#41;
          {rank ? (
            <>
              <span className='mx-2 paragraphStandard'>
                Rank A
              </span>
              <img src={rankBadge} alt='rank badge' />
            </>
          ) : null}
        </div>
        <div className='col-12 col-sm align-self-center'>
          <div className='lsInviteBtnIcon'>
            <div className='lsProfileDetailsInviteIcon'>
              <ShareFill />
            </div>
            <button className='btnBase primaryBg rounded-1 paragraphStandard'>Send Invite</button>
          </div>
        </div>
        <div className='col-12'>
          <p className='paragraphStandard'>Created by: _Shaan Rashid</p>
        </div>
      </div>
      {/* Body */}
      <div className='petLsProfileBody row g-0 justify-content-center align-item-center px-4'>
        <div className='col-12'>
          <p className='paragraphNormal'>
            This Timeline was created to remember and cherish the memories of a beloved family member, Jack David. He was a beautiful Person and will always have a special place in our hearts.
          </p>
        </div>
      </div>
      {/* Footer */}
      <div className='petLsProfileFooter row g-0 align-item-center px-4'>
        <div className='col-12 col-sm-auto'>
          <p className='paragraphStandard mb-0'><span className='primaryText'>Date of birth&#58; </span> 12 July 2007</p>
        </div>
        <div className='col-12 col-sm-auto mx-sm-4'>
          <p className='paragraphStandard mb-0'><span className='primaryText'>Departure date&#58; </span> 12 Jan 2023</p>
        </div>
        <div className='col-12 col-sm my-3 my-sm-0 lsProfileFooterExpandBtn'>
          <button className='paragraphStandard mb-0' onClick={handleExpandDetails}>Expand <span className='primaryText'>
            {expnadDetails ? <ChevronBarContract /> : <ChevronBarExpand />}
          </span>
          </button>
        </div>
        <div className={`col-12 dashboardBg p-3 p-md-4 mt-3 mt-md-4 ${expnadDetails ? 'lsProfileDetailsExpanded details' : 'details lsProfileDetailsClosed'}`}>
          <p className='paragraphStandard'>
            <span className='fw-bold'>Hazel </span>
            Jack David, passed away unexpectedly on December 30th, 2022 at Old Orchard Beach. She was only 43 years old. Her family is deeply saddened by her sudden death. Tamara was born on June 14, 1979.
          </p>
          <p className='paragraphStandard'>
            Tamara is survived by her father Kerry Harlow and step-mother Trudy Harlow, her mother Judy Lewis and step-father Scott Lewis; her children Skyler Harlow, Shawna Wright, and step-daughter Miranda Wright. Forever remembered by her siblings Christopher Harlow and his wife Gina Harlow, Sheena Jordan and her husband Austin Jordan, Joseph Lewis and his fiance Rachael Verrill, Cassandra Reeder, Kimberly Luxton and her husband Wade Luxton, Ross Baker, and Christina Herrick. She is also loved and remembered by her estranged husband Eric Wright, her grandmother Fern Bean and her husband Barry Morse, and her life long friend Karen Gray.
          </p>
          <p className='paragraphStandard'>
            Tamara was predeceased by her grandparents Myron and Evis Harlow as well as Richard Bean Sr. and Richard 	&#40;Ricky&#41; Bean Jr. Tamara was born at Stephen&#39;s Memorial Hospital in Norway, Maine. She grew up in Bryant Pond, Maine and attended Telstar high school. She later on attended Bernard&#39;s School of Hair Fashion.
          </p>
          <p className='paragraphStandard'>
            Tamara was a fun spirited soul who took on many passions. One of which included photography. She had incredible artistic talent. She found comfort and peace in capturing raw nature and using it to express herself. One of her favorite places was the ocean. More specifically, Bar Harbor. This has been one of her favorite places since she was a young child.
          </p>
          <p className='paragraphStandard'>
            Tamara was a beautiful person inside and out. Her smile was so stunning it would light up the whole room. She cared so deeply for the people around her. She was so kind and passionate. She made an impact on many lives. She will be forever missed. Until we meet again.
          </p>
        </div>
      </div>
    </div>
  )
}

export default LsProfileDetails