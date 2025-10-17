const addBtn = document.getElementById('addTodoBtn');
const modal = document.getElementById('todoModal');
const closeModal = document.getElementById('closeModal');
const saveBtn = document.getElementById('saveTodoBtn');
const todoInput = document.getElementById('todoInput');
const todoTable = document.getElementById('todoTable');
const todoBody = document.getElementById('todoBody');
const emptyState = document.getElementById('emptyState');
const modalTitle = document.getElementById('modalTitle');

let todos = [];
let editIndex = null;

function renderTodos() {
  todoBody.innerHTML = "";
  if (todos.length === 0) {
    todoTable.style.display = "none";
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";
  todoTable.style.display = "table";

  todos.forEach((todo, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${index + 1}</td>
      <td class="${todo.completed ? 'completed' : ''}">${todo.text}</td>
      <td>${todo.completed ? '✅ Selesai' : '⏳ Belum'}</td>
      <td>
        <button class="toggle-btn" onclick="toggleTodo(${index})">Toggle</button>
        <button class="edit-btn" onclick="editTodo(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteTodo(${index})">Hapus</button>
      </td>
    `;
    todoBody.appendChild(row);
  });
}

function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

function deleteTodo(index) {
  if (confirm("Yakin ingin menghapus Tugas ini?")) {
    todos.splice(index, 1);
    renderTodos();
  }
}

function editTodo(index) {
  editIndex = index;
  modalTitle.textContent = "Edit Tugas";
  todoInput.value = todos[index].text;
  modal.style.display = "block";
}

addBtn.onclick = () => {
  editIndex = null;
  modalTitle.textContent = "Tambah Tugas";
  todoInput.value = "";
  modal.style.display = "block";
};

closeModal.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target == modal) modal.style.display = "none"; };

saveBtn.onclick = () => {
  const text = todoInput.value.trim();
  if (text === "") return alert("Isi Tugas tidak boleh kosong!");

  if (editIndex !== null) {
    todos[editIndex].text = text;
  } else {
    todos.push({ text, completed: false });
  }

  modal.style.display = "none";
  renderTodos();
};

renderTodos();