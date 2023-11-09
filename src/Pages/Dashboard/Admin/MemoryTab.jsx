import React, { useEffect, useState } from 'react'
import Cookies from 'js-cookie';
import { deleteMemoryApi, fetchAllMemories, fetchHumans, fetchMemories, fetchPets, updateMemoryStatus, updateProfilePublic } from '../../../api';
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
import CreateMemoryModal from './CreateMemoryModal';
import UpdateMemoryModal from './UpdateMemoryModal';
import moment from 'moment/moment';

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

function MemoryTab({ memoryTitle, selectedTab }) {
    const token = Cookies.get("Token");
    const [showEditModal, setShowEditModal] = useState(false);
    const [humanData, setHumanData] = useState(null);
    const [petsData, setPetsData] = useState(null);
    const [isLoading, setIsloading] = useState(false);
    const [openMemoryModal, setOpenMemoryModal] = useState(false);
    const [selectedHumanData, setSelectedHumanData] = useState(null);
    const [selectedPetsData, setSelectedPetsData] = useState(null);
    const [memories, setMemories] = useState([]);
    const [updatedData, setUpdatedData] = useState(null);
    const [selectedData, setSelectedData] = useState(null);
    const [open, setOpen] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);
    const [selectedAction, setSelectedAction] = useState(null)
    const [statusOpen, setStatusOpen] = useState(false)
    const [updateModalTitle, setUpdateModalTitle] = useState('Update Memory');
    const [createModalTitle, setCreateModalTitle] = useState('Create Memory');


    const handleHumanClick = (data) => {
        setSelectedHumanData(data);
        // setOpenMemoryModal(!openMemoryModal);
        setCreateModalTitle('Human');
        setOpenMemoryModal(true);
    }
    const handlePetsClick = (data) => {
        setSelectedPetsData(data);
        setCreateModalTitle('Pet');
        setOpenMemoryModal(true);
    }
    const handleUpdateLifeMemories = (data) => {
        setShowEditModal(!showEditModal);
        setUpdatedData(data)
        setUpdateModalTitle(data?.object_type === 'human' ? 'Human' : 'Pet' );
    };

    // useEffect(() => {
    //     if (memoryTitle === 'Human') {
    //         fetchHumans(setHumanData, setIsloading, token);
    //         fetchMemories(setMemories, setIsloading, token, 'human');
    //     } else {
    //         fetchPets(setHumanData, setIsloading, token);
    //         fetchMemories(setMemories, setIsloading, token, 'pets');
    //     }
    // }, []);

    useEffect(() => {
        fetchAllMemories(setMemories, setIsloading, token);
        fetchHumans(setHumanData, setIsloading, token);
        fetchPets(setPetsData, setIsloading, token);
    }, []);

    const handleDelete = (data) => {
        deleteMemoryApi(data?.memory_id, token)
    }
    const onApprove = () => {
        const payload = {
            type: 'memories',
            is_public: 1
        }
        updateProfilePublic(selectedData?.memory_id, payload, token, setOpen)
    }
    const handleClick = (row, action) => {
        setSelectedRow(row);
        setSelectedAction(action)
        return setStatusOpen(true)
    }

    const onApproveStatus = (selectedRow, selectedAction) => {
        const payload = {
            "status": selectedAction
        }
        updateMemoryStatus(selectedRow?.memory_id, payload, token)
    }
    return (
        <div >
            <div className="bg-white m-5 overflow-hiddne">
                <div className="row g-3 px-5 justify-content-start align-items-center">
                    <div className='py-2 user-list-header' style={{ display: 'flex', alignItems: 'center' }}>
                        <h4>
                            {memoryTitle === 'Human' ? 'Memories' : memoryTitle.toUpperCase() + " " + 'MEMORIES'}
                            {/* {memoryTitle.toUpperCase()} */}
                        </h4>
                        {/* LifeStone Users */}
                        <div
                        // onClick={() => setOpenMemoryModal(!openMemoryModal)}
                        >
                            <Button onClick={handleHumanClick} variant="contained" style={{ background: '#5bb4d6' }}>Add Human Memory</Button>
                            <Button
                                variant="contained"
                                style={{ background: '#5bb4d6' , marginLeft:'3px' }}
                                onClick={handlePetsClick}
                            >
                                Add Pet Memory
                            </Button>
                        </div>
                    </div>
                    <div>
                        {
                            (isLoading ? <div style={{ textAlign: 'center' }}> <CircularProgress /></div> : memories && memories.length > 0 ? (
                                <TableContainer component={Paper} style={{ marginBottom: '20px' }}>
                                    <Table aria-label="customized table">
                                        <TableHead>
                                            <TableRow>
                                                <StyledTableCell>Title</StyledTableCell>
                                                <StyledTableCell align="left">Bio</StyledTableCell>
                                                <StyledTableCell align="left">status</StyledTableCell>
                                                <StyledTableCell align="left">Memory Creation Date</StyledTableCell>
                                                <StyledTableCell align="left">Type</StyledTableCell>

                                                <StyledTableCell align="right">Actions</StyledTableCell>

                                                <StyledTableCell align="left">Profile</StyledTableCell>
                                                {/* <StyledTableCell align="center">Status Action</StyledTableCell> */}
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {memories && memories.length > 0 ? memories.map((row) => (
                                                <StyledTableRow key={row?.memory_id}>
                                                    <StyledTableCell align="left">{row?.heading}</StyledTableCell>
                                                    <StyledTableCell align="left" >{row?.bio}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.status}</StyledTableCell>
                                                    <StyledTableCell align="left">{moment(row?.created_at).format('DD-MM-YYYY')}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.object_type}</StyledTableCell>

                                                    <StyledTableCell align="left">
                                                        <div className='actionsButton'>
                                                            <EditIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => handleUpdateLifeMemories(row)} />
                                                            <div style={{ width: '1px', background: 'black' }}></div>
                                                            <DeleteIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => handleDelete(row)} />
                                                        </div>
                                                    </StyledTableCell>
                                                    <StyledTableCell align="left">
                                                        {row?.is_public ? <div className='btnBase' style={{ background: '#5cb491', textAlign: 'center', width: '45%' }}> Public</div> : <Button variant="contained" style={{ background: '#5bb4d6' }} onClick={() => { setOpen(true); setSelectedData(row) }}>Make Public</Button>}
                                                    </StyledTableCell>

                                                </StyledTableRow>
                                            )) : <StyledTableCell align="left">No Data Found</StyledTableCell>}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            )
                                : (
                                    <h2 className="secondaryHeading fw-bold" style={{ textAlign: 'center' }}>
                                        <span className="primaryText">No Data Found</span>
                                    </h2>
                                )
                            )
                        }
                    </div>
                </div>
            </div>
            {/* {
                (humanData || updatedData) &&
                <CreateMemoryModal
                    show={openMemoryModal}
                    modalHandler={() => { setOpenMemoryModal(!openMemoryModal); setUpdatedData(null) }}
                    title={memoryTitle}
                    // data={memoryTitle === 'Human' ? humanData : petsData}
                    data={humanData}
                    selectedData={memoryTitle === 'Human' ? selectedHumanData : selectedPetsData}
                    setSelectedData={memoryTitle === 'Human' ? setSelectedHumanData : selectedPetsData}
                    handleClick={memoryTitle === 'Human' ? handleHumanClick : handlePetsClick}
                    updatedData={updatedData}
                    setUpdatedData={setUpdatedData}
                />
            } */}

            {humanData && (
                <CreateMemoryModal
                    show={openMemoryModal}
                    modalHandler={() => {
                        setOpenMemoryModal(!openMemoryModal);
                        setUpdatedData(null);
                    }}
                    title={createModalTitle}
                    data={createModalTitle === 'Human' ? humanData : petsData}
                    selectedData={createModalTitle === 'Human' ? selectedHumanData : selectedPetsData}
                    setSelectedData={createModalTitle === 'Human' ? setSelectedHumanData : setSelectedPetsData}
                    handleClick={createModalTitle === 'Human' ? handleHumanClick : handlePetsClick}
                    updatedData={updatedData}
                    setUpdatedData={setUpdatedData}
                />
            )}

            {/* {
                updatedData &&
                <UpdateMemoryModal
                    show={showEditModal}
                    modalHandler={() => { setShowEditModal(!showEditModal) }}
                    title={memoryTitle}
                    // data={memoryTitle === 'Human' ? humanData : petsData}
                    // selectedData={memoryTitle === 'Human' ? selectedHumanData : selectedPetsData}
                    // setSelectedData={memoryTitle === 'Human' ? setSelectedHumanData : selectedPetsData}
                    // handleClick={memoryTitle === 'Human' ? handleHumanClick : handlePetsClick}
                    updatedData={updatedData}
                    setUpdatedData={setUpdatedData}
                />
            } */}
            {updatedData && (
                <UpdateMemoryModal
                    show={showEditModal}
                    modalHandler={() => setShowEditModal(!showEditModal)}
                    title={updateModalTitle}
                    data={updateModalTitle === 'Human' ? humanData : petsData}
                    selectedData={updateModalTitle === 'Human' ? selectedHumanData : selectedPetsData}
                    setSelectedData={updateModalTitle === 'Human' ? setSelectedHumanData : setSelectedPetsData}
                    handleClick={updateModalTitle === 'Human' ? handleHumanClick : handlePetsClick}
                    updatedData={updatedData}
                    setUpdatedData={setUpdatedData}
                />
            )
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

            <Dialog open={statusOpen} onClose={() => setStatusOpen(false)}>
                <DialogTitle> {selectedAction === 'approved' ? 'Approve' : 'Reject'} Status</DialogTitle>
                <DialogContent>
                    Are you sure you want to {selectedAction === 'approved' ? 'Approve' : 'Reject'} the status:
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setStatusOpen(false)} color="primary">
                        Cancel
                    </Button>
                    <Button onClick={() => onApproveStatus(selectedRow, selectedAction)} color="primary">
                        {selectedAction === 'approved' ? 'Approve' : 'Reject'}
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    )
}

export default MemoryTab;