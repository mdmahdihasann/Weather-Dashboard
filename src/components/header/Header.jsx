import React, { useState } from 'react'
import Logo from './Logo'
import Search from './Search'
import Favourite from './Favourite'
import FavouriteList from './FavouriteList'

const Header = () => {
	const [onShow, setOnShow] = useState(false);
  return (
    <header className="fixed w-full top-0 z-50 bg-gradient-to-b from-black/60 to-black/0 pb-10">
		<nav className="mx-auto flex items-center justify-between py-6 w-[90%] max-w-6xl">
			<Logo/>
			<div className="flex items-center gap-4 relative">
				<Search/>
				<Favourite onShow={()=>setOnShow(!onShow)}/>
				{onShow && <FavouriteList/>}
				
			</div>
		</nav>
	</header>
  )
}

export default Header