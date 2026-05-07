import React, { useEffect, useState } from 'react';
import UpdateLifestoneModal from '../DashboardComponents/UpdateLifeStonesModal';
import Cookies from 'js-cookie';
import { deleteHumansapi, fetchHumans, fetchSingleHumans, updateProfilePublic } from '../../../api';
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
import CreateHumanStonesModal from '../DashboardComponents/CreateHumanStonesModal';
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

function LifeStonesTab() {
	const [showModal, setShowModal] = useState(false);
	const [showEditModal, setShowEditModal] = useState(false);
	const [humanData, setHumanData] = useState(null);
	const [isLoading, setIsloading] = useState(false);
	const [selectedData, setSelectedData] = useState(null);
	const [open, setOpen] = useState(false);
	const [isActionLoading, setActionLoading] = useState(false);
	const [currentPage, setCurrentPage] = useState(0);
	const itemsPerPage = 5;
	const token = Cookies.get('Token');

	const handleCreateLifestone = () => {
		setShowModal(!showModal);
	};
	const show = () => {
		setShowEditModal(!showEditModal);
	};

	const handleUpdateLifestone = (data) => {
		fetchSingleHumans(data?.human_id, setSelectedData, setIsloading, token, show);
	};
	const fetchData = () => {
		fetchHumans(setHumanData, setIsloading, token);
	};
	useEffect(() => {
		fetchData();
	}, []);

	const onApprove = () => {
		setActionLoading(true);
		const payload = {
			type: 'human',
			is_public: 1,
		};
		updateProfilePublic(selectedData?.human_id, payload, token, setOpen, setActionLoading, fetchData);
	};
	const handlePageClick = (data) => {
		setCurrentPage(data.selected);
	};
	const offset = currentPage * itemsPerPage;
	const currentItems = humanData?.slice(offset, offset + itemsPerPage);
	return (
		<div>
			<div className='bg-white m-5 overflow-hiddne'>
				<div className='row g-3 px-5 justify-content-start align-items-center'>
					<div className='py-2 user-list-header' style={{ display: 'flex', alignItems: 'center' }}>
						<h4>LifeStone Users</h4>
						<div onClick={handleCreateLifestone}>
							<Button variant='contained' style={{ background: '#5bb4d6' }}>
								Add LifeStone
							</Button>
						</div>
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
												<StyledTableCell align='left'>Cemetery</StyledTableCell>
												<StyledTableCell align='left'>Obituary cause</StyledTableCell>
												<StyledTableCell align='left'>Prefered charities</StyledTableCell>
												<StyledTableCell align='left'>US veteran</StyledTableCell>
												<StyledTableCell align='left'>Status</StyledTableCell>
												<StyledTableCell align='right'>Actions</StyledTableCell>
												<StyledTableCell align='left'>Profile</StyledTableCell>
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
														<StyledTableCell align='left'>
															{row?.stone_status}
														</StyledTableCell>

														<StyledTableCell align='left'>
															<div className='actionsButton'>
																<EditIcon
																	style={{ cursor: 'pointer', color: '#5bb4d6' }}
																	onClick={() => handleUpdateLifestone(row)}
																/>
																<div
																	style={{ width: '1px', background: 'black' }}></div>
																<DeleteIcon
																	style={{ cursor: 'pointer', color: '#5bb4d6' }}
																	onClick={() =>
																		deleteHumansapi(row?.human_id, token, fetchData)
																	}
																/>
															</div>
														</StyledTableCell>
														<StyledTableCell align='left'>
															{row?.is_public ? (
																<div
																	className='btnBase'
																	style={{
																		background: '#5cb491',
																		textAlign: 'center',
																	}}>
																	{' '}
																	Public
																</div>
															) : (
																<Button
																	variant='contained'
																	style={{ background: '#5bb4d6' }}
																	onClick={() => {
																		setOpen(true);
																		setSelectedData(row);
																	}}>
																	Make Public
																</Button>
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
			<CreateHumanStonesModal
				show={showModal}
				fetchData={fetchData}
				modalHandler={handleCreateLifestone}
				title='Create a Lifestone'
				modalFor='createLifestone'
			/>
			{selectedData !== null && (
				<UpdateLifestoneModal
					show={showEditModal}
					modalHandler={() => setShowEditModal(!showEditModal)}
					data={selectedData}
					setData={setSelectedData}
					title='Edit a Lifestone'
					modalFor='editLifestone'
				/>
			)}
			<Dialog open={open} onClose={() => setOpen(false)}>
				<DialogTitle>Approve Status</DialogTitle>
				<DialogContent>Are you sure you want to make this public?</DialogContent>
				<DialogActions>
					<RoundCornerButton onClick={() => setOpen(false)} color='inherit' variant='contained' disableRipple>
						No
					</RoundCornerButton>
					<CustomLoadingButton
						loading={isActionLoading}
						disabled={isActionLoading}
						color='secondary'
						variant='contained'
						sx={{ minWidth: '100px' }}
						onClick={onApprove}
						disableRipple>
						Yes
					</CustomLoadingButton>
				</DialogActions>
			</Dialog>
		</div>
	);
}

export default LifeStonesTab;
