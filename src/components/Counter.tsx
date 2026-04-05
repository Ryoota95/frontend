type counterProps = {
    text: number;
};

function Counter({ text }: counterProps){
    return <p>nilai counter: {text}</p>;
}

type counterProfileProps = {
    text: string;
};
export function CounterProfile({ text }: counterProfileProps){
    return <p>{text}</p>;
}

export default Counter;