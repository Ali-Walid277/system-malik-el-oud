import useAppStore from "../store/appStore";

function StoreTest() {
  const isSidebarOpen = useAppStore((state) => state.isSidebarOpen);
  const toggleSidebar = useAppStore((state) => state.toggleSidebar);

  return (
    <div className="p-6">
      <h1>Sidebar is {isSidebarOpen ? "Open" : "Closed"}</h1>

      <button onClick={toggleSidebar}>Toggle Sidebar</button>
    </div>
  );
}

export default StoreTest;
