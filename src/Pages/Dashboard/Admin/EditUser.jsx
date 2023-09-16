import React from 'react'
import { XCircleFill } from 'react-bootstrap-icons';

function EditUsers(props) {
    const {editedUser, setEditedUser} = props;
    return (
        <div >
            <div className={`lsModal ${props.show ? 'showLsModal' : ''}`} onClick={props.modalHandler}>
                <div className='lsModalContent' onClick={e => e.stopPropagation()}>
                    <div className='lsModalCloseBtn' onClick={props.modalHandler}>
                        <XCircleFill />
                    </div>
                    <div className='lsModalBody'>

                        <div className="createLsWrapper" style={{marginTop:'40px'}}>
                            <div className="row g-3 justify-content-center align-items-center">
                                <form className="w-100 normalText" onSubmit={(e) => {props.updateUser(e) }}>
                                <h4>Edit User</h4>
                                    <div className="col-12 mb-3 mb-md-4">
                                        <label htmlFor="fName" className="mb-1 paragraphStandard">
                                            First Name
                                        </label>
                                        <input
                                            id="fName"
                                            type="text"
                                            className="form-control w-100 paragraphStandard"
                                            name="fName"
                                            placeholder="First Name"
                                            value={editedUser?.fname || ''}
                                            onChange={(e) => setEditedUser({ ...editedUser, fname: e.target.value })}
                                        />
                                    </div>
                                    <div className="col-12 mb-3 mb-md-4">
                                        <label htmlFor="lName" className="mb-1 paragraphStandard">
                                            Last Name
                                        </label>
                                        <input
                                            id="lName"
                                            type="text"
                                            className="form-control w-100 paragraphStandard"
                                            name="lName"
                                            placeholder="Last Name"
                                            value={editedUser?.lname || ''}
                                            onChange={(e) => setEditedUser({ ...editedUser, lname: e.target.value })}
                                        />
                                    </div>
                                    <div className="col-12 mb-3 mb-md-4">
                                        <label htmlFor="email" className="mb-1 paragraphStandard">
                                            Email
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            className="form-control w-100 paragraphStandard"
                                            name="email"
                                            placeholder="Email"
                                            value={editedUser?.email || ''}
                                            onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                                        />
                                    </div>
                                    <div className="col-12 mb-3 mb-md-4">
                                        <label htmlFor="phone" className="mb-1 paragraphStandard">
                                            Phone
                                        </label>
                                        <input
                                            id="phone"
                                            type="text"
                                            className="form-control w-100 paragraphStandard"
                                            name="phone"
                                            placeholder="Phone"
                                            value={editedUser?.phone || ''}
                                            onChange={(e) => setEditedUser({ ...editedUser, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="col-12">
                                        <button className="btnBase btnPrimary w-100">
                                            Edit User
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EditUsers