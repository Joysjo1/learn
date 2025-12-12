"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", category: "" });
  const [editId, setEditId] = useState(null);
  const router = useRouter();
  // Fetch all products
  const fetchProducts = async () => {
    debugger
    const res = await fetch("/api/products");
    setProducts(await res.json());
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add or Update Product
  const handleSubmit = async () => {
    if (!form.name || !form.price) return alert("All fields required!");

    const method = editId ? "PUT" : "POST";
    const url = editId ? `/api/products/${editId}` : "/api/products";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ name: "", price: "", category: "" });
    setEditId(null);
    fetchProducts();
  };

  // Edit product
  const handleEdit = (p: any) => {
    setForm(p);
    setEditId(p._id);
  };

  // Delete product
  const handleDelete = async (id: any) => {
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  const goToLogout = () => {
    router.push("/");
  }

  return (
    // <div className="container mt-5">

    //   <h2 className="text-center mb-4 title">Product</h2>
    //   <button className="btn btn-primary" onClick={goToLogout}>logout</button>

    //   <div className="card shadow p-4 form-card mb-4">
    //     <h5 className="mb-3">{editId ? "Update User" : "Add New User"}</h5>

    //     <div className="row g-3">
    //       <div className="col-md-4">
    //         <input
    //           name="Product Name"
    //           value={form.name}
    //           onChange={(e) => setForm({ ...form, name: e.target.value })}
    //           className="form-control"
    //           placeholder="Product Name"
    //         />
    //       </div>

    //       <div className="col-md-4">
    //         <input type="number"
    //           name="Price"
    //           value={form.price}
    //           onChange={(e) => setForm({ ...form, price: e.target.value })}
    //           className="form-control"
    //           placeholder="Price"
    //         />
    //       </div>

    //       <div className="col-md-4">
    //         <input
    //           name="Category"
    //           value={form.category}
    //           onChange={(e) => setForm({ ...form, category: e.target.value })}
    //           className="form-control"
    //           placeholder="Category"
    //         />
    //       </div>

    //       <div className="col-md-12 text-end mt-3">
    //         {editId ? (
    //           <button className="btn btn-success" onClick={handleSubmit}>
    //             Update
    //           </button>
    //         ) : (
    //           <button className="btn btn-primary" onClick={handleSubmit}>
    //             Add Product
    //           </button>
    //         )}
    //       </div>
    //     </div>
    //   </div>

    //   <div className="table-responsive">
    //     <table className="table table-hover table-striped shadow">
    //       <thead className="table-dark">
    //         <tr>
    //           <th>#</th>
    //           <th>First</th>
    //           <th>Last</th>
    //           <th>Username</th>
    //           <th className="text-center">Actions</th>
    //         </tr>
    //       </thead>

    //       <tbody>
    //         {products.map((u: any, index) => (
    //           <tr key={u._id}>
    //             <td>{index + 1}</td>
    //             <td>{u.name}</td>
    //             <td>{u.price}</td>
    //             <td>{u.category}</td>
    //             <td className="text-center">
    //               <button
    //                 className="btn btn-success btn-sm me-2"
    //                 onClick={() => handleEdit(u)}
    //               >
    //                 Edit
    //               </button>

    //               <button
    //                 className="btn btn-danger btn-sm"
    //                 onClick={() => handleDelete(u._id)}
    //               >
    //                 Delete
    //               </button>
    //             </td>
    //           </tr>
    //         ))}
    //       </tbody>

    //     </table>
    //   </div>

    // </div>

    <div className="container mt-5 product-page">

      {/* HEADER ROW */}
      <div className="d-flex justify-content-between align-items-center mb-4 header-row">
        <h2 className="title">Product</h2>

        <button className="btn btn-danger logout-btn" onClick={goToLogout}>
          Logout
        </button>
      </div>

      {/* ADD / UPDATE PRODUCT FORM */}
      <div className="card shadow p-4 form-card mb-4">
        <h5 className="mb-3 form-title">
          {editId ? "Update Product" : "Add New Product"}
        </h5>

        <div className="row g-3">
          <div className="col-md-4">
            <input
              name="Product Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="form-control custom-input"
              placeholder="Product Name"
            />
          </div>

          <div className="col-md-4">
            <input
              type="number"
              name="Price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="form-control custom-input"
              placeholder="Price"
            />
          </div>

          <div className="col-md-4">
            <input
              name="Category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="form-control custom-input"
              placeholder="Category"
            />
          </div>

          <div className="col-md-12 text-end mt-3">
            {editId ? (
              <button className="btn btn-success px-4" onClick={handleSubmit}>
                Update
              </button>
            ) : (
              <button className="btn btn-primary px-4" onClick={handleSubmit}>
                Add Product
              </button>
            )}
          </div>
        </div>
      </div>

      {/* PRODUCT TABLE */}
      <div className="table-responsive">
        <table className="table table-hover table-striped shadow product-table">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Price</th>
              <th>Category</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((u: any, index) => (
              <tr key={u._id}>
                <td>{index + 1}</td>
                <td>{u.name}</td>
                <td>{u.price}</td>
                <td>{u.category}</td>

                <td className="text-center">
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(u)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(u._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>

  );
}



// "use client";
// import { useEffect, useState } from "react";

// export default function Products() {
//   const [products, setProducts] = useState([]);
//   const [form, setForm] = useState({ name: "", price: "", category: "" });
//   const [editId, setEditId] = useState(null);

//   // Fetch all products
//   const fetchProducts = async () => {
//     debugger
//     const res = await fetch("/api/products");
//     setProducts(await res.json());
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // Add or Update Product
//   const handleSubmit = async () => {
//     if (!form.name || !form.price) return alert("All fields required!");

//     const method = editId ? "PUT" : "POST";
//     const url = editId ? `/api/products/${editId}` : "/api/products";

//     await fetch(url, {
//       method,
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });

//     setForm({ name: "", price: "", category: "" });
//     setEditId(null);
//     fetchProducts();
//   };

//   // Edit product
//   const handleEdit = (p: any) => {
//     setForm(p);
//     setEditId(p._id);
//   };

//   // Delete product
//   const handleDelete = async (id: any) => {
//     await fetch(`/api/products/${id}`, { method: "DELETE" });
//     fetchProducts();
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Product CRUD</h1>

//       <div style={{ marginBottom: 20 }}>
//         <input
//           placeholder="Product Name"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//         />
//         <input
//           placeholder="Price"
//           type="number"
//           value={form.price}
//           onChange={(e) => setForm({ ...form, price: e.target.value })}
//         />
//         <input
//           placeholder="Category"
//           value={form.category}
//           onChange={(e) => setForm({ ...form, category: e.target.value })}
//         />

//         <button onClick={handleSubmit}>
//           {editId ? "Update" : "Add"}
//         </button>
//       </div>

//       <table cellPadding="10">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Price</th>
//             <th>Category</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {products.map((p: any) => (
//             <tr key={p._id}>
//               <td>{p.name}</td>
//               <td>{p.price}</td>
//               <td>{p.category}</td>
//               <td>
//                 <button onClick={() => handleEdit(p)}>Edit</button>
//                 <button onClick={() => handleDelete(p._id)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
