import React from 'react'

const Card2 = (props) => {
  return (
     <div className="show">
  {!props.result && (
    <p className="placeholder">
      Enter currencies and convert to see the rate
    </p>
  )}

  {props.result && (
    <>
      <span className="label">Exchange Rate</span>
      <div className="rate">
        1 {props.base.toUpperCase()}
      </div>
      <div className="equals">=</div>
      <div className="rate highlight">
        {props.result} {props.target.toUpperCase()}
      </div>
    </>
  )}
</div>
  )
}

export default Card2