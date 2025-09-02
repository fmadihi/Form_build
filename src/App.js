import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
import logo from "./logo.svg";
import "./App.css";
import FormTest from "./components/formTest";
import FormRender from "./components/FormRender";
import {formJson} from './components/formJson'

function App() {

  const handleSubmit = (data) => {
  console.log("فرم ارسال شد:", data);
};



  return (
    <div className="App">
      <BrowserRouter>
        {/* Navigation */}
        <nav>
          <Link to="/FormRender">FormRender</Link> |{" "}
          <Link to="/FormTest">FormTest</Link> |{" "}
          <Link to="/contact">Contact</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route
            path="/FormRender"
            element={
              <FormRender
                schema={formJson}
                onSubmit={handleSubmit}
              />
            }
          />

          <Route path="/FormTest" element={<FormTest />}>
            {/* <Route path="car" element={<CarProducts />} /> */}
            {/* <Route path="bike" element={<BikeProducts />} /> */}
          </Route>
          {/* <Route path="/contact" element={<Contact />} /> */}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
