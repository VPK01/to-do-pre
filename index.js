const listElement = document.querySelector('.to-do__list');
const formElement = document.querySelector('.to-do__form');
const inputElement = document.querySelector('.to-do__input');
const taskTemplate = document.querySelector('#to-do__item-template');

const STORAGE_KEY = 'to-do-tasks';

let items = [
  'Сделать проектную работу',
  'Полить цветы',
  'Пройти туториал по Реакту',
  'Сделать фронт для своего проекта',
  'Прогуляться по улице в солнечный день',
  'Помыть посуду',
];

function loadTasks() {
  const savedTasks = localStorage.getItem(STORAGE_KEY);

  if (savedTasks) {
    try {
      const parsedTasks = JSON.parse(savedTasks);
      if (Array.isArray(parsedTasks)) {
        return parsedTasks;
      }
    } catch {
      return items;
    }
  }

  return items;
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getTasksFromDOM() {
  const taskTextElements = document.querySelectorAll('.to-do__item-text');
  const tasks = [];

  taskTextElements.forEach((element) => {
    tasks.push(element.textContent);
  });

  return tasks;
}

function createItem(item) {
  const clone = taskTemplate.content.querySelector('.to-do__item').cloneNode(true);

  const textElement = clone.querySelector('.to-do__item-text');
  const deleteButton = clone.querySelector('.to-do__item-button_type_delete');
  const duplicateButton = clone.querySelector('.to-do__item-button_type_duplicate');
  const editButton = clone.querySelector('.to-do__item-button_type_edit');

  textElement.textContent = item;

  deleteButton.addEventListener('click', () => {
    clone.remove();
    const currentItems = getTasksFromDOM();
    saveTasks(currentItems);
  });

  duplicateButton.addEventListener('click', () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    const currentItems = getTasksFromDOM();
    saveTasks(currentItems);
  });

  editButton.addEventListener('click', () => {
    textElement.setAttribute('contenteditable', 'true');
    textElement.focus();
  });

  textElement.addEventListener('blur', () => {
    textElement.setAttribute('contenteditable', 'false');
    const currentItems = getTasksFromDOM();
    saveTasks(currentItems);
  });

  return clone;
}

formElement.addEventListener('submit', (event) => {
  event.preventDefault();

  const taskText = inputElement.value.trim();
  if (!taskText) {
    return;
  }

  const newItem = createItem(taskText);
  listElement.prepend(newItem);

  items = getTasksFromDOM();
  saveTasks(items);

  inputElement.value = '';
});

items = loadTasks();
items.forEach((item) => {
  const taskElement = createItem(item);
  listElement.append(taskElement);
});