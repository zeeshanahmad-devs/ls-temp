import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
// MUI Imports
import { Avatar, Box, Button, IconButton, Typography, styled } from '@mui/material';
// Icons
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
// Images
import innovation from '../../../Assets/img/Innovation.png';

const StyledBox = styled(Box)(({ theme }) => ({
	boxShadow: '4px 4px 32px 0px rgba(0, 0, 0, 0.07)',
	padding: '30px',
	borderRadius: '10px',
}));

const TypographyTitle = styled(Typography)(({ theme }) => ({
	color: ' rgba(50, 71, 92, 0.60)',
	fontSize: '12px',
	fontWeight: 600,
	lineHeight: '12px',
	marginBottom: '10px',
}));

const TypographyValue = styled(Typography)(({ theme }) => ({
	color: '#231F20',
	fontSize: '12px',
	fontWeight: 600,
	lineHeight: '12px',
}));

const userData = {
	'First Name': 'Hoga',
	'Last Name': 'Masking',
	Country: 'UK',
	'City/Town': 'Dummy',
	'Total Member': '20',
	'Family Number': 'Number 4 Child',
	'Family Name': 'XYZ',
	'Contact Person Name ': 'John Doe',
	'Contact Person Designation ': 'IT Specialist',
	'Contact Person Email': 'abcexample45@gmail.com',
	'Phone Number': '+1 (837) 546-7238',
	'Date Of Last Update': '09/08/2020',
};
function FamilyMemberProfile() {
	const navigateTo = useNavigate();
	const location = useLocation();

	const navigateBackHandler = () => {
		const queryParams = new URLSearchParams(location.search);
		queryParams.delete('id');
		queryParams.set('tab', 'family_member');
		navigateTo({ search: queryParams.toString() });
	};

	return (
		<>
			<div className='bg-white m-5 overflow-hiddne'>
				<div className='row gy-3 gx-0 ps-5 justify-content-start align-items-center'>
					<div className='py-2' style={{ display: 'flex', alignItems: 'center' }}>
						<IconButton
							sx={{
								background: '#5bb4d6',
								color: '#fff',
								mr: '17px',
								'&:hover': {
									backgroundColor: '#5bb4d6',
								},
							}}
							onClick={navigateBackHandler}>
							<ChevronLeftIcon />
						</IconButton>
						<Typography>
							{userData['First Name']} {userData['Last Name']}
						</Typography>
					</div>
					<StyledBox sx={{ display: 'flex', alignItems: 'center', mb: '10px' }}>
						<Avatar
							alt='employee Image'
							src={innovation}
							sx={{
								width: '78px',
								height: '78px',
								borderRadius: '12px',
								fontSize: '27px',
								backgroundColor: 'secondary.main',
							}}></Avatar>

						<Box display={'flex'} flexDirection={'column'} sx={{ pl: '16px' }} flex={1}>
							<Typography sx={{ fontSize: '22px', fontWeight: 400 }}>
								{userData['First Name']} {userData['Last Name']}
							</Typography>
							<Typography>testuser@email.com</Typography>
						</Box>
						<Button variant='contained' style={{ background: '#5bb4d6', padding: '10px' }}>
							Add to my family pond
						</Button>
					</StyledBox>
					<StyledBox>
						<div className='row gy-5 row-cols-md-5 row-cols-sm-2'>
							{Object.entries(userData).map(([Key, Value], index) => (
								<div className='col' key={index}>
									<TypographyTitle>{Key}</TypographyTitle>
									<TypographyValue>{Value}</TypographyValue>
								</div>
							))}
						</div>
					</StyledBox>
				</div>
			</div>
		</>
	);
}

export default FamilyMemberProfile;
