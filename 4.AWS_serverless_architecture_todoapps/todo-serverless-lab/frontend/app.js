import { UserManager, WebStorageStateStore } from "oidc-client-ts";

// --- AUTH CONFIGURATION ---
const cognitoAuthConfig = {
    authority: CONFIG.AUTHORITY,
    client_id: CONFIG.CLIENT_ID,
    redirect_uri: CONFIG.REDIRECT_URI,
    response_type: "code",
    scope: "email openid profile",
    userStore: new WebStorageStateStore({ store: window.localStorage }),
    automaticSilentRenew: true,
    loadUserInfo: true,
};

const userManager = new UserManager(cognitoAuthConfig);

async function signOutRedirect() {
    const clientId = CONFIG.CLIENT_ID;
    const logoutUri = CONFIG.LOGOUT_URI;
    const cognitoDomain = CONFIG.COGNITO_DOMAIN;
    window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`;
}

// --- DOM ELEMENTS ---
const loginBtn = document.getElementById('signIn');
const logoutBtn = document.getElementById('signOut');
const appContent = document.getElementById('app-content');
const unauthMessage = document.getElementById('unauthorized-message');
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const spinner = document.getElementById('loading-spinner');

// --- STATE ---
let currentUser = null;

// --- AUTH LOGIC ---
const checkAuthState = async () => {
    // Detect if we are returning from a login redirect
    const url = new URL(window.location.href);
    if (url.searchParams.has("code") || url.searchParams.has("state")) {
        try {
            await userManager.signinCallback();
            // Clean the URL
            window.history.replaceState({}, document.title, window.location.pathname);
        } catch (error) {
            console.error("Error processing callback:", error);
        }
    }

    currentUser = await userManager.getUser();
    
    if (currentUser && !currentUser.expired) {
        loginBtn.classList.add('hidden');
        logoutBtn.classList.remove('hidden');
        unauthMessage.classList.add('hidden');
        appContent.classList.remove('hidden');
        
        fetchTodos();
    } else {
        loginBtn.classList.remove('hidden');
        logoutBtn.classList.add('hidden');
        unauthMessage.classList.remove('hidden');
        appContent.classList.add('hidden');
    }
};

// --- API LOGIC ---
const apiFetch = async (endpoint, options = {}) => {
    const user = await userManager.getUser();
    if (!user || user.expired) {
        await checkAuthState();
        return;
    }
    
    spinner.classList.remove('hidden');
    try {
        const res = await fetch(`${CONFIG.API_URL}${endpoint}`, {
            ...options,
            headers: {
                'Authorization': `Bearer ${user.id_token}`,
                'Content-Type': 'application/json',
                ...options.headers
            }
        });
        
        if (res.status === 401) {
            console.warn("API returned 401. This might be temporary clock skew. Will not force logout.");
            const errorData = await res.json().catch(() => ({}));
            console.error("401 Details:", errorData);
            return null;
        }
        
        if (res.status === 204) return null;
        return await res.json();
    } catch (err) {
        console.error('API Error:', err);
    } finally {
        spinner.classList.add('hidden');
    }
};

const fetchTodos = async () => {
    const data = await apiFetch('/todos');
    if (data) renderTodos(data);
};

const addTodo = async (e) => {
    e.preventDefault();
    const title = todoInput.value.trim();
    if (!title) return;

    todoInput.value = '';
    await apiFetch('/todos', {
        method: 'POST',
        body: JSON.stringify({ title })
    });
    fetchTodos();
};

const toggleTodo = async (id, completed) => {
    await apiFetch(`/todos/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ completed })
    });
    fetchTodos();
};

const deleteTodo = async (id) => {
    await apiFetch(`/todos/${id}`, {
        method: 'DELETE'
    });
    fetchTodos();
};

// --- UI LOGIC ---
const renderTodos = (todos) => {
    todoList.innerHTML = '';
    if (todos.length === 0) {
        todoList.innerHTML = '<li style="text-align:center; color:#888;">No tasks yet. Add one above!</li>';
        return;
    }

    todos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <div class="todo-content">
                <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
                <span class="todo-title">${todo.title}</span>
            </div>
            <button class="delete-btn">&times;</button>
        `;

        li.querySelector('.todo-checkbox').addEventListener('change', (e) => toggleTodo(todo.todoId, e.target.checked));
        li.querySelector('.delete-btn').addEventListener('click', () => deleteTodo(todo.todoId));
        
        todoList.appendChild(li);
    });
};

// --- INIT ---
loginBtn.addEventListener('click', () => userManager.signinRedirect());
logoutBtn.addEventListener('click', () => signOutRedirect());
todoForm.addEventListener('submit', addTodo);

// Initial check
checkAuthState();
