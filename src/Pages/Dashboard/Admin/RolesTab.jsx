import React, { useEffect, useState } from 'react'
import Cookies from 'js-cookie';
import { fetchUsers } from '../../../api';
import { Button, CircularProgress } from '@mui/material';
import UsersTable from './UsersTable';
import CreateUsersModal from './CreateUsersModal';

function RolesTab() {
    const [showModal, setShowModal] = useState(false);
    const [users, setUsers] = useState(null);
    const [isLoading, setIsloading] = useState(false);
    const [openCreateUsersModal,setOpenCreateUsersModal] = useState(false);
    const token = Cookies.get("Token");
    const handleCreateLifestone = () => {
      setShowModal(!showModal);
      setOpenCreateUsersModal(!openCreateUsersModal);
    };
  
    useEffect(() => {
      fetchUsers(setUsers,setIsloading,token);
    }, []);
  return (
    <div >
        <div className="bg-white m-5 overflow-hiddne">
          <div className="row g-3 px-5 justify-content-start align-items-center">
          <div className='py-2 user-list-header' style={{display:'flex',alignItems:'center'}}>
              <h4>
                Roles List
              </h4>
              {/* <div>
                <Button variant="contained" onClick={handleCreateLifestone} style={{background:'#5bb4d6'}}>Add User</Button>
              </div> */}
            </div>
            <div>
              {
                isLoading ? <div style={{textAlign:'center'}}><CircularProgress/></div> : users && users !== null && users.length > 0 ?
                <UsersTable rows={users}/>
                : 
                  <h2 className="secondaryHeading fw-bold" style={{textAlign:'center'}}>
                    <span className="primaryText">No Data Found</span>
                  </h2>
              }
            </div>
          </div>
        </div>
        <CreateUsersModal
          show={openCreateUsersModal}
          modalHandler={()=>setOpenCreateUsersModal(!openCreateUsersModal)}
          title="Create a User"
          modalFor="createLifestone"
        />
      </div>
  )
}

export default RolesTab