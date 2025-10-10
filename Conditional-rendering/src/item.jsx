export default function Item({ name, isPacked }) {
  
   
  return (
    <li className="item">
      {/* Write your logic here, do not edit the html */}
    
      {name} {isPacked ? '✔' : '❌'}
      
    </li>
  );
}
