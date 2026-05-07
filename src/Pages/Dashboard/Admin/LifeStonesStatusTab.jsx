import React, { useEffect, useState } from 'react';
import { PlusCircleFill, XCircleFill } from 'react-bootstrap-icons';
import CreateLifestoneModal from '../DashboardComponents/CreateLifestoneModal';
import UpdateLifestoneModal from '../DashboardComponents/UpdateLifeStonesModal';
import Cookies from 'js-cookie';
import {
	deleteHumansapi,
	fetchHumans,
	fetchLifeStonesStatusPets,
	fetchLifeStonesStatusUsers,
	updateHumansapi,
	changeStoneStatus,
} from '../../../api';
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
import Pagination from './Pagination';
import { CustomLoadingButton, RoundCornerButton } from '../../../Components/shared/CustomButtons';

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

const LifeStonesStatusTab = ({ title, type }) => {
	const [showModal, setShowModal] = useState(false);
	const [showEditModal, setShowEditModal] = useState(false);
	const [humanData, setHumanData] = useState(null);
	const [isLoading, setIsloading] = useState(false);
	const [isActionLoading, setActionLoading] = useState(false);
	const [selectedData, setSelectedData] = useState(null);
	const [open, setOpen] = useState(null);
	const [isButtonDisabled, setIsButtonDisabled] = useState(false);
	const [selectedRow, setSelectedRow] = useState(null);
	const [selectedAction, setSelectedAction] = useState(null);
	const [currentPage, setCurrentPage] = useState(0);
	const itemsPerPage = 5;
	const token = Cookies.get('Token');

	const handleCreateLifestone = () => {
		setShowModal(!showModal);
	};
	const handleUpdateLifestone = (data) => {
		setShowEditModal(!showEditModal);
		setSelectedData(data);
	};
	const fetchData = () => {
		if (type === 'human') {
			fetchLifeStonesStatusUsers(setHumanData, setIsloading, token, title);
		} else {
			fetchLifeStonesStatusPets(setHumanData, setIsloading, token, title);
		}
	};

	useEffect(() => {
		fetchData();
	}, []);

	const handleClick = (row, action) => {
		setSelectedRow(row);
		setSelectedAction(action);
		return setOpen(true);
	};
	const onApprove = (selectedRow, selectedAction) => {
		setActionLoading(true);
		const payload = {
			status: selectedAction,
		};
		if (type === 'human') {
			changeStoneStatus(
				'human',
				selectedRow?.human_id,
				payload,
				setOpen,
				setIsButtonDisabled,
				token,
				setActionLoading,
				fetchData
			);
		} else {
			changeStoneStatus(
				'pet',
				selectedRow?.pet_id,
				payload,
				setOpen,
				setIsButtonDisabled,
				token,
				setActionLoading,
				fetchData
			);
		}
	};
	const handlePageClick = (data) => {
		setCurrentPage(data.selected);
	};
	const offset = currentPage * itemsPerPage;
	const currentItems = humanData?.slice(offset, offset + itemsPerPage);
	return (
		<div>
			<div className='bg-white m-5 overflow-hiddne p-4'>
				<div className='row g-3 px-5 justify-content-start align-items-center'>
					<div className='py-2 user-list-header' style={{ display: 'flex', alignItems: 'center' }}>
						<h4>{title.charAt(0).toUpperCase() + title.slice(1)} LifeStone</h4>
						{/* <div 
                  onClick={handleCreateLifestone}>
                <Button variant="contained" style={{background:'#5bb4d6'}}>Add LifeStone</Button>
              </div> */}
					</div>
					<div>
						{isLoading ? (
							<div style={{ textAlign: 'center' }}>
								{' '}
								<CircularProgress />
							</div>
						) : humanData && humanData != null && humanData.length > 0 ? (
							<div>
								<TableContainer component={Paper} style={{ marginBottom: '20px' }}>
									<Table aria-label='customized table'>
										<TableHead>
											<TableRow>
												<StyledTableCell>Name</StyledTableCell>
												<StyledTableCell
													align='left'
													sx={{ width: '15%', wordBreak: 'break-all' }}>
													Bio
												</StyledTableCell>
												<StyledTableCell align='left'>DOB</StyledTableCell>
												<StyledTableCell align='left'>DOD</StyledTableCell>
												<StyledTableCell align='left'>Gender</StyledTableCell>
												{type === 'human' && (
													<>
														{' '}
														<StyledTableCell align='left'>Cemetery</StyledTableCell>
														<StyledTableCell align='left'>Obituary cause</StyledTableCell>
														<StyledTableCell align='left'>
															Prefered charities
														</StyledTableCell>
														<StyledTableCell align='left'>US veteran</StyledTableCell>
													</>
												)}
												{type === 'pets' && (
													<StyledTableCell align='left'>Breed</StyledTableCell>
												)}
												<StyledTableCell align='right'>Stauts</StyledTableCell>
												<StyledTableCell align='center'>Actions</StyledTableCell>
											</TableRow>
										</TableHead>
										<TableBody>
											{currentItems && currentItems.length > 0 ? (
												currentItems.map((row) => (
													<StyledTableRow key={row?.human_id}>
														<StyledTableCell align='left'>{row?.name}</StyledTableCell>
														<StyledTableCell
															align='left'
															sx={{ width: '15%', wordBreak: 'break-all' }}>
															{row?.bio}
														</StyledTableCell>
														<StyledTableCell align='left'>{row?.dob}</StyledTableCell>
														<StyledTableCell align='left'>{row?.dod}</StyledTableCell>
														<StyledTableCell align='left'>{row?.gender}</StyledTableCell>
														{type === 'human' && (
															<>
																{' '}
																<StyledTableCell align='left'>
																	{row?.name_of_cemetery}
																</StyledTableCell>
																<StyledTableCell align='left'>
																	{row?.obituary_cause}
																</StyledTableCell>
																<StyledTableCell align='left'>
																	{row?.prefered_charities}
																</StyledTableCell>
																<StyledTableCell align='left'>
																	{row?.us_veteran}
																</StyledTableCell>
															</>
														)}
														{type === 'pets' && (
															<StyledTableCell align='left'>{row?.breed}</StyledTableCell>
														)}
														<StyledTableCell align='left'>
															{row?.stone_status}
														</StyledTableCell>
														<StyledTableCell align='left'>
															{title === 'in-review' && (
																<div className='actionsButton'>
																	<Button
																		variant='contained'
																		disabled={isButtonDisabled}
																		style={{
																			background:
																				title === 'pending' ? '#5cb491' : '',
																		}}
																		onClick={() => handleClick(row, 'approved')}>
																		Approve
																	</Button>
																	<Button
																		variant='contained'
																		disabled={isButtonDisabled}
																		style={{
																			background:
																				title === 'pending' ? '#5cb491' : '',
																		}}
																		onClick={() => handleClick(row, 'rejected')}>
																		Reject
																	</Button>
																</div>
															)}
															{title === 'approved' && (
																<div className='actionsButton'>
																	<Button
																		variant='contained'
																		disabled={isButtonDisabled}
																		onClick={() => handleClick(row, 'rejected')}>
																		Reject
																	</Button>
																</div>
															)}
															{title === 'rejected' && (
																<div className='actionsButton'>
																	<Button
																		variant='contained'
																		disabled={isButtonDisabled}
																		onClick={() => handleClick(row, 'approved')}>
																		Approve
																	</Button>
																</div>
															)}
														</StyledTableCell>
													</StyledTableRow>
												))
											) : (
												<StyledTableCell align='left'>No Data Found</StyledTableCell>
											)}
										</TableBody>
									</Table>
								</TableContainer>
								<Pagination
									pageCount={Math.ceil(humanData?.length / itemsPerPage)}
									handlePageClick={handlePageClick}
								/>
							</div>
						) : (
							<h2 className='secondaryHeading fw-bold' style={{ textAlign: 'center' }}>
								<span className='primaryText'>No Data Found</span>
							</h2>
						)}
					</div>
				</div>
			</div>
			<CreateLifestoneModal
				show={showModal}
				modalHandler={handleCreateLifestone}
				title='Create a Lifestone'
				modalFor='createLifestone'
			/>
			{selectedData !== null && (
				<UpdateLifestoneModal
					show={showEditModal}
					modalHandler={handleUpdateLifestone}
					data={selectedData}
					setData={setSelectedData}
					title='Edit a Lifestone'
					modalFor='editLifestone'
				/>
			)}
			{/* <div className={`lsModal ${open ? 'showLsModal' : ''}`} onClick={()=>setOpen(!open)}>
        <div className='lsModalContent' onClick={e => e.stopPropagation()}>
          <div className='lsModalCloseBtn' onClick={()=>setOpen(!open)}>
            <XCircleFill />
          </div>
          <div className='lsModalHeader'>
            Approval
          </div>
          <div className='lsModalBody'>
            <p>Are you sure to approve this</p>
          </div>
        </div>
      </div> */}
			<Dialog open={open} onClose={() => setOpen(false)}>
				<DialogTitle> {selectedAction === 'approved' ? 'Approve' : 'Reject'} Status</DialogTitle>
				<DialogContent>
					Are you sure you want to {selectedAction === 'approved' ? 'Approve' : 'Reject'} the status:
				</DialogContent>
				<DialogActions>
					<RoundCornerButton onClick={() => setOpen(false)} color='inherit' variant='contained' disableRipple>
						Cancel
					</RoundCornerButton>
					<CustomLoadingButton
						loading={isActionLoading}
						disabled={isActionLoading}
						color='secondary'
						variant='contained'
						sx={{ minWidth: '100px' }}
						onClick={() => onApprove(selectedRow, selectedAction)}
						disableRipple>
						{selectedAction === 'approved' ? 'Approve' : 'Reject'}
					</CustomLoadingButton>
				</DialogActions>
			</Dialog>
		</div>
	);
};

export default LifeStonesStatusTab;
