const button = document.querySelector('.primary-button');
const message = document.querySelector('#message');

let isVisible = false;


button.addEventListener('click', () => {
    isVisible = !isVisible;

    if (isVisible) {
        message.textContent = 'Nice! JavaScript is working ✅';
        button.textContent = 'Hide message';
    } else {
        message.textContent = '';
        button.textContent = 'Click me';
    }
});

const itemInput = document.querySelector('#itemInput');
const addButton = document.querySelector('#addButton');
const list = document.querySelector('#list');

function addItem() {
    const value = itemInput.value.trim();
    if (value === '') return;

    const li = document.createElement('li');
    li.textContent = value;

    list.appendChild(li);

    itemInput.value = '';
    itemInput.focus();
}

addButton.addEventListener('click', addItem);

itemInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        addItem();
    }
});
