export const previewImageHandler = (file, setImageSrc) => {
	if (file) {
		const reader = new FileReader();
		reader.onloadend = () => {
			setImageSrc(reader.result);
		};
		reader.readAsDataURL(file);
	}
};
