import { useState } from "react";

export default function FormRenderer({ schema, onSubmit }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [formValues, setFormValues] = useState(
    schema.fields.reduce((acc, field) => {
      acc[field.id] = ""   // مقدار اولیه خالی
      return acc
    }, {})
  )
  if (!schema || !schema.fields) {
    return <div>خطا: اسکیمای فرم معتبر نیست</div>;
  }
  console.log(values,formValues)
  const handleChange = (id, value) => {
  console.log(`Change: ${id} =>`, value);

    setValues((prev) => ({ ...prev, [id]: value }));
    setFormValues((prev) => ({ ...prev, [id]: value }));
  };

  const validateField = (field, value) => {
    const v = field.validations || {};
    if (v.required && !value) return "پر کردن الزامی است";
    if (v.minLength && value.length < v.minLength)
      return `حداقل ${v.minLength} کاراکتر`;
    if (v.min && value < v.min) return `حداقل مقدار ${v.min}`;
    if (v.max && value > v.max) return `حداکثر مقدار ${v.max}`;
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    schema.fields.forEach((field) => {
      const err = validateField(field, values[field.id]);
      if (err) newErrors[field.id] = err;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      onSubmit(values);
    }
  };

  const renderField = (field) => {
    switch (field.type) {
      case "text":
      case "number":
        return (
          <input
            type={field.type}
            placeholder={field.placeholder}
            value={values[field.id] || ""}
            onChange={(e) => handleChange(field.id, e.target.value)}
          />
        );
      case "select":
        return (
          <select
            value={values[field.id] || ""}
            onChange={(e) => handleChange(field.id, e.target.value)}
          >
            <option value="">انتخاب کنید</option>
            {field.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );
      case "checkbox":
        return (
          <input
            type="checkbox"
            checked={!!values[field.id]}
            onChange={(e) => handleChange(field.id, e.target.checked)}
          />
        );
      case "radio":
        return (
          <>
            {field.options?.map((opt) => (
              <label key={opt.value} for={opt.value} style={{ display: "flex", flexDirection: "row-reverse", alignItems: "center", gap: "5px",justifyContent:'center' }}>
                <input
                  type="radio"
                  id={opt.value}
                  name={field.id}
                  value={opt.value}
                  checked={values[field.id] === opt.value}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                />

                {opt.label}
              </label>
            ))}
          </>
        );

      default:
        return <div>نوع ناشناخته: {field.type}</div>;
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{schema.title}</h2>
      {schema.fields.map((field) => (
        <div key={field.id} style={{ marginBottom: "15px" }}>
          <label>{field.label}</label>
          <br />
          {renderField(field)}
          {errors[field.id] && (
            <div style={{ color: "red" }}>{errors[field.id]}</div>
          )}
        </div>
      ))}
      <button type="submit">{schema.submitText || "ارسال"}</button>
    </form>
  );
}
