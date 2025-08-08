import React from 'react'
import './App.css'
import ButtonLinks from './components/ButtonLinks'


const App = () => {
  return (
    <div className='wrapper'>
      <img src='./avatar.jpg' alt="" />
      <h1 className='title'>Olamide Afunsho</h1>
      <span className="location">Lagos, Nigeria</span>
      <p className="description">"Front-end developer and avid reader."</p>

      <ButtonLinks link='Github' url='https://github.com/OlamideAfunsho' />
      <ButtonLinks link='Frontend Mentor' url='https://www.frontendmentor.io/home' />
      <ButtonLinks link='LinkedIn' url='https://www.linkedin.com/in/olamide-afunsho/'/>
      <ButtonLinks link='Twitter' url='https://x.com/OlamideAfunsho'/>
      <ButtonLinks link='Instagram' url='https://www.instagram.com/'/>
    </div>
  )
}

export default App