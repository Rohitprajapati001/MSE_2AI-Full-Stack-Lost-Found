import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    itemName: "",
    description: "",
    type: "Lost",
    location: ""
  });
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");

  const fetchItems = async () => {
    const res = await API.get("/items");
    setItems(res.data);
  };

  const addItem = async () => {
    await API.post("/items", form, {
      headers: { Authorization: token }
    });
    fetchItems();
  };

  const deleteItem = async (id) => {
    await API.delete(`/items/${id}`, {
      headers: { Authorization: token }
    });
    fetchItems();
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const filtered = items.filter(item =>
    item.itemName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center">
        <h2>Lost & Found Dashboard</h2>
        <button className="btn btn-danger" onClick={logout}>Logout</button>
      </div>

      {/* Add Item */}
      <div className="card p-3 mt-3 shadow">
        <h4>Add Item</h4>
        <input className="form-control mb-2" placeholder="Item Name"
          onChange={e => setForm({ ...form, itemName: e.target.value })}/>
        
        <input className="form-control mb-2" placeholder="Description"
          onChange={e => setForm({ ...form, description: e.target.value })}/>

        <select className="form-control mb-2"
          onChange={e => setForm({ ...form, type: e.target.value })}>
          <option>Lost</option>
          <option>Found</option>
        </select>

        <input className="form-control mb-2" placeholder="Location"
          onChange={e => setForm({ ...form, location: e.target.value })}/>

        <button className="btn btn-dark" onClick={addItem}>Add Item</button>
      </div>

      {/* Search */}
      <input className="form-control mt-3" placeholder="Search items..."
        onChange={e => setSearch(e.target.value)}/>

      {/* Items */}
      <div className="row mt-3">
        {filtered.map(item => (
          <div className="col-md-4" key={item._id}>
            <div className="card p-3 shadow mb-3">
              <h5>{item.itemName}</h5>
              <p>{item.description}</p>
              <span className="badge bg-info">{item.type}</span>
              <p>{item.location}</p>

              <button className="btn btn-danger btn-sm mt-2"
                onClick={() => deleteItem(item._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Dashboard;