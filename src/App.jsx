import { Routes, Route } from 'react-router-dom'

// Claude: this is scaffolding, not a design. Replace <Home /> and add
// whatever routes/pages this specific brief actually needs (often just "/").
// Design the layout, copy, palette, and type from scratch per the brief -
// do not reuse a previous lead site's structure.
function Home() {
  return <div>Start here.</div>
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  )
}
