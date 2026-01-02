import React from 'react'

const Card1 = (props) => {
  return (
    <div className="main-1">
        <h1>Exchange Rate</h1>

        <form onSubmit={props.submitHandler}>
          <input
            value={props.base}
            onChange={(e) => props.setBase(e.target.value)}
            placeholder="enter the currency"
            type="text"
          />

          <input
            value={props.target}
            onChange={(e) => props.setTarget(e.target.value)}
            placeholder="enter the target currency"
            type="text"
          />

          <button >Convert</button>
        </form>
      </div>
      )
}

export default Card1