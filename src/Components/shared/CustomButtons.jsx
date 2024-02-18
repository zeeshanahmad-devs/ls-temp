import { LoadingButton } from '@mui/lab';
import { styled } from '@mui/material';

export const CustomLoadingButton = styled(LoadingButton)(({ theme, color }) => ({
	minWidth: '150px',
	borderRadius: '12px',
	padding: '10px 20px',
	border: 'none',
	backgroundColor: '#5bb4d6',
	textTransform: 'none',

	'&:hover': {
		backgroundColor: '#5bb4d6',
	},
	'&.Mui-disabled': {
		...((color === 'secondary' || color === 'gray') && {
			backgroundColor: '#aedcee',
			color: '#fff',
			border: 'none',
		}),
	},

	'&.Mui-disabled:has(.MuiLoadingButton-loadingIndicator)': {
		...((color === 'secondary' || color === 'gray') && {
			// backgroundColor: '#fff',
			color: 'transparent',
			border: 'none',
		}),
	},

	'.MuiLoadingButton-loadingIndicator': {
		...((color === 'secondary' || color === 'gray') && {
			color: '#fff',
		}),
		...(color === 'error' && {
			color: '#fff',
		}),
	},
}));
