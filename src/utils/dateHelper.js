export const formatDate = (dateString) => {
	if (!dateString) {
		return null;
	}
	const date = new Date(dateString);

	const options = { year: 'numeric', month: 'short', day: '2-digit' };
	return date.toLocaleDateString('en-GB', options).replace(/ /g, '-');
};
