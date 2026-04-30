import { RouterProvider } from "react-router";
import { Toaster } from "react-hot-toast";
import routes from "./routes";
const App = () => {
  return (
    <main>
      <RouterProvider router={routes} />
      <Toaster />
    </main>
  );
};

export default App;
