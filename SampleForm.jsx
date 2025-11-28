import useFormHandler from "../hooks/useFormHandler";

export default function SampleForm() {
    const { values, handleChange, handleSubmit, resetForm } = useFormHandler({
        name: "",
        email: "",
    });

    const submitForm = (data) => {
        alert("Form Submitted! " + JSON.stringify(data));
    };

    return (
        <form onSubmit={handleSubmit(submitForm)}>
            <h2>Reusable Form Example</h2>

            <input 
                type="text"
                name="name"
                placeholder="Enter your name"
                value={values.name}
                onChange={handleChange}
            />

            <input 
                type="email"
                name="email"
                placeholder="Enter your email"
                value={values.email}
                onChange={handleChange}
            />

            <button type="submit">Submit</button>
            <button type="button" onClick={resetForm}>Reset</button>
        </form>
    );
}
