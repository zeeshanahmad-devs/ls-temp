import { toast } from 'react-toastify';

const Toast = (type, message) => {
	const options = {
		position: 'top-right',
		autoClose: 5000,
		hideProgressBar: false,
		newestOnTop: false,
		closeOnClick: true,
		rtl: false,
		pauseOnFocusLoss: true,
		draggable: true,
		pauseOnHover: true,
		theme: 'light',
	};

	switch (type) {
		case 'success':
			toast.success(message, options);
			break;
		case 'error':
			toast.error(message, options);
			break;
		default:
			break;
	}

	return null;
};

export default Toast;
