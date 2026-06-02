const stack = [];
const maxSize = 6;

function renderStack() {
    const container = document.getElementById("stackContainer");
    container.innerHTML = "";

    stack.forEach((value, index) => {
        const div = document.createElement("div");
        div.classList.add("stack-item");

        if (index === stack.length - 1) {
            div.classList.add("top");
            div.innerHTML = value + " ← TOP";
        } else {
            div.innerHTML = value;
        }

        container.appendChild(div);
    });
}

function push() {
    const input = document.getElementById("valueInput");
    const value = input.value;

    if (value === "") {
        showMessage("Enter a value!");
        return;
    }

    if (stack.length >= maxSize) {
        showMessage("Stack Overflow!");
        return;
    }

    stack.push(value);
    renderStack();
    showMessage(value + " pushed.");
    input.value = "";
}

function popElement() {
    if (stack.length === 0) {
        showMessage("Stack Underflow!");
        return;
    }

    const removed = stack.pop();
    renderStack();
    showMessage(removed + " popped.");
}

function peek() {
    if (stack.length === 0) {
        showMessage("Stack is empty.");
        return;
    }

    showMessage("Top Element: " + stack[stack.length - 1]);
}

function showMessage(msg) {
    document.getElementById("message").innerText = msg;
}