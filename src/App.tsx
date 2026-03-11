import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import WriteBlog from './pages/WriteBlog';
import BlogDetails from './components/BlogDetails';

function App() {
  
        // const stored = localStorage.getItem("new-blog")
        // const blogs = stored ? JSON.parse(stored) :[];

  return(
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="write" element={<WriteBlog />} />
        <Route path=':uuid'element={<BlogDetails />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;

