import { useState } from "react"
import { FormBuilder } from "./FormBuilder"

function FormTest() {
  const [values, setValues] = useState({})

  const handleChange = (id, value) => {
    setValues(prev => ({ ...prev, [id]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form values:", values)
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{FormBuilder.title}</h1>
      <form onSubmit={handleSubmit}>
        {FormBuilder.fields.map(field => (
          <div key={field.id} style={{ marginBottom: "15px" }}>
            <label>{field.label}{field.required && "*"}</label>
            <br />
            <input
              type={field.type}
              placeholder={field.placeholder}
              required={field.required}
              onChange={(e) => handleChange(field.id, e.target.value)}
            />
          </div>
        ))}
        <button type="submit">ارسال</button>
      </form>
    </div>
  )
}

export default FormTest
