import React, { useEffect, useState } from 'react'
import { PlusCircleFill } from 'react-bootstrap-icons'
import CreateLifestoneModal from '../DashboardComponents/CreateLifestoneModal';
import UpdateLifestoneModal from '../DashboardComponents/UpdateLifeStonesModal';
import Cookies from 'js-cookie';
import { deleteHumansapi, fetchHumans, fetchPets, updateHumansapi } from '../../../api';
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
    const [showModal, setShowModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [humanData, setHumanData] = useState(null);
    const [petsData, setPetsData] = useState(null);
    const [isLoading, setIsloading] = useState(false);
    const [selectedData, setSelectedData] = useState(null);
    const [openMemoryModal, setOpenMemoryModal] = useState(false);
    const [selectedHumanData, setSelectedHumanData] = useState(null);
    const handleHumanClick = (data)=>{
        setSelectedHumanData(data);
        // setOpenMemoryModal(!openMemoryModal);
      }
      const handlePetsClick = (data)=>{
        setSelectedHumanData(data);
      }
    const handleCreateLifestone = () => {
        setShowModal(!showModal);
    };
    const handleUpdateLifestone = (data) => {
        setShowEditModal(!showEditModal);
        setSelectedData(data);
    };

    useEffect(() => {
        if (memoryTitle === 'Human') {
            fetchHumans(setHumanData, setIsloading, token);
        } else {
            fetchPets(setPetsData, setIsloading, token)
        }
    }, []);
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
                        {memoryTitle === 'Human' ?
                            (isLoading ? <div style={{ textAlign: 'center' }}> <CircularProgress /></div> : humanData && humanData != null && humanData.length > 0 ?
                                <TableContainer component={Paper} style={{ marginBottom: '20px' }}>
                                    <Table aria-label="customized table">
                                        <TableHead>
                                            <TableRow>
                                                <StyledTableCell>Name</StyledTableCell>
                                                <StyledTableCell align="left">Bio</StyledTableCell>
                                                <StyledTableCell align="left">DOB</StyledTableCell>
                                                <StyledTableCell align="left">DOD</StyledTableCell>
                                                <StyledTableCell align="left">Gender</StyledTableCell>
                                                <StyledTableCell align="left">Cemetery</StyledTableCell>
                                                <StyledTableCell align="left">Obituary cause</StyledTableCell>
                                                <StyledTableCell align="left">Prefered charities</StyledTableCell>
                                                <StyledTableCell align="left">US veteran</StyledTableCell>
                                                <StyledTableCell align="right">Actions</StyledTableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {humanData && humanData.length > 0 ? humanData.map((row) => (
                                                <StyledTableRow key={row?.human_id}>
                                                    <StyledTableCell align="left">{row?.name}</StyledTableCell>
                                                    <StyledTableCell align="left" >{row?.bio}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.dob}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.dod}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.gender}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.name_of_cemetery}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.obituary_cause}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.prefered_charities}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.us_veteran}</StyledTableCell>
                                                    <StyledTableCell align="left">
                                                        <div className='actionsButton'>
                                                            <EditIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => handleUpdateLifestone(row)} />
                                                            <div style={{ width: '1px', background: 'black' }}></div>
                                                            <DeleteIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => deleteHumansapi(row?.human_id, token)} />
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
                            :
                            (isLoading ? <div style={{ textAlign: 'center' }}> <CircularProgress /></div> : petsData && petsData != null && humanData?.length > 0 ?
                                <TableContainer component={Paper} style={{ marginBottom: '20px' }}>
                                    <Table aria-label="customized table">
                                        <TableHead>
                                            <TableRow>
                                                <StyledTableCell>Name</StyledTableCell>
                                                <StyledTableCell align="left">Bio</StyledTableCell>
                                                <StyledTableCell align="left">DOB</StyledTableCell>
                                                <StyledTableCell align="left">DOD</StyledTableCell>
                                                <StyledTableCell align="left">Gender</StyledTableCell>
                                                <StyledTableCell align="left">Cemetery</StyledTableCell>
                                                <StyledTableCell align="left">Obituary cause</StyledTableCell>
                                                <StyledTableCell align="left">Prefered charities</StyledTableCell>
                                                <StyledTableCell align="left">US veteran</StyledTableCell>
                                                <StyledTableCell align="right">Actions</StyledTableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {petsData && petsData?.length > 0 ? petsData.map((row) => (
                                                <StyledTableRow key={row?.human_id}>
                                                    <StyledTableCell align="left">{row?.name}</StyledTableCell>
                                                    <StyledTableCell align="left" >{row?.bio}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.dob}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.dod}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.gender}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.name_of_cemetery}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.obituary_cause}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.prefered_charities}</StyledTableCell>
                                                    <StyledTableCell align="left">{row?.us_veteran}</StyledTableCell>
                                                    <StyledTableCell align="left">
                                                        <div className='actionsButton'>
                                                            <EditIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => handleUpdateLifestone(row)} />
                                                            <div style={{ width: '1px', background: 'black' }}></div>
                                                            <DeleteIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => deleteHumansapi(row?.human_id, token)} />
                                                        </div>
                                                    </StyledTableCell>
                                                </StyledTableRow>
                                            )) : <StyledTableCell align="center">No Data Found</StyledTableCell>}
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
            <CreateLifestoneModal
                show={showModal}
                modalHandler={handleCreateLifestone}
                title="Create a Lifestone"
                modalFor="createLifestone"
            />
            {
                selectedData !== null && <UpdateLifestoneModal
                    show={showEditModal}
                    modalHandler={handleUpdateLifestone}
                    data={selectedData}
                    setData={setSelectedData}
                    title="Edit a Lifestone"
                    modalFor="editLifestone"
                />
            }
            <CreateMemoryModal
                show={openMemoryModal}
                modalHandler={() => setOpenMemoryModal(!openMemoryModal)}
                title={memoryTitle}
                data={memoryTitle === 'Human' ? humanData : petsData}
                setData={memoryTitle === 'Human' ? setHumanData : setPetsData}
                selectedData={selectedHumanData}
                setSelectedData={setSelectedHumanData}
                handleClick={memoryTitle === 'Human' ? handleHumanClick : handlePetsClick}
            />

        </div>
    )
}

export default MemoryTab;