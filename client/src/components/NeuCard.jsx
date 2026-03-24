function NeuCard({ children, className = '', onClick, hover = true }) {
    return (
        <div
            className={`neu-card p-6 ${hover ? 'hover:transform hover:-translate-y-1 cursor-pointer' : ''} ${className}`}
            onClick={onClick}
        >
            {children}
        </div>
    );
}

export default NeuCard;
