import React, { useEffect, useState } from 'react'
import Cookies from 'js-cookie';
import { deleteMemoryApi, fetchHumans, fetchMemories, fetchPets } from '../../../api';
import { CircularProgress } from '@mui/material';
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

function MemoryTab({ memoryTitle }) {
    const token = Cookies.get("Token");
    const [showEditModal, setShowEditModal] = useState(false);
    const [humanData, setHumanData] = useState(null);
    const [petsData, setPetsData] = useState(null);
    const [isLoading, setIsloading] = useState(false);
    const [openMemoryModal, setOpenMemoryModal] = useState(false);
    const [selectedHumanData, setSelectedHumanData] = useState(null);
    const [selectedPetsData, setSelectedPetsData] = useState(null);
    const [memories, setMemories] = useState(null);
    const [updatedData, setUpdatedData] = useState(null);

    const handleHumanClick = (data) => {
        setSelectedHumanData(data);
        // setOpenMemoryModal(!openMemoryModal);
    }
    const handlePetsClick = (data) => {
        setSelectedPetsData(data);
    }
    const handleUpdateLifeMemories = (data) => {
        setShowEditModal(!showEditModal);
        setUpdatedData(data)
    };

    useEffect(() => {
        if (memoryTitle === 'Human') {
            fetchHumans(setHumanData, setIsloading, token);
            fetchMemories(setMemories,setIsloading, token, 'human')
        } else {
            fetchPets(setPetsData, setIsloading, token);
            fetchMemories(setMemories,setIsloading, token, 'pets')
        }
    }, []);
    const handleDelete = (data)=>{
        deleteMemoryApi(data?.memory_id,token)
    }
    return (
        <div >
            <div className="bg-white m-5 overflow-hiddne">
                <div className="row g-3 px-5 justify-content-start align-items-center">
                    <div className='py-2 user-list-header' style={{ display: 'flex', alignItems: 'center' }}>
                        <h4>
                            {memoryTitle === 'Human' ? 'LifeStone Users' : 'Pets'}
                        </h4>
                        <div
                            onClick={() => setOpenMemoryModal(!openMemoryModal)}>
                            <Button variant="contained" style={{ background: '#5bb4d6' }}>Add Memory</Button>
                        </div>
                    </div>
                    <div>
                        {
                            (isLoading ? <div style={{ textAlign: 'center' }}> <CircularProgress /></div> : memories && memories != null && memories.length > 0 ?
                            <TableContainer component={Paper} style={{ marginBottom: '20px' }}>
                                <Table aria-label="customized table">
                                    <TableHead>
                                        <TableRow>
                                            <StyledTableCell>Title</StyledTableCell>
                                            <StyledTableCell align="left">Bio</StyledTableCell>
                                            <StyledTableCell align="left">status</StyledTableCell>
                                            <StyledTableCell align="right">Actions</StyledTableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {memories && memories.length > 0 ? memories.map((row) => (
                                            <StyledTableRow key={row?.memory_id}>
                                                <StyledTableCell align="left">{row?.heading}</StyledTableCell>
                                                <StyledTableCell align="left" >{row?.bio}</StyledTableCell>
                                                <StyledTableCell align="left">{row?.status}</StyledTableCell>
                                                <StyledTableCell align="left">
                                                    <div className='actionsButton'>
                                                        <EditIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => handleUpdateLifeMemories(row)} />
                                                        <div style={{ width: '1px', background: 'black' }}></div>
                                                        <DeleteIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => handleDelete(row)} />
                                                    </div>
                                                </StyledTableCell>
                                            </StyledTableRow>
                                        )) : <StyledTableCell align="left">No Data Found</StyledTableCell>}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            :
                            <h2 className="secondaryHeading fw-bold">
                                <span className="primaryText">No Data Found</span>
                            </h2>)
                        }
                    </div>
                </div>
            </div>
            {
                (humanData || petsData || updatedData) &&
                <CreateMemoryModal
                    show={openMemoryModal}
                    modalHandler={() => {setOpenMemoryModal(!openMemoryModal); setUpdatedData(null)}}
                    title={memoryTitle}
                    data={memoryTitle === 'Human' ? humanData : petsData}
                    selectedData={memoryTitle === 'Human' ? selectedHumanData : selectedPetsData}
                    setSelectedData={memoryTitle === 'Human' ? setSelectedHumanData : selectedPetsData}
                    handleClick={memoryTitle === 'Human' ? handleHumanClick : handlePetsClick}
                    updatedData={updatedData}
                    setUpdatedData={setUpdatedData}
                />
            }
            {
                updatedData && 
                <UpdateMemoryModal
                    show={showEditModal}
                    modalHandler={() => {setShowEditModal(!showEditModal)}}
                    title={memoryTitle}
                    // data={memoryTitle === 'Human' ? humanData : petsData}
                    // selectedData={memoryTitle === 'Human' ? selectedHumanData : selectedPetsData}
                    // setSelectedData={memoryTitle === 'Human' ? setSelectedHumanData : selectedPetsData}
                    // handleClick={memoryTitle === 'Human' ? handleHumanClick : handlePetsClick}
                    updatedData={updatedData}
                    setUpdatedData={setUpdatedData}
                />
            }

        </div>
    )
}

export default MemoryTab;