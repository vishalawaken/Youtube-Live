import React from 'react'
import Button from './Button'

const list=["All","live","songs","trending","music","movies","sports","news","technology","gaming","comedy","education","fashion","other"]

const ButtonList = () => {
  return (
    <div className='flex'>
      {list.map((name,index)=>(
        <Button key={index} name={name}></Button>
      ))}
    </div>
  )
}

export default ButtonList