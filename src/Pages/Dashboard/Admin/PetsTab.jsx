import React, { useEffect, useState } from 'react'
import Cookies from 'js-cookie';
import { deletePetsapi, fetchPets, fetchSinglePet, updateProfilePublic } from '../../../api';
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
import UpdatePetsStoneModal from '../DashboardComponents/UpdatePetsStone';
import CreatePetsLifstonesModal from '../DashboardComponents/CreatePetsLifstonesModal';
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

function PetsTab() {
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [humanData, setHumanData] = useState(null);
  const [isLoading, setIsloading] = useState(false);
  const [selectedData, setSelectedData] = useState(null);
  const [open, setOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 5;
  const token = Cookies.get("Token");

  const handleCreateLifestone = () => {
    setShowModal(!showModal);
  };
  const show = () => { setShowEditModal(!showEditModal); }

  const handleUpdateLifestone = (data) => {
    fetchSinglePet(data?.pet_id, setSelectedData, setIsloading, token, show)
  };
  const onApprove = () => {
    const payload = {
      type: 'pets',
      is_public: 1
    }
    updateProfilePublic(selectedData?.pet_id, payload, token, setOpen)
  }

  useEffect(() => {
    fetchPets(setHumanData, setIsloading, token);
  }, []);
  const handlePageClick = (data) => {
    setCurrentPage(data.selected);
  };
  const offset = currentPage * itemsPerPage;
  const currentItems = humanData?.slice(offset, offset + itemsPerPage);
  return (
    <div >
      <div className="bg-white m-5 overflow-hiddne">
        <div className="row g-3 px-5 justify-content-start align-items-center">
          <div className='py-2 user-list-header' style={{ display: 'flex', alignItems: 'center' }}>
            <h4>
              Pets List
            </h4>
            <div
              onClick={handleCreateLifestone}>
              <Button variant="contained" style={{ background: '#5bb4d6' }}>Add Pet</Button>
            </div>
          </div>
          <div>
            {
              isLoading ? <div style={{ textAlign: 'center' }}> <CircularProgress /></div> : humanData && humanData != null && humanData.length > 0 ?
                <div>
                  <TableContainer component={Paper} style={{ marginBottom: '20px' }}>
                    <Table aria-label="customized table">
                      <TableHead>
                        <TableRow>
                          <StyledTableCell>Name</StyledTableCell>
                          <StyledTableCell align="left">Bio</StyledTableCell>
                          <StyledTableCell align="left">DOB</StyledTableCell>
                          <StyledTableCell align="left">DOD</StyledTableCell>
                          <StyledTableCell align="left">Gender</StyledTableCell>
                          <StyledTableCell align="left">Breed</StyledTableCell>
                          <StyledTableCell align="right">Actions</StyledTableCell>
                          <StyledTableCell align="left">Profile</StyledTableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {currentItems && currentItems.length > 0 ? currentItems.map((row) => (
                          <StyledTableRow key={row?.pet_id}>
                            <StyledTableCell align="left">{row?.name}</StyledTableCell>
                            <StyledTableCell align="left" >{row?.bio}</StyledTableCell>
                            <StyledTableCell align="left">{row?.dob}</StyledTableCell>
                            <StyledTableCell align="left">{row?.dod}</StyledTableCell>
                            <StyledTableCell align="left">{row?.gender}</StyledTableCell>
                            <StyledTableCell align="left">{row?.breed}</StyledTableCell>
                            <StyledTableCell align="left">
                              <div className='actionsButton'>
                                <EditIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => handleUpdateLifestone(row)} />
                                <div style={{ width: '1px', background: 'black' }}></div>
                                <DeleteIcon style={{ cursor: 'pointer', color: '#5bb4d6' }} onClick={() => deletePetsapi(row?.pet_id, token)} />
                              </div>
                            </StyledTableCell>
                            <StyledTableCell align="left">
                              {row?.is_public ? <div className='btnBase' style={{ background: '#5cb491', textAlign: 'center' }}> Public</div> : <Button variant="contained" style={{ background: '#5bb4d6' }} onClick={() => { setOpen(true); setSelectedData(row) }}>Make Public</Button>}
                            </StyledTableCell>
                          </StyledTableRow>
                        )) : <StyledTableCell align="left">No Data Found</StyledTableCell>}
                      </TableBody>
                    </Table>
                  </TableContainer>
                  <Pagination pageCount={Math.ceil(humanData?.length / itemsPerPage)} handlePageClick={handlePageClick} />
                </div>
                :
                <h2 className="secondaryHeading fw-bold" style={{ textAlign: 'center' }}>
                  <span className="primaryText">No Data Found</span>
                </h2>
            }
          </div>
        </div>
      </div>
      <CreatePetsLifstonesModal
        show={showModal}
        modalHandler={handleCreateLifestone}
        title="Create a Lifestone"
        modalFor="createLifestone"
      />
      {
        selectedData !== null && <UpdatePetsStoneModal
          show={showEditModal}
          modalHandler={() => setShowEditModal(!showEditModal)}
          data={selectedData}
          setData={setSelectedData}
          title="Edit a Lifestone"
          modalFor="editLifestone"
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

export default PetsTab