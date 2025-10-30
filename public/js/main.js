var todoInput = document.querySelector('#todo-input');
var todoList = document.querySelector('#todo-list');
var clearCompleted = document.querySelector('#todo-clearCompleted');
var itemsLeft = document.querySelector('#todo-itemsLeft');
var allLink = document.querySelector('#link_all');
var activeLink = document.querySelector('#link_active');
var completedLink = document.querySelector('#link_completed');
// --delete this-- var todos = JSON.parse(sessionStorage.getItem('data')) || [];
var todos = [];

// dom things
//
todoInput.addEventListener('keypress', createTodo); 
todoList.addEventListener('click', destroyTodo);
//clearCompleted.addEventListener('click', clearTodos);
//todoList.addEventListener('click', toggleComplete);

window.addEventListener('load', () => render(window.location.hash));
window.addEventListener('hashchange', () => render(window.location.hash));

async function render(path) {
    // get todos
    //
    var renderedTodos = await getTodos();

    // clear view
    //
    todoList.innerHTML = '';

    //var renderedTodos = getTodos();
    //console.log(renderedTodos);

    // filter todos based on url && update selected
    //
    if (path == '#active') {
        renderedTodos = todos.filter((todo) => !todo.completed);
        allLink.classList.remove('selected');
        activeLink.classList.add('selected');
        completedLink.classList.remove('selected');
    } else if (path == '#completed') {
        renderedTodos = todos.filter((todo) => todo.completed);
        allLink.classList.remove('selected');
        activeLink.classList.remove('selected');
        completedLink.classList.add('selected');
    } else {
        allLink.classList.add('selected');
        activeLink.classList.remove('selected');
        completedLink.classList.remove('selected');
    }

    // render todos
    //
    for (let todo of renderedTodos) {
        let div = document.createElement('div');
        let input = document.createElement('input');
        let label = document.createElement('label');
        let span = document.createElement('span');
        
        div.setAttribute('data-id', todo.id);
        div.classList.add('todo');
        input.setAttribute('type', 'checkbox');
        if (todo.completed) {
            input.checked = true;            
        }
        label.classList.add('todo-label');
        label.append(todo.text);
        span.classList.add('todo-delete');
        
        div.append(input, label, span);
        todoList.append(div);
    }

    // update `items left`
    //
    var itemsCompleted = 0;
    var text_itemsLeft;
    for (let todo of todos) {
        if (todo.completed == true)
            itemsCompleted++;
    }
    text_itemsLeft = `${todos.length - itemsCompleted} items left`;
    itemsLeft.innerHTML = text_itemsLeft;
}

async function createTodo() {
    if (event.key === 'Enter' && todoInput.value.trim().length !== 0) {
        let todo = { text: todoInput.value.trim() };

        try {
            const response = await axios.post('api/todos', todo);
            todoInput.value = '';
            render(window.location.hash);
        } catch (error) {
            console.error(error);
        }        
    }
}

function toggleComplete() {
    if (event.target.tagName == 'INPUT') {
        for (let todo of todos) {
            if (todo.id == event.target.parentNode.dataset.id) {
                todo.completed = !todo.completed;
            }
        }
        render(window.location.hash);
        save();
    }
}

async function destroyTodo() {
    if (event.target.classList.contains('todo-delete')) {
        var id = event.target.parentNode.dataset.id;

        try {
            const response = await axios.delete(`api/todos/${id}`);
            render(window.location.hash);
        } catch (error) {
            console.error(error);
        }   
    }
}

function clearTodos() {
    todos = todos.filter(function(todo) {
        return !todo.completed;
    });
    render(window.location.hash);
    save();
}

function getRandomID() {
	var min = Math.ceil(1000);
	var	max = Math.floor(9999);
	return Math.floor(Math.random() * (max - min + 1) + min);
}

async function getTodos() {
    try {
        const response = await axios.get('/api/todos');
        return response.data;
    } catch (e) {
        console.log(e);
        return [];
    }
}

function save() {
    sessionStorage.setItem('data', JSON.stringify(todos));
}
