document.addEventListener('DOMContentLoaded', () => {
    // Universal navigation handler for tab-like buttons if applicable
    const tabButtons = document.querySelectorAll('.tab-buttons .tab-button');
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                // In a real app, this would switch content or navigate
                console.log(`${button.textContent} tab clicked.`);
                // For this lo-fi, we just change active state
            });
        });
    }

    // Login/Register page specific logic
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginButton = document.getElementById('loginButton');
    const registerButton = document.getElementById('registerButton');

    if (loginTab && registerTab && loginForm && registerForm) {
        function showLoginForm() {
            loginForm.style.display = 'block';
            registerForm.style.display = 'none';
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
            loginButton.style.display = 'block';
            registerButton.style.display = 'none';
        }

        function showRegisterForm() {
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
            registerTab.classList.add('active');
            loginTab.classList.remove('active');
            loginButton.style.display = 'none';
            registerButton.style.display = 'block';
        }

        loginTab.addEventListener('click', showLoginForm);
        registerTab.addEventListener('click', showRegisterForm);

        // Initially show login form
        showLoginForm();
    }


    // Generic list item management (for Shopping List and Category pages)
    const addItemButton = document.querySelector('.add-item-section .button');
    const newItemInput = document.querySelector('.add-item-section input');
    const itemList = document.getElementById('itemList');

    if (addItemButton && newItemInput && itemList) {
        addItemButton.addEventListener('click', () => {
            const itemName = newItemInput.value.trim();
            if (itemName) {
                const li = document.createElement('div');
                li.classList.add('list-item');

                // For Shopping List, include checkbox
                if (itemList.classList.contains('shopping-list')) {
                    const checkbox = document.createElement('input');
                    checkbox.type = 'checkbox';
                    checkbox.addEventListener('change', (event) => {
                        li.style.textDecoration = event.target.checked ? 'line-through' : 'none';
                        li.style.color = event.target.checked ? '#888' : '#333';
                        console.log(`Item "${itemName}" is ${event.target.checked ? 'bought' : 'not bought'}.`);
                    });
                    li.appendChild(checkbox);
                }

                const span = document.createElement('span');
                span.textContent = itemName;
                li.appendChild(span);

                const deleteButton = document.createElement('button');
                deleteButton.classList.add('delete-button');
                deleteButton.textContent = '✖';
                deleteButton.addEventListener('click', () => {
                    li.remove();
                    console.log(`Item "${itemName}" deleted.`);
                });
                li.appendChild(deleteButton);

                itemList.appendChild(li);
                newItemInput.value = ''; // Clear input
                console.log(`Added: ${itemName}`);
            }
        });
    }

    // Add a simple active state for navigation bar links
    const navLinks = document.querySelectorAll('.navigation-bar a');
    navLinks.forEach(link => {
        if (link.href === window.location.href) {
            link.classList.add('active');
        }
    });
});