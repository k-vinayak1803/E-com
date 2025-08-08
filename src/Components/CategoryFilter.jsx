import { useEffect, useState } from "react";

function CategoryFilter({setCategory})
{
    const categoryList = 'https://dummyjson.com/products/categories';

    const[categories , setCategories] = useState([])

    useEffect(()=>{
        fetch(categoryList)
        .then(resp=> resp.json())
        .then(data=> setCategories(data))
    },[])
 

    return(
        <>
        <select name="" id="" className="form-select" onChange={(e)=>setCategory(e.target.value)}>
            <option value="" >All Categories</option>

            {categories.map((cat)=>(
                <option value={cat.slug} key={cat.slug}>{cat.name}</option>
            ))}
        </select>
        </>
    )
}

export default CategoryFilter;