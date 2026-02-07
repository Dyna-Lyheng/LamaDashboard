import React from 'react'
import "./user.scss";
import Single from '../../Components/single/Single';
import {singleUser} from"../../data"
const User = () => {
  return (
    <div>
        <Single {...singleUser}/>
    </div>
  )
}

export default User