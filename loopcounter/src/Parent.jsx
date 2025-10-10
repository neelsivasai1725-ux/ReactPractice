import React from "react";
import Counter from "./Counter";


function ParentCounter() {
  return <div>
    {/* Call multiple counters here */
    <>
        <Counter index={1} value={2}/>
        <Counter index={2} value={3}/>
    </>
    }
  </div>;
}

export default ParentCounter;
