import Notes from "./components/Notes"
import Home from "./components/Home"
import SignIn from './components/SignIn'
import SignUp from './components/SignUp'
import { createBrowserRouter, RouterProvider } from "react-router-dom"

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/notes", element: <Notes /> },
  { path: "/signin", element: <SignIn /> },
  { path: "/signup", element: <SignUp /> }

])

function App() {

  return <RouterProvider router={router} />
}

export default App
