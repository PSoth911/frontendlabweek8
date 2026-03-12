export default function StuffForm({setName,setPrice,handleAdd}) {
  return (
    <form className="stuff-form" onSubmit={(e)=>{e.preventDefault();
    handleAdd();}}>
      <p>Stuff name</p>
      <input type="search" placeholder="Banana" onChange={(e)=>(setName(e.target.value))} />

      <p>Stuff price</p>
      <input type="search" placeholder="15" onChange={(e)=>(setPrice(e.target.value))} />

      <button type="submit">Add Stuff</button>
    </form>
  );
}
