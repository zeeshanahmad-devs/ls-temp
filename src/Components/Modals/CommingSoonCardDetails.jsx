import React from 'react';
import '@splidejs/react-splide/css';
// IMAGES
import dialogImage from '../../Assets/img/dialgBg.png';
import dialogImageOne from '../../Assets/img/dialogOne.png';
import dialogImageTwo from '../../Assets/img/dialogTwo.png';

// COMPONENT FUNCTION
const CardDetailModal = (props) => {
	// States

	// Handlers

	// Jsx
	return (
		<div className={`lsModal ${props.showCard ? 'showLsModal' : ''}`} onClick={props.cardHandler}>
			<div
				style={{
					height: '450px',
					padding: 0,
					width: '650px',
					borderRadius: '15px',
				}}
				onClick={(e) => e.stopPropagation()}>
				{/* Body */}
				<div
					className='lsModalBody'
					style={{
						height: '450px',
						width: '650px',
						backgroundImage: `url(${dialogImage})`,
						backgroundSize: 'cover',
						backgroundPosition: 'center',
						padding: '20px',
						borderRadius: '15px',
						display: 'flex',
						justifyContent: 'end',
						alignItems: 'end',
						position: 'relative',
					}}>
					<div>
						<img
							src={dialogImageTwo}
							alt='Imagesss'
							style={{
								position: 'absolute',
								width: '215px',
								left: '0px',
								top: '4%',
							}}
						/>
					</div>
					<div>
						<img
							src={dialogImageOne}
							alt='Imageeeeee'
							style={{
								position: 'absolute',
								width: '250px',
								left: '25%',
								top: 0,
							}}
						/>
					</div>
					<div className='modalText'>
						<h4>LifeStone Update</h4>
						<h1>Coming Soon</h1>
						<p>
							Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus nesciunt obcaecati
							corporis quisquam, dolore mollitia eius consectetur! Facilis cumque veritatis cupiditate, ut
							praesentium molestiae culpa, rem, laudantium nobis eos necessitatibus!
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default CardDetailModal;
