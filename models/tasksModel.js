//ARREGLO PARA MOSTRAR DATOS A LA HORA DE REALIZAR EL GET
const tasks = [
  {
    id: 1,
    name: "Tarea 1",
    description: "Alimentar al gato",
    completed: false,
    created: new Date(),
    deleted: false,
  },
  {
    id: 2,
    name: "Tarea 2",
    description: "Planchar la ropa",
    completed: false,
    created: new Date(),
    deleted: false,
  },
];

//GET ALL
function getAllTasks() {
  return tasks.filter((task) => !task.deleted);
}

//GET ID
function getByID(id) {
  return tasks.find((item) => item.id === Number(id)) || null;
}

//POST
function createTask(name, description) {
  const newTask = {
    id: tasks.length + 1,
    name,
    description,
    completed: false,
    created: new Date(),
    deleted: false,
  };
  tasks.push(newTask);
  return newTask;
}

// PUT
function updateTask(id, name, description, completed, deleted) {
  const index = tasks.findIndex((item) => item.id === Number(id));
  if (index === -1) return null;

  const current = tasks[index];

  tasks[index] = {
    ...current,
    name: name ?? current.name,
    description: description ?? current.description,
    completed: completed ?? current.completed,
    deleted: deleted ?? current.deleted,
  };

  return tasks[index];
}

// DELETE
function deleteTask(id) {
  const index = tasks.findIndex((item) => item.id === Number(id));
  if (index === -1) return null;

  tasks[index].deleted = true;
  return tasks[index];
}

module.exports = { getAllTasks, getByID, createTask, updateTask, deleteTask };
