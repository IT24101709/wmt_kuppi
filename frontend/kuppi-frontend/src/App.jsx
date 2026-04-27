import { useEffect, useState } from 'react';
import { getItems } from './api';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';

function App() {
  const [items, setItems] = useState([]);

  // Function to refresh the list from the backend
  const fetchItems = async () => {
    try {
      const res = await getItems();
      setItems(res.data);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };

  // Initial load
  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Item Manager</h1>
      
      {/* 1. Form to add new items */}
      {/* Tip: Pass fetchItems so the list updates after a post */}
      <ItemForm onRefresh={fetchItems} />
      
      <hr />

      {/* 2. List to display items */}
      <ItemList items={items} onRefresh={fetchItems} />
    </div>
  );
}

export default App;