import React from 'react'
import { OtherUser } from './OtherUser'
import UseGetOtherUsers from '../hooks/UseGetOtherUsers'
import { useSelector } from 'react-redux';

const OtherUsers = () => {
  UseGetOtherUsers();

  const {otherUsers} =useSelector(store=>store.user);

  if (!otherUsers || otherUsers.length === 0) {
  return <div>No users found</div>;
}
  return (
    <div>

      {
        otherUsers?.map((user)=>{
          return (
            <OtherUser key={user._id} user={user}/>
          )
        })
      }
      
    </div>
   

   
   
  )
}

export default OtherUsers