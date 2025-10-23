export function Completed(props) {
    return (
        <>
            <input type="checkbox" checked={props.todo.completed}
                onChange={props.onInputChange}
            />
            <span onDblClick={(e) => {
                e.target.setAttribute("contenteditable", true);
                e.target.focus();
            }}
                onBlur={(e) => {
                    e.target.removeAttribute("contenteditable");
                    props.onTextChange(e.target.innerText);
                }}
            >
                <Show when={props.todo.completed} fallback={props.children}>
                    <s style="pointer-events: none">{props.children}</s>
                </Show>
            </span>
            <button onClick={props.onRemove}>❌</button >
        </>
    )
}