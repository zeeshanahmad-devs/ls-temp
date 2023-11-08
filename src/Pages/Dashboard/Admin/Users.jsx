import React, { useState } from 'react'
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Button, Dialog, DialogContent, DialogTitle, TextField } from '@mui/material';
import CreateUsers from './CreateUsers';
import EditUsers from './EditUser';
import { addUserByAdminApi, fetchAllUsers } from '../../../api';
import Cookies from 'js-cookie';
import { useEffect } from 'react';
import Pagination from './Pagination';
const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: '#5bb4d6',
        color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
    },
}));
const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));
function Users() {

    // const [users, setUsers] = useState(
    //     JSON.parse(sessionStorage.getItem('users')) || []
    // );
    const [users, setUsers] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editedUser, setEditedUser] = useState(null);
    const [editedUserIndex, setEditedUserIndex] = useState(null);
    const [isAddingUser, setIsAddingUser] = useState(false);
    const [newUser, setNewUser] = useState({
        firstName: '',
        lastName: '',
        email: '',
        role_id: '',
        password: '',
        retypePassword: '',
    });

    const [userData, setUserData] = useState([]);
    const [loading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState(null);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 5;
    const token = Cookies.get("Token");

    const handleEditClick = (user, index) => {
        setIsEditing(true);
        setEditedUser(user);
        setEditedUserIndex(index);
    };
    const updateUser = (e) => {
        e.preventDefault();
        const updatedUsers = [...users];
        updatedUsers[editedUserIndex] = editedUser;
        setUsers(updatedUsers);
        sessionStorage.setItem('users', JSON.stringify(updatedUsers));
        setIsEditing(false);
    };
    const deleteUser = (index) => {
        const updatedUsers = [...users];
        updatedUsers.splice(index, 1);
        setUsers(updatedUsers);
        sessionStorage.setItem('users', JSON.stringify(updatedUsers));
    };
    const addUser = (e) => {
        e.preventDefault();
        // addUserByAdminApi(newUser,setErrors,token);
        const updatedUsers = [...users, newUser];
        setUsers(updatedUsers);
        sessionStorage.setItem('users', JSON.stringify(updatedUsers));
        setIsAddingUser(false);
        setNewUser({
            firstName: '',
            lastName: '',
            email: '',
            role_id: '',
            password: '',
            retypePassword: '',
        });
    };
    useEffect(() => {
        fetchAllUsers(setUserData, setIsLoading, token)
    }, [token])

    const handlePageClick = (data) => {
        setCurrentPage(data.selected);
      };
      const offset = currentPage * itemsPerPage;
      const currentItems = userData?.slice(offset, offset + itemsPerPage);

    return (
        <div className="bg-white m-5 overflow-hiddne">
            <div className="row g-3 px-5 justify-content-start align-items-center">
                <div className='py-2 user-list-header' style={{ display: 'flex', alignItems: 'center' }}>
                    <h4>
                        Users List
                    </h4>
                    <div>
                        <Button variant="contained" style={{ background: '#5bb4d6' }} onClick={() => setIsAddingUser(true)}>Add User</Button>
                    </div>
                </div>

                <div>
                    {userData ?
                        <div>
                            <TableContainer component={Paper} style={{ marginBottom: '20px' }}>
                                <Table aria-label="customized table">
                                    <TableHead>
                                        <TableRow>
                                            <StyledTableCell>First Name</StyledTableCell>
                                            <StyledTableCell align="left">Last Name</StyledTableCell>
                                            <StyledTableCell align="left">Email</StyledTableCell>
                                            <StyledTableCell align="left">Is Verified</StyledTableCell>
                                            <StyledTableCell align="left">Role</StyledTableCell>
                                            {/* <StyledTableCell align="right">Actions</StyledTableCell> */}
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {currentItems.map((row, ind) => (
                                            <StyledTableRow key={ind}>
                                                <StyledTableCell align="left">{row?.fname}</StyledTableCell>
                                                <StyledTableCell align="left" >{row?.lname}</StyledTableCell>
                                                <StyledTableCell align="left">{row?.email}</StyledTableCell>
                                                <StyledTableCell align="left">{row?.mobile_otp_verified === true ? 'Verified' : 'Not Verified'}</StyledTableCell>
                                                <StyledTableCell align="left">{row?.user_role}</StyledTableCell>
                                                {/* <StyledTableCell align="left">
                                                    <div className='actionsButton'>
                                                        <EditIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => handleEditClick(row, ind)} />
                                                        <div style={{ width: '1px', background: 'black' }}></div>
                                                        <DeleteIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => deleteUser(ind)} />
                                                    </div>
                                                </StyledTableCell> */}
                                            </StyledTableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <Pagination pageCount={Math.ceil(userData?.length / itemsPerPage)} handlePageClick={handlePageClick} />
                        </div>
                        :
                        <h2 className="secondaryHeading fw-bold" style={{ textAlign: 'center' }}>
                            <span className="primaryText">No Data Found</span>
                        </h2>
                    }
                </div>
            </div>
            <CreateUsers
                show={isAddingUser}
                modalHandler={() => setIsAddingUser(false)}
                addUser={addUser}
                newUser={newUser}
                setNewUser={setNewUser}
            />
            {editedUser && <EditUsers
                show={isEditing}
                modalHandler={() => setIsEditing(false)}
                updateUser={updateUser}
                editedUser={editedUser}
                setEditedUser={setEditedUser}
            />}
        </div>
    )
}

export default Users