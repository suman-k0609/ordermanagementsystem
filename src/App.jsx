import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <h2>AasaMedChem</h2>
        </div>

        <ul className="menu">
          <li>🏠 Dashboard</li>
          <li>📦 Products</li>
          <li>📊 Inventory</li>
          <li>📄 Quotations</li>
          <li>🛒 Orders</li>
          <li>👥 Users</li>
          <li>⚙️ Settings</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main">

        {/* Header */}
        <div className="header">
          <h1>Inventory & Order Management System</h1>
          <button className="profile-btn">Admin</button>
        </div>

        {/* Dashboard Cards */}
        <div className="cards">
          <div className="card">
            <span>📦</span>
            <h3>Total Products</h3>
            <h2>150</h2>
          </div>

          <div className="card">
            <span>📊</span>
            <h3>Inventory Value</h3>
            <h2>₹5.4L</h2>
          </div>

          <div className="card">
            <span>🛒</span>
            <h3>Total Orders</h3>
            <h2>85</h2>
          </div>

          <div className="card">
            <span>💰</span>
            <h3>Revenue</h3>
            <h2>₹1.2L</h2>
          </div>
        </div>

        {/* Add Product */}
        <div className="section">
          <h2>Add Product</h2>

          <div className="form-grid">
            <input type="text" placeholder="Product Name" />
            <input type="text" placeholder="SKU" />

            <input type="number" placeholder="Price (₹)" />

            <select>
              <option>kg</option>
              <option>g</option>
              <option>L</option>
              <option>mL</option>
              <option>item</option>
            </select>
          </div>

          <button>Add Product</button>
        </div>

        {/* Product Table */}
        <div className="section">
          <h2>Inventory Products</h2>

          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Unit</th>
                <th>Price</th>
                <th>Stock</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Sugar</td>
                <td>SG001</td>
                <td>kg</td>
                <td>₹50</td>
                <td>250</td>
              </tr>

              <tr>
                <td>Oil</td>
                <td>OL001</td>
                <td>L</td>
                <td>₹120</td>
                <td>400</td>
              </tr>

              <tr>
                <td>Rice</td>
                <td>RC001</td>
                <td>kg</td>
                <td>₹60</td>
                <td>300</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Quote Calculator */}
        <div className="section">
          <h2>Quotation Calculator</h2>

          <div className="form-grid">
            <select>
              <option>Sugar</option>
              <option>Oil</option>
              <option>Rice</option>
            </select>

            <input type="number" placeholder="Quantity" />

            <select>
              <option>g</option>
              <option>kg</option>
              <option>mL</option>
              <option>L</option>
              <option>item</option>
            </select>
          </div>

          <div className="quote-box">
            <h3>Conversion Preview</h3>

            <p>Entered Quantity: 500 g</p>
            <p>Base Unit: kg</p>
            <p>Converted Quantity: 0.5 kg</p>
            <p>Rate: ₹50 / kg</p>

            <h2>Total = ₹25</h2>
          </div>

          <button>Generate Quote</button>
          <button className="secondary-btn">Place Order</button>
        </div>

        {/* Orders */}
        <div className="section">
          <h2>Recent Orders</h2>

          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Unit</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>#101</td>
                <td>Sugar</td>
                <td>500</td>
                <td>g</td>
                <td>₹25</td>
                <td>Pending</td>
              </tr>

              <tr>
                <td>#102</td>
                <td>Oil</td>
                <td>2</td>
                <td>L</td>
                <td>₹240</td>
                <td>Approved</td>
              </tr>
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
}

export default App;