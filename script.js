class TodoApp {
  constructor() {
    this.tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    this.filter = "all";

    this.taskInput = document.getElementById("taskInput");
    this.prioritySelect = document.getElementById("prioritySelect");
    this.taskTime = document.getElementById("taskTime");

    this.addBtn = document.getElementById("addBtn");
    this.taskList = document.getElementById("taskList");
    this.filterBtns = document.querySelectorAll(".filters button");

    this.addBtn.addEventListener("click", () => this.addTask());
    this.taskInput.addEventListener("keyup", (e) => e.key === "Enter" && this.addTask());

    this.filterBtns.forEach(btn =>
      btn.addEventListener("click", (e) => this.changeFilter(e))
    );

    this.checkReminders();
    setInterval(() => this.checkReminders(), 5000);

    this.renderUI();
  }

  save() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  addTask() {
    const text = this.taskInput.value.trim();
    const priority = this.prioritySelect.value;
    const time = this.taskTime.value;

    if (!text) return alert("Enter a task!");

    this.tasks.push({
      text,
      priority,
      time,
      completed: false,
      reminded: false
    });

    this.taskInput.value = "";
    this.taskTime.value = "";
    this.save();
    this.renderUI();
  }

  deleteTask(index) {
    this.tasks.splice(index, 1);
    this.save();
    this.renderUI();
  }

  toggleComplete(index) {
    this.tasks[index].completed = !this.tasks[index].completed;
    this.save();
    this.renderUI();
  }

  editTask(index) {
    const newTask = prompt("Edit your task:", this.tasks[index].text);
    if (newTask) {
      this.tasks[index].text = newTask;
      this.save();
      this.renderUI();
    }
  }

  checkReminders() {
    const now = new Date().getTime();

    this.tasks.forEach(task => {
      if (!task.time || task.reminded) return;

      const taskTime = new Date(task.time).getTime();

      if (now >= taskTime) {
        alert(`Reminder: ${task.text}`);
        task.reminded = true;
        this.save();
      }
    });
  }

  changeFilter(e) {
    this.filter = e.target.dataset.filter;

    this.filterBtns.forEach(btn => btn.classList.remove("active"));
    e.target.classList.add("active");

    this.renderUI();
  }

  getFilteredTasks() {
    if (this.filter === "active") {
      return this.tasks.filter(t => !t.completed);
    }
    if (this.filter === "completed") {
      return this.tasks.filter(t => t.completed);
    }
    return this.tasks;
  }

  renderUI() {
    this.taskList.innerHTML = "";

    this.getFilteredTasks().forEach((task, index) => {
      const li = document.createElement("li");

      li.className = task.completed ? "completed" : "";
      li.classList.add(`priority-${task.priority}`);

      li.innerHTML = `
        <div>${task.text}</div>

        ${task.time ? `<div class="reminder">⏰ ${task.time}</div>` : ""}

        <div class="actions">
          <button class="complete-btn">✔</button>
          <button class="edit-btn">Edit</button>
          <button class="delete-btn">Del</button>
        </div>
      `;

      li.querySelector(".complete-btn").onclick =
        () => this.toggleComplete(this.tasks.indexOf(task));

      li.querySelector(".edit-btn").onclick =
        () => this.editTask(this.tasks.indexOf(task));

      li.querySelector(".delete-btn").onclick =
        () => this.deleteTask(this.tasks.indexOf(task));

      this.taskList.appendChild(li);
    });
  }
}

new TodoApp();
