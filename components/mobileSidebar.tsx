//@ts-nocheck
import  {SidebarComponent}  from '@syncfusion/ej2-react-navigations'
import React from 'react'
import { Link } from 'react-router'

const mobileSidebar = () => {
  let sidebar : SidebarComponent;
  const sidebar = () = {
    sidebar.toggle()
  }
  return (
    <div className= "mobile-sidebar wrapper">
        <header>
           <Link to = "/">
            <img src="/assets/icons/logo.svg" alt="Logo"
            className="size-[30px]" />
            <h1> Tourvisto</h1>
           </Link>
           <button onClick={() => Sidebar.toggle()}>
            <img src="/assets/icons/menu.svg" alt="menu" 
            className='size-7'/>
           </button>
        </header>
        <SidebarComponent 
        width={270}
        ref = {( Sidebar) => Sidebar = Sidebar}
        created={() => sidebar.hide()}
        closedOnDocumentClick = {true}
        showBackdrop = {true}
        type= "over "
        >
          <NavItems handleClick = {toggleSidebar} />
          </SidebarComponent>
    </div>
  )
}

export default mobileSidebar