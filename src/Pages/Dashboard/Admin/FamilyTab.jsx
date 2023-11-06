import React, { useEffect, useState } from 'react'
import Cookies from 'js-cookie';
import { fetchFamilyMembers, fetchHumans, fetchMemories, fetchPets } from '../../../api';
import { CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Button } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CreateFamilyModal from './CreateFamilyModal';
import UpdateFamilyModal from './UpdateFamilyModal';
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

function FamilyTab({ memoryTitle }) {
    const token = Cookies.get("Token");
    const [showEditModal, setShowEditModal] = useState(false);
    const [humanData, setHumanData] = useState(null);
    const [petsData, setPetsData] = useState(null);
    const [isLoading, setIsloading] = useState(false);
    const [openMemoryModal, setOpenMemoryModal] = useState(false);

    const [memories, setMemories] = useState(null);
    const [updatedData, setUpdatedData] = useState(null);
    const [open, setOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 5;

    const [familyMember, setFamilyMembers] = useState([]);



    const handleUpdateFamilyMember = (data) => {
        setShowEditModal(!showEditModal);
        setUpdatedData(data)
    };


    const handlePageClick = (data) => {
        setCurrentPage(data.selected);
    };
    useEffect(() => {
        if (memoryTitle === 'Human') {
            fetchHumans(setHumanData, setIsloading, token);
            fetchMemories(setMemories, setIsloading, token, 'human')
        } else {
            fetchPets(setPetsData, setIsloading, token);
            fetchMemories(setMemories, setIsloading, token, 'pets')
        }
    }, []);
    const handleDelete = (data) => {
        // deleteMemoryApi(data?.memory_id, token)
    }
    const onApprove = () => {
        // const payload = {
        //     type: 'memories',
        //     is_public: 1
        // }
        // updateProfilePublic(selectedData?.memory_id, payload, token, setOpen)
    }
    useEffect(() => {
        fetchFamilyMembers(setFamilyMembers, token, setIsloading)
    }, [token])

    const offset = currentPage * itemsPerPage;
    const currentItems = familyMember?.data?.slice(offset, offset + itemsPerPage);

    return (
        <div >
            <div className="bg-white m-5 overflow-hiddne">
                <div className="row g-3 px-5 justify-content-start align-items-center">
                    <div className='py-2 user-list-header' style={{ display: 'flex', alignItems: 'center' }}>
                        <h4>
                            {memoryTitle === 'Family' ? 'Family Members' : ''}
                        </h4>
                        <div
                            onClick={() => setOpenMemoryModal(!openMemoryModal)}>
                            <Button variant="contained" style={{ background: '#5bb4d6' }}>Add Family Member</Button>
                        </div>
                    </div>
                    <div>
                        {
                            (isLoading ? <div style={{ textAlign: 'center' }}> <CircularProgress /></div> : familyMember?.data && familyMember?.data != null && familyMember?.data?.length > 0 ?
                                <div>
                                    <TableContainer component={Paper} style={{ marginBottom: '20px' }}>
                                        <Table aria-label="customized table">
                                            <TableHead>
                                                <TableRow>
                                                    <StyledTableCell>Name</StyledTableCell>
                                                    <StyledTableCell align="left">Bio</StyledTableCell>
                                                    <StyledTableCell align="left">Gender</StyledTableCell>
                                                    <StyledTableCell align="left">DOB</StyledTableCell>
                                                    <StyledTableCell align="left">DOD</StyledTableCell>
                                                    <StyledTableCell align="right">Actions</StyledTableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {currentItems && currentItems?.length > 0 ? currentItems?.map((row) => (
                                                    <StyledTableRow key={row?.family_id}>
                                                        <StyledTableCell align="left">{row?.name}</StyledTableCell>
                                                        <StyledTableCell align="left" >{row?.bio}</StyledTableCell>
                                                        <StyledTableCell align="left">{row?.gender}</StyledTableCell>
                                                        <StyledTableCell align="left">{row?.dob}</StyledTableCell>
                                                        <StyledTableCell align="left">{row?.dod}</StyledTableCell>
                                                        <StyledTableCell align="left">
                                                            <div className='actionsButton'>
                                                                <EditIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => handleUpdateFamilyMember(row)} />
                                                                <div style={{ width: '1px', background: 'black' }}></div>
                                                                <DeleteIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => handleDelete(row)} />
                                                            </div>
                                                        </StyledTableCell>
                                                    </StyledTableRow>
                                                )) : <StyledTableCell align="left">No Data Found</StyledTableCell>}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                    <Pagination  pageCount={Math.ceil(familyMember?.data?.length / itemsPerPage)} handlePageClick={handlePageClick}/>
                                </div>
                                :
                                <h2 className="secondaryHeading fw-bold" style={{ textAlign: 'center' }}>
                                    <span className="primaryText">No Data Found</span>
                                </h2>)
                        }
                    </div>
                </div>
            </div>
            {
                (familyMember?.data || updatedData) &&
                <CreateFamilyModal
                    show={openMemoryModal}
                    modalHandler={() => { setOpenMemoryModal(!openMemoryModal); setUpdatedData(null) }}
                    title={memoryTitle}
                    data={familyMember?.data}
                />
            }
            {
                updatedData &&
                <UpdateFamilyModal
                    show={showEditModal}
                    modalHandler={() => { setShowEditModal(!showEditModal) }}
                    title={memoryTitle}
                    updatedData={updatedData}
                    setUpdatedData={setUpdatedData}
                />
            }
            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Approve Status</DialogTitle>
                <DialogContent>
                    Are you sure you want to make this public?
                </DialogContent>
                <DialogActions>
                    <Button onClick={onApprove} color="primary">
                        Yes
                    </Button>
                    <Button onClick={() => setOpen(false)} color="primary">
                        No
                    </Button>

                </DialogActions>
            </Dialog>
        </div>
    )
}

export default FamilyTab;