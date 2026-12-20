function Sidebar({ items }) {
  return (
    <aside className="ad-sidebar">
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  )
}

export default Sidebar
