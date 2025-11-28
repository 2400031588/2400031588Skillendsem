import { useState } from "react";

export default function useFormHandler(initialValues = {}) {
    const [values, setValues] = useState(initialValues);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues({ ...values, [name]: value });
    };

    const resetForm = () => {
        setValues(initialValues);
    };

    const handleSubmit = (callback) => (e) => {
        e.preventDefault();
        callback(values);
    };

    return { values, handleChange, handleSubmit, resetForm };
}
