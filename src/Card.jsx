import React from 'react'

function Card(props) {
  return (
    <div>
      <h1>{props.myName}</h1>
      <h1>{props.age}</h1>
      <h1>{props.hobby}</h1>
    </div>
  )
}

export default Card
