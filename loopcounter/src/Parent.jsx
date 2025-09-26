import React from "react";
import Counter from "./Counter";


function ParentCounter() {
  return <div>
    {/* Call multiple counters here */
    <Counter/>
    }
  </div>;
}

export default ParentCounter;
