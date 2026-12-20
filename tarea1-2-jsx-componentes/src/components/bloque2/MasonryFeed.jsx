// Ejercicio 16: muro asimétrico con column-count (las alturas varían por tarjeta).
const POSTS = [
  { id: 1, title: 'Atardecer', height: 120 },
  { id: 2, title: 'Montañas', height: 200 },
  { id: 3, title: 'Ciudad', height: 150 },
  { id: 4, title: 'Bosque', height: 240 },
  { id: 5, title: 'Playa', height: 110 },
  { id: 6, title: 'Desierto', height: 180 },
  { id: 7, title: 'Lago', height: 220 },
  { id: 8, title: 'Puente', height: 130 },
]

function MasonryFeed({ posts = POSTS }) {
  return (
    <div className="masonry-feed">
      {posts.map((post) => (
        <figure key={post.id} className="masonry-feed__item" style={{ height: post.height }}>
          <figcaption>{post.title}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export default MasonryFeed
