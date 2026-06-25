import React from 'react'

function RuleItem(props) {
  return (
    <div className="rule-item">
      <div className="rule-number">{props.numero}</div>
      <div className="rule-text">
        <b>{props.texto}</b>
        <div className="rule-divider" />
      </div>
    </div>
  )
}

export default RuleItem;