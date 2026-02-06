import axios from "axios";
import { useEffect } from "react";
import { useState } from "react"


function App() {
  const [role, setRole] = useState("admin")
  const [products, setProducts] = useState([])
  const [stock, setStock] = useState("")
  const [openStockModale, setOpenStockModale] = useState(false)
  const [openModale, setOpenModale] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [input, setInput] = useState({
    name: "",
    sku: "",
    price: 0,
    stock: 0,
    category: ""
  })



  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const viewAllProduct = async () => {
    try {
      const res = await axios.get('http://localhost:8000/product/')
      if (res.data.success) {
        console.log(res.data.products)
        setProducts(res.data.products)
      }
    } catch (error) {
      console.log(error);

    }
  }

  const handleUpdateClick = (p) => {
    setSelectedProduct(p._id)
    setInput({
      name: p.name,
      sku: p.sku,
      price: p.price,
      stock: p.stock,
      category: p.category
    })
    setOpenModale(true)
  }

  const handleClose = () => {
    setOpenModale(false)
    setOpenStockModale(false)
    setSelectedProduct(null)
    setInput({
      name: "",
      sku: "",
      price: 0,
      stock: 0,
      category: ""
    })
  }

  const createProduct = async () => {
    try {
      const res = await axios.post('http://localhost:8000/product/', input, {
        headers: {
          "Content-Type": "application/json",
          role
        }
      })
      if (res.data.success) {
        alert(res.data.message)
      }
    } catch (error) {
      alert(error.response.data.message)
      console.log(error);

    }
  }

  const deleteProduct = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:8000/product/delete/${id}`, {
        headers: {
          role
        }
      })
      if (res.data.success) {
        alert(res.data.message)
        viewAllProduct()
      }
    } catch (error) {
      alert(error.response.data.message)
      console.log(error);

    }
  }

  const updateProduct = async () => {
    try {
      const res = await axios.put(`http://localhost:8000/product/update/${selectedProduct}`, input, {
        headers: {
          "Content-Type": "application/json",
          role
        }
      })
      if (res.data.success) {
        alert(res.data.message)
        handleClose()
        viewAllProduct()
      }
    } catch (error) {
      alert(error.response.data.message)
      console.log(error);

    }
  }

  const staffUpdateStock = async (id) => {
    try {
      const res = await axios.patch(`http://localhost:8000/product/update/stock/${id}`, {stock}, {
        headers: {
          "Content-Type": "application/json",
          role
        }
      })

      if (res.data.success) {
        alert(res.data.message)
        setOpenStockModale(false)
        setStock("")
        viewAllProduct()
      }

    } catch (error) {
      console.log(error);

    }
  }

  useEffect(() => {
    viewAllProduct()
  }, [role])

  console.log(products)
  return (
    <div className="flex flex-col gap-10 items-center justify-center mt-30">
      <div className="flex gap-4 items-center relative">
        <div>
          <label htmlFor="role">Role </label>
          <select className="border bg-gray-200" value={role} onChange={(e) => setRole(e.target.value)} id="">
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
          </select>
        </div>
        {
          role === 'admin' &&   <button onClick={() => setOpenModale(true)} className="bg-red-500 text-white px-4 py-2 rounded-lg">Add Product</button>
        }
      
        {
          openModale &&
          <div className="border absolute flex flex-col gap-2 bg-gray-500 p-5 rounded-lg">
            <button onClick={handleClose} className="absolute right-4 top-2">X</button>
            <div className="flex flex-col gap-2">
              <input type="text" name="name" value={input.name} onChange={handleChange} placeholder="name" className="bg-white px-2 rounded-lg" />
              <input type="text" name="category" value={input.category} onChange={handleChange} placeholder="category" className="bg-white px-2 rounded-lg" />
              <input type="text" name="sku" value={input.sku} onChange={handleChange} placeholder="sku" className="bg-white px-2 rounded-lg" />
              <input type="number" name="price" value={input.price} onChange={handleChange} placeholder="price" className="bg-white px-2 rounded-lg" />
            </div>
            <input type="number" name="stock" value={input.stock} onChange={handleChange} placeholder="stock" className="bg-white px-2 rounded-lg" />
            <button onClick={selectedProduct !== null ? updateProduct : createProduct} className="bg-green-500 text-white px-4 py-1 rounded-lg">
              {selectedProduct !== null ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        }
        {
          openStockModale && <div className="border absolute flex flex-col gap-2 bg-gray-500 p-5 rounded-lg">
            <button onClick={handleClose} className="absolute right-4 top-2">X</button>
            <input type="number" name="stock" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="stock" className="bg-white px-2 rounded-lg" />
            <button onClick={()=>staffUpdateStock(selectedProduct)} className="bg-green-500 text-white px-4 py-1 rounded-lg">
              Update Product
            </button>
          </div>
        }
      </div>
      <div className="grid grid-cols-3 gap-10">
        {
          products.map((p) => {
            return <div key={p.sku} className="bg-gray-500 text-white p-5 rounded-lg">
              <p>{p.name}</p>
              <p>Category: {p.category}</p>
              <p>SKU: {p.sku}</p>
              <p>Price: {p.price}</p>
              <p>Stock: {p.stock < 5 ? "⚠️ Low" : "✅ Ok"}</p>
              <div className="flex gap-2 mt-2">
                {
                  role === 'admin' ? <button onClick={() => handleUpdateClick(p)} className="bg-green-500 text-white px-4 py-1 rounded-lg">Update</button> :
                    <button onClick={() => {
                      setSelectedProduct(p._id);
                      setOpenStockModale(true);
                    }} className="bg-green-500 text-white px-4 py-1 rounded-lg">Update</button>
                }
                {
                  role === 'admin' && <button onClick={() => deleteProduct(p._id)} className="bg-red-500 text-white px-4 py-1 rounded-lg">Delete</button>
                }
                
              </div>
            </div>
          })
        }
      </div>
    </div>
  )
}

export default App
