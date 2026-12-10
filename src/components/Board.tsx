import React from 'react'

const board = () => {
  return (
    <div>
  {board.map((value, i) => (
    <button
      key={i}
      onClick={() => handleClick(i)}
    >
      <Square value={value} />
    </button>
  ))}
</div>
  )
}

export default board