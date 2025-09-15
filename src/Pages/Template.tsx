import React from 'react'
import { useParams } from 'react-router-dom'
export default function Template() {
    type URLparams = { firstname: string }
    const {firstname} = useParams<URLparams>()
  return (
    <div>
          <p>{`My name is ${firstname}`}</p>
    </div>
  )
}
