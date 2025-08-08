import React from 'react'

const ButtonLinks = ({link, url}) => {
  return (
    <div><a href={url} ><button className="btn-link">{link}</button></a></div>
  )
}

export default ButtonLinks