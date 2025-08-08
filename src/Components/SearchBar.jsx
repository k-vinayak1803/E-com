

function SearchBar({setSearch}) {



  return (
    <div style={{display:'flex',justifyContent:'center'}}>
        <input type="text" placeholder='Search Product' onChange={(e)=>setSearch(e.target.value)}
         className='form-control my-3 rounded-5' style={{width:'60%'}}/>
    </div>
  )
}

export default SearchBar