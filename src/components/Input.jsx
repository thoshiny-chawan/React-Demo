function Input({type,placeholder,value, className= "form-input", onChange,name, ...props }){
    return(
        <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={className}
        {...props}
        />
    );
}

export default Input;
