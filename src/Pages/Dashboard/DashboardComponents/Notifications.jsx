import { Avatar, Box, Button, IconButton, LinearProgress, Tooltip, Typography } from '@mui/material';
import React from 'react';
import MarkAsReadIcon from '@mui/icons-material/CheckCircleOutline';
import { formatDate } from '../../../utils/dateHelper';

const buttons = { unread: 'Unread', human: 'Human', pet: 'Pet', memory: 'Memory' };

const getStatusColor = (status) => {
	switch (status) {
		case 'in-review':
			return 'orange';
		case 'approved':
			return 'green';
		case 'rejected':
			return 'red';

		default:
			return 'black';
	}
};
const Notifications = ({ isLoading, handleFilterChange, activeFilter, notifications, notificationStatusHandler }) => {
	let pageContent;

	if (isLoading) {
		pageContent = <LinearProgress width={'100%'} />;
	} else if (notifications) {
		if (notifications.length > 0) {
			pageContent = notifications.map((notification) => (
				<Box
					sx={{
						display: 'flex',
						alignItems: 'center',
						padding: '20px 10px',
						backgroundColor: 'rgba(54, 162, 235, 0.2)',
						mb: '5px',
						borderRadius: '10px',
					}}>
					{/* Avatar */}
					<Avatar
						sx={{ marginRight: '10px' }}
						alt={notification.name}
						src={notification?.profileImages['30']}
					/>

					{/* Content */}
					<Box sx={{ flex: 1, marginRight: '10px' }}>
						<Box display={'flex'} gap={'5px'}>
							<Typography>A Life Stone added for </Typography>
							<Typography textTransform={'capitalize'} fontWeight={'bold'}>
								{notification?.name}
							</Typography>
						</Box>
						<Box display={'flex'} gap={'5px'}>
							<Typography>Status: </Typography>
							<Typography
								textTransform={'capitalize'}
								fontWeight={'bold'}
								color={getStatusColor(
									notification.notificationType === 'memory'
										? notification?.status
										: notification?.stone_status
								)}>
								{notification.notificationType === 'memory'
									? notification?.status
									: notification?.stone_status}
							</Typography>
						</Box>
						<Box display={'flex'} justifyContent={'space-between'}>
							<Typography textTransform={'capitalize'}>Type: {notification?.notificationType}</Typography>
							<Typography sx={{ fontSize: '14px', color: 'gray' }}>
								{formatDate(notification.created_at)}
							</Typography>
						</Box>
					</Box>

					{/* Icon to mark as read */}
					<Tooltip title='mark as read' arrow>
						<IconButton
							onClick={() => notificationStatusHandler(notification.notificationType, notification.id)}>
							<MarkAsReadIcon />
						</IconButton>
					</Tooltip>
				</Box>
			));
		} else {
			pageContent = (
				<Typography textAlign={'center'} mt={'20px'} variant='h5'>
					No Notifications Found!
				</Typography>
			);
		}
	} else {
		pageContent = <Typography color={'red'}>Something went wrong</Typography>;
	}

	return (
		<Box
			sx={{
				padding: '30px',
				height: 1,
				width: '510px',
			}}>
			<Box>
				{Object.entries(buttons).map(([key, value]) => (
					<Button
						disabled={isLoading}
						key={key}
						onClick={() => handleFilterChange(key)}
						sx={{ minWidth: '98px', borderRadius: '20px' }}
						variant={activeFilter === key ? 'contained' : 'text'}>
						{value}
					</Button>
				))}
				<hr />
			</Box>
			<Box sx={{ height: 'calc(100vh - 130px)', overflow: 'auto' }}>{pageContent}</Box>
		</Box>
	);
};

export default Notifications;
