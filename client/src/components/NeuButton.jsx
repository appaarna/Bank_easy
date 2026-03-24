function NeuButton({ children, className = '', variant = 'default', type = 'button', disabled = false, onClick, fullWidth = false }) {
    const variants = {
        default: 'neu-btn px-6 py-3 text-slate-700',
        primary: 'neu-btn neu-btn-primary px-6 py-3',
        ghost: 'px-6 py-3 bg-transparent border-none cursor-pointer text-primary-600 font-semibold hover:text-primary-700 transition-colors',
    };

    return (
        <button
            type={type}
            className={`${variants[variant]} ${fullWidth ? 'w-full' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}

export default NeuButton;
