import Cookies from 'js-cookie';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
	Avatar,
	Badge,
	Box,
	Button,
	Drawer,
	IconButton,
	LinearProgress,
	List,
	ListItem,
	Popover,
	Typography,
} from '@mui/material';
// STYLES
import '../DashboardComponents/DashNav/DashboardNav';
// IMAGES
import brand from '../../../Assets/img/brand-white.svg';
import globe from '../../../Assets/img/globe-svgrepo-com.svg';
import hamBug from '../../../Assets/img/hamburger-white-svgrepo-com.svg';
import msgs from '../../../Assets/img/message-right-svgrepo-com.svg';
// import profileImg from "../../../../Assets/img/missLu.jpg";
import scan from '../../../Assets/img/scan-o-svgrepo-com.svg';
// ICONS
import { Search } from 'react-bootstrap-icons';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import MarkAsReadIcon from '@mui/icons-material/CheckCircleOutline';
// APIs
import { fetchAllNotifications, markAsReadNotification } from '../../../api';
import Notifications from '../DashboardComponents/Notifications';

// COMPONENT FUNCTION
const AdminHeader = () => {
	// States
	const [scrolled, setScrolled] = useState(false);
	const [showMenu, setShowMenu] = useState(false);
	const [showProfileMenu, setShowProfileMenu] = useState(false);
	const [openSearh, setOpenSearch] = useState(false);
	// Notification States
	const [isLoading, setLoading] = useState(false);
	const [isNotificationsOpen, setOpenNotifications] = useState(false);
	const [activeFilter, setActiveFilter] = useState('unread');
	const [notifications, setNotifications] = useState([]);
	const [badgeCount, setBadgeCount] = useState(0);

	const hamRef = useRef();
	const pMenuRef = useRef();

	const navigate = useNavigate();
	const location = useLocation();

	const profileImg = Cookies.get('profilePicture');
	const name = Cookies.get('name');
	const email = Cookies.get('email');
	const token = Cookies.get('Token');

	// Handlers

	const handleClickProfileImage = () => {
		setShowMenu(false);
		setShowProfileMenu(!showProfileMenu);
	};

	const handleShowMenu = () => {
		setShowProfileMenu(false);
		setShowMenu(!showMenu);
	};

	const handleScroll = () => {
		const offset = window.scrollY;
		if (offset > 200) {
			setScrolled(true);
		} else {
			setScrolled(false);
		}
	};

	const handleOutsideClick = (e) => {
		if (e.target !== hamRef.current) {
			setShowMenu(false);
		}
	};

	const handleOutsideProfileClick = (e) => {
		if (e.target !== pMenuRef.current) {
			setShowProfileMenu(false);
		}
	};

	const handleClickDp = () =>
		navigate('/general-profile', {
			state: { from: location },
			replace: true,
		});

	const handleClickSearch = () => setOpenSearch(!openSearh);

	const handleClickLogout = () => {
		Cookies.remove('Token');
		Cookies.remove('profilePicture');
		window.location.reload(false);
	};

	// Notifications
	useEffect(() => {
		// Make initial API call
		fetchNotifications(activeFilter);

		// Periodic API call every 10 minutes
		const interval = setInterval(() => {
			setActiveFilter('unread');
			fetchNotifications('unread');
		}, 10 * 60 * 1000);

		return () => clearInterval(interval);
	}, []);

	const fetchNotifications = async (filter) => {
		const data = await fetchAllNotifications(filter, setLoading, token);
		data.forEach((item) => {
			if (item.pet_id !== undefined) {
				item.id = item.pet_id;
				item.notificationType = 'pet';
				item.profileImages = item.petProfileImages;
			} else if (item.human_id !== undefined) {
				item.id = item.human_id;
				item.notificationType = 'human';
				item.profileImages = item.humanProfileImages;
			} else if (item.memory_id !== undefined) {
				item.id = item.memory_id;
				item.notificationType = 'memory';
				item.name = item.heading;
				item.profileImages = item.memoryImages['0'];
			}
		});
		setNotifications(data);
		if (data.length > notifications.length) {
			setBadgeCount(data.length - notifications.length);
		}
	};

	const handleFilterChange = (newFilter) => {
		setActiveFilter(newFilter);
		fetchNotifications(newFilter);
	};

	const handleClick = (event) => {
		setOpenNotifications(true);
	};

	const handleClose = () => {
		setOpenNotifications(false);
		setActiveFilter('unread');
	};

	const notificationStatusHandler = async (type, id) => {
		const res = await markAsReadNotification(type, id, token);
		if (res.success) {
			fetchNotifications(activeFilter);
		}
	};

	// Lifecycles

	useEffect(() => {
		window.addEventListener('click', handleOutsideProfileClick);
		return () => window.removeEventListener('click', handleOutsideProfileClick);
	}, []);

	useEffect(() => {
		window.addEventListener('click', handleOutsideClick);
		return () => window.removeEventListener('click', handleOutsideClick);
	}, []);

	useEffect(() => {
		window.addEventListener('scroll', handleScroll);
	});

	// Jsx
	return (
		<>
			<div
				className={`primaryBg dashboardNavContainer ${scrolled && 'dNavScrolled'}`}
				style={{ width: '90%', marginLeft: '10%', borderRadius: 'unset' }}>
				<div className='customContainer position-relative'>
					<div className='row g-0 justify-content-between align-items-center' style={{ height: '70px' }}>
						<ul className={`dNavList col-lg-auto ${showMenu && 'showCollapsedMenu'}`}>
							<li>
								<h3>Dashboard</h3>
							</li>
						</ul>
						<div className='col col-lg-auto dNavSearch showDNavSearch'>
							<input type='text' placeholder='Search...' />
							<img src={scan} alt='scan button' />
						</div>
						<ul className='col-auto dNavActionables'>
							<IconButton
								onClick={handleClick}
								disableRipple
								sx={{
									borderRadius: '50%',
									border: '1px solid #fff',
									padding: '5px',
									color: '#fff',
								}}>
								<Badge badgeContent={notifications?.length} color='error'>
									<NotificationsRoundedIcon />
								</Badge>
							</IconButton>

							{/* <li className='exploreIcon'>
							<img src={globe} alt='explore' />
						</li> */}
							{/* <li className="messagesIcon">
              <img src={msgs} alt="messages" />
            </li> */}
							<li className='profileImg'>
								<img src={profileImg} alt='profile' onClick={handleClickProfileImage} ref={pMenuRef} />
							</li>
							<li className='menuCollapsed col-auto' onClick={handleShowMenu}>
								<img src={hamBug} alt='hamburger' ref={hamRef} />
							</li>
						</ul>
					</div>
					{/* Profile Menu */}
					<div className={`profileMenuCard ${showProfileMenu && 'showCollapsedProfileMenu'}`}>
						<section className='pCardHeader' onClick={handleClickDp}>
							<div className='profileThumbnail'>
								<img src={profileImg} alt='menu profile' />
							</div>
							<div className='profileIntro'>
								<ul onClick={handleClickDp}>
									<li className='profileTitle'>{name}</li>
									<li className='profileEmail'>{email}</li>
								</ul>
							</div>
						</section>
						<section className='pCardBody'>
							<ul className='profileNav'>
								<li>
									<Link to='/lifestones'>Your Lifestones</Link>
								</li>
								<li>
									<Link to='/dashboard'>Dashboard</Link>
								</li>
								<li>
									<Link to='/memories'>Memories</Link>
								</li>
								{/* <li>Following</li>
              <li>Invite</li>
              <li>Settings</li> */}
							</ul>
						</section>
						<hr />
						<section className='pCardFooter'>
							<h6 onClick={handleClickLogout}>Logout</h6>
						</section>
					</div>
				</div>
			</div>
			{/* Notifications Listing */}
			<Drawer open={isNotificationsOpen} anchor={'right'} onClose={handleClose}>
				<Notifications
					isLoading={isLoading}
					handleFilterChange={handleFilterChange}
					activeFilter={activeFilter}
					notifications={notifications}
					notificationStatusHandler={notificationStatusHandler}
				/>
			</Drawer>
		</>
	);
};

export default AdminHeader;
