import React from 'react';
// ICONS
import { XCircleFill } from 'react-bootstrap-icons';

// COMPONENTS
import CreateLifestoneForm from './CreateLifestoneForm';
import CreateMemoryForm from './CreateMemoryForm';


// COMPONENT FUNCTION
const CreateLifestoneModal = props => {
  // States



  // Handlers


  // Jsx
  return (
    <div className={`lsModal ${props.show ? 'showLsModal' : ''}`} onClick={props.modalHandler}>
      <div className='lsModalContent' onClick={e => e.stopPropagation()}>
        <div className='lsModalCloseBtn' onClick={props.modalHandler}>
          <XCircleFill />
        </div>
        <div className='lsModalHeader'>
          {props.modalFor === "createMemory" ?
            <h4 className='lsModalTitle paragraphBold'>Create a <span className='primaryText'>memory</span></h4> : <h4 className='lsModalTitle paragraphBold'>Create a Lifestone</h4>
          }
        </div>
        <div className='lsModalBody'>
          {
            props.modalFor === "createLifestone" ?
              <CreateLifestoneForm onClose={props.modalHandler}/> : <CreateMemoryForm />
          }
        </div>
        {/* <div className='lsModalFooter'>
        </div> */}
      </div>
    </div>
  )
}

export default CreateLifestoneModal