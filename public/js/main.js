var todoInput = document.querySelector('#todo-input');
var todoList = document.querySelector('#todo-list');
var clearCompleted = document.querySelector('#todo-clearCompleted');
var itemsLeft = document.querySelector('#todo-itemsLeft');
var allLink = document.querySelector('#link_all');
var activeLink = document.querySelector('#link_active');
var completedLink = document.querySelector('#link_completed');
// --delete this-- var todos = JSON.parse(sessionStorage.getItem('data')) || [];
var todos = [];

init();

async function init() {
  try {
    const response = await axios.get('/api/todos');
    todos = response.data;
    render(window.location.hash)
  } catch (error) {
    console.error(error);
  }
};

// dom things
//
todoInput.addEventListener('keypress', createTodo); 
clearCompleted.addEventListener('click', clearTodos);
todoList.addEventListener('click', destroyTodo);
todoList.addEventListener('click', toggleComplete);

window.addEventListener('load', () => render(window.location.hash));
window.addEventListener('hashchange', () => render(window.location.hash));

function render(path) {
    // clear view
    //
    todoList.innerHTML = '';
    var renderedTodos = todos;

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

function destroyTodo() {
    if (event.target.classList.contains('todo-delete')) {
        todos = todos.filter(function(todo) {
            return event.target.parentNode.dataset.id != todo.id;
        });
        render(window.location.hash);
        save();
    }
}

function clearTodos() {
    todos = todos.filter(function(todo) {
        return !todo.completed;
    });
    render(window.location.hash);
    save();
}

function createTodo() {
    if (event.key === 'Enter' && todoInput.value.trim().length !== 0) {
        let todo = {
            id: getRandomID(),
            text: todoInput.value.trim(),
            completed: false
        };

        todoInput.value = '';
        todos.push(todo);
        render(window.location.hash);
        save();
    }
}

function dummyList() {
    var todo1 = { id: 2918, text: 'Go to grocery store', completed: true };
    var todo2 = { id: 4182, text: 'Find children', completed: true }
    var todo3 = { id: 1009, text: 'Eat Dinner', completed: false }
    todos.push(todo1, todo2, todo3);
}

function getRandomID() {
	var min = Math.ceil(1000);
	var	max = Math.floor(9999);
	return Math.floor(Math.random() * (max - min + 1) + min);
}

function save() {
    sessionStorage.setItem('data', JSON.stringify(todos));
}
