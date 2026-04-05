type buttonProps = {
    text: string;
    onClick: () => void;
};

function Button({ text, onClick }: buttonProps){
    return (
    <>
    <button onClick={onClick}>{text}</button>
    </>
    );
}

export default Button;