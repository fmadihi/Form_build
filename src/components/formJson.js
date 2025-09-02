export const formJson = {
  title: "فرم ثبت‌نام",
  submitText: "ثبت",
  fields: [
    {
      id: "firstName",
      label: "نام",
      type: "text",
      placeholder: "نام خود را وارد کنید",
      validations: {
        required: true,
        minLength: 2,
      },
    },
    {
      id: "age",
      label: "سن",
      type: "number",
      validations: {
        required: true,
        min: 18,
        max: 99,
      },
    },
    {
      id: "gender",
      label: "جنسیت",
      type: "select",
      options: [
        { value: "male", label: "مرد" },
        { value: "female", label: "زن" },
      ],
      validations: { required: true },
    },
    {
      id: "SSN",
      label: "کدملی",
      type: "text",
      validations: { required: true },
    },
    {
      id: "accept",
      label: "الزامی است",
      type: "radio",
      options: [
        { value: "yes", label: "بله" },
        { value: "no", label: "خیر" },
      ],
      validations: { required: true },
    },
  ],
};
