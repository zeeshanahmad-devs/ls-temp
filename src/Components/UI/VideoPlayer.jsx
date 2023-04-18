import React from 'react';

const VideoPlayer = ({ source, control }) => {
  return (
    <div>
      <video controls={control} >
        <source src={source} type='video/mp4' />
      </video>
    </div>
  )
}

export default VideoPlayer