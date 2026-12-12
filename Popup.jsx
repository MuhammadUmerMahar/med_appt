import React, { useState } from "react";

export default function Popup({ trigger, children, title="Dialog" }) {
  const [open,setOpen] = useState(false);
  const triggerNode = React.isValidElement(trigger)
    ? React.cloneElement(trigger,{onClick:(event)=>{trigger.props.onClick?.(event);setOpen(true);}})
    : <button type="button" onClick={()=>setOpen(true)}>{trigger || "Open"}</button>;

  return (
    <>
      {triggerNode}
      {open && (
        <div className="popup-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false);}}>
          <section className="popup-dialog" role="dialog" aria-modal="true" aria-label={title}>
            <button type="button" className="popup-close" aria-label="Close" onClick={()=>setOpen(false)}>×</button>
            {typeof children==="function" ? children(()=>setOpen(false)) : children}
          </section>
        </div>
      )}
    </>
  );
}
