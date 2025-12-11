import React from 'react'
export default function Card({title, children}) {
  return (
    <div className="card">
      {title && <div className="h1">{title}</div>}
      <div>{children}</div>
    </div>
  )
}
    