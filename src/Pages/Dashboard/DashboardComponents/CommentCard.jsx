import React from 'react';
// IMAGES
import tanDog from "../../../Assets/img/tanDog.jpg";

const CommentCard = (props) => {
  return (
    <div className='commentCardWrapper'>
      <div className='commentCardImg'>
        <div className='commentCardImgBox'>
          <img src={tanDog} alt='profile' />
        </div>
      </div>
      <div className='commentCardTitle'>
        <div className='commentCardTitleBox'>
          <h5>Lolo <span className='postTime ms-1'>20 mins ago</span></h5>
        </div>
      </div>
      <div className='commentCardComment'>
        <p className='mb-0 paragraphStandard'>
          rpis enim non tellus sociis lectus porttitor risus. Enim quisque posuere integer eu velit. rpis enim non tellus sociis lectus porttitor risus. Enim quisque posuere integer eu velit.
        </p>
      </div>
    </div>
  )
}

export default CommentCard