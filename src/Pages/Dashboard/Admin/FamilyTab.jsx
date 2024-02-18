import React, { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { fetchFamilyMembers, fetchHumans, fetchMemories, fetchPets } from '../../../api';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import {
	Avatar,
	Box,
	CircularProgress,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	Menu,
	MenuItem,
	Typography,
} from '@mui/material';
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
import innovation from '../../../Assets/img/Innovation.png';
import { useLocation, useNavigate } from 'react-router-dom';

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
	const navigateTo = useNavigate();
	const location = useLocation();
	const token = Cookies.get('Token');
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

	// menu
	const [anchorEl, setAnchorEl] = React.useState(null);
	const openMenu = Boolean(anchorEl);
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const menuClickHandler = (userId) => {
		const queryParams = new URLSearchParams(location.search);
		queryParams.set('tab', 'family_member_profile');
		queryParams.set('id', userId);
		navigateTo({ search: queryParams.toString() });
		setAnchorEl(null);
	};

	const handleUpdateFamilyMember = (data) => {
		setShowEditModal(!showEditModal);
		setUpdatedData(data);
	};

	const handlePageClick = (data) => {
		setCurrentPage(data.selected);
	};
	useEffect(() => {
		if (memoryTitle === 'Human') {
			fetchHumans(setHumanData, setIsloading, token);
			fetchMemories(setMemories, setIsloading, token, 'human');
		} else {
			fetchPets(setPetsData, setIsloading, token);
			fetchMemories(setMemories, setIsloading, token, 'pets');
		}
	}, []);
	const handleDelete = (data) => {
		// deleteMemoryApi(data?.memory_id, token)
	};
	const onApprove = () => {
		// const payload = {
		//     type: 'memories',
		//     is_public: 1
		// }
		// updateProfilePublic(selectedData?.memory_id, payload, token, setOpen)
	};
	useEffect(() => {
		fetchFamilyMembers(setFamilyMembers, token, setIsloading);
	}, [token]);

	const offset = currentPage * itemsPerPage;
	const currentItems = familyMember?.data?.slice(offset, offset + itemsPerPage);

	return (
		<div>
			<div className='bg-white m-5 overflow-hiddne'>
				<div className='row g-3 px-5 justify-content-start align-items-center'>
					<div className='py-2 user-list-header' style={{ display: 'flex', alignItems: 'center' }}>
						<h4>{memoryTitle === 'Family' ? 'Family Members' : ''}</h4>
						<div onClick={() => setOpenMemoryModal(!openMemoryModal)}>
							<Button variant='contained' style={{ background: '#5bb4d6' }}>
								Add Family Member
							</Button>
						</div>
					</div>
					<div>
						{isLoading ? (
							<div style={{ textAlign: 'center' }}>
								<CircularProgress />
							</div>
						) : (
							familyMember?.data?.length > 0 && (
								<div>
									{currentItems && currentItems?.length > 0 ? (
										<>
											{currentItems?.map((row, index) => {
												let imageUrl =
													row &&
													row?.familyMemberImages &&
													row.familyMemberImages[0] &&
													row.familyMemberImages[0][60] &&
													row?.familyMemberImages[0][60];
												return (
													<div
														className='w-100 d-flex align-items-center mb-2'
														style={{
															padding: '10px',
															borderRadius: '10px',
															boxShadow: '4px 4px 32px 0px rgba(0, 0, 0, 0.07)',
														}}>
														<Avatar
															alt='employee Image'
															src={imageUrl}
															sx={{
																width: '78px',
																height: '78px',
																borderRadius: '12px',
																fontSize: '27px',
																backgroundColor: 'primary',
															}}></Avatar>

														<Box
															display={'flex'}
															flexDirection={'column'}
															sx={{ pl: '16px' }}
															flex={1}>
															<Typography
																sx={{
																	fontSize: '18px',
																	fontWeight: 600,
																	textTransform: 'capitalize',
																}}>
																{row?.name}
															</Typography>
															<Typography>{row?.gender}</Typography>
														</Box>
														<IconButton
															id='basic-button'
															aria-controls={openMenu ? 'basic-menu' : undefined}
															aria-haspopup='true'
															aria-expanded={openMenu ? 'true' : undefined}
															onClick={handleClick}>
															<MoreVertIcon />
														</IconButton>
														{/* Menu */}
														<Menu
															id='basic-menu'
															anchorEl={anchorEl}
															open={openMenu}
															onClose={() => setAnchorEl(null)}
															MenuListProps={{
																'aria-labelledby': 'basic-button',
																sx: {
																	padding: '10px',
																	color: '#5BB4D6',
																},
															}}
															PaperProps={{
																sx: {
																	boxShadow: '2px 2px 5px lightgray',
																},
															}}>
															<MenuItem onClick={() => menuClickHandler()}>View</MenuItem>
														</Menu>
													</div>
												);
											})}
											<div className='mt-md-4'>
												<Pagination
													pageCount={Math.ceil(familyMember?.data?.length / itemsPerPage)}
													handlePageClick={handlePageClick}
												/>
											</div>
										</>
									) : (
										<h2 className='secondaryHeading fw-bold' style={{ textAlign: 'center' }}>
											<span className='primaryText'>No Data Found</span>
										</h2>
									)}
								</div>
							)
						)}
					</div>
				</div>
			</div>
			{(familyMember?.data || updatedData) && (
				<CreateFamilyModal
					show={openMemoryModal}
					modalHandler={() => {
						setOpenMemoryModal(!openMemoryModal);
						setUpdatedData(null);
					}}
					title={memoryTitle}
					data={familyMember?.data}
				/>
			)}
			{updatedData && (
				<UpdateFamilyModal
					show={showEditModal}
					modalHandler={() => {
						setShowEditModal(!showEditModal);
					}}
					title={memoryTitle}
					updatedData={updatedData}
					setUpdatedData={setUpdatedData}
				/>
			)}
			<Dialog open={open} onClose={() => setOpen(false)}>
				<DialogTitle>Approve Status</DialogTitle>
				<DialogContent>Are you sure you want to make this public?</DialogContent>
				<DialogActions>
					<Button onClick={onApprove} color='primary'>
						Yes
					</Button>
					<Button onClick={() => setOpen(false)} color='primary'>
						No
					</Button>
				</DialogActions>
			</Dialog>
		</div>
	);
}

export default FamilyTab;
