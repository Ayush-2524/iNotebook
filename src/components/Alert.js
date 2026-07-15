import React from 'react';

export default function Alert(props) {
    const capitalize=(word)=>{
        if(word==="danger") word="error";
        if(word==="success") word="success";
        if(word==="warning") word="warning";
        const lower=word.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
    }
  return (
    <div style={{height:'50px'}}>
    {props.alert && <div className={`alert alert-${props.alert.type} alert-dismissible fade show`} role="alert">
       <strong >{capitalize(props.alert.type)}</strong>:{props.alert.msg}
        {/* <strong>Holy guacamole!</strong> You should check in on some of those fields below. */}
        <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>}
    </div>
  )
}