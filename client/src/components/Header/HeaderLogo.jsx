import * as React from 'react'

const HeaderLogo = (props) => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		className='header__logo'
		viewBox='0 0 512 512'
		{...props}
	>
		<defs
			transform='matrix(1.2925 0 0 1.2925 -23.858 27.856)'
		>
			<linearGradient
				id='a'
				x1={0}
				y1={0.5}
				x2={1}
				y2={0.5}
			>
				<stop
					offset='0%'
					stopColor='#31E8E8'
					stopOpacity={0.6}
				/>
				<stop
					offset='100%'
					stopColor='#31E8E8'
					stopOpacity={0.6}
				/>
			</linearGradient>
			<linearGradient
				id='b'
				x1={0}
				y1={0.5}
				x2={1}
				y2={0.5}
			>
				<stop
					offset='0%'
					stopColor='#31E89F'
					stopOpacity={0.6}
				/>
				<stop
					offset='100%'
					stopColor='#31E89F'
					stopOpacity={0.6}
				/>
			</linearGradient>
			<linearGradient
				id='c'
				x1={0}
				y1={0.5}
				x2={1}
				y2={0.5}
			>
				<stop
					offset='0%'
					stopColor='#31C6E8'
					stopOpacity={0.6}
				/>
				<stop
					offset='100%'
					stopColor='#31C6E8'
					stopOpacity={0.6}
				/>
			</linearGradient>
		</defs>
		<path
			fill='url(#a)'
			transform='matrix(-.42076 -.2332 .2332 -.42076 253.872 476.69)'
			data-type='polygon'
			d='M125 463.175 0 246.667 125 30.16h249.999L500 246.667 374.999 463.175Z'
		/>
		<path
			fill='url(#b)'
			transform='matrix(-.42076 -.2332 .2332 -.42076 252.417 359.481)'
			data-type='polygon'
			d='M125 463.175 0 246.667 125 30.16h249.999L500 246.667 374.999 463.175Z'
		/>
		<path
			fill='url(#c)'
			transform='matrix(-.42076 -.2332 .2332 -.42076 354.918 416.757)'
			data-type='polygon'
			d='M125 463.175 0 246.667 125 30.16h249.999L500 246.667 374.999 463.175Z'
		/>
	</svg>
)

export default HeaderLogo
