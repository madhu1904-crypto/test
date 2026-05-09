import { useState } from "react";
function Button() {
  const [name, setName] = useState("");
  const handleonchange = (e) => {
    setName(e.target.value);
  };
  const [res, setRes] = useState("");
  const handleit = (e) => {
    setRes(e.target.value);
  };
  return (
    <>
      <input value={name} onChange={(e) => handleonchange(e)}></input>
      <p>name:{name}</p>
      <br/>
      <select value={res} onChange={handleit}>
        <option value="react">react</option>
        <option value="angular">angular</option>
        <option value="vue">vue</option>
      </select>
      <p>result:{res}</p>
    </>
  );
}
export default Button;
