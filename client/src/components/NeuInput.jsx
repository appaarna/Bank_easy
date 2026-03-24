function NeuInput({ label, id, type = 'text', value, onChange, placeholder, required = false }) {
    return (
        <div className="mb-4">
            {label && (
                <label htmlFor={id} className="block text-sm font-medium text-slate-600 mb-2">
                    {label}
                </label>
            )}
            <input
                id={id}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className="neu-input"
            />
        </div>
    );
}

export default NeuInput;
