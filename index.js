        let tasks = [
            {
                id: 1,
                text: "Tugas #1",
                completed: false
            },

            {
                id: 2,
                text: "Tugas #2",
                completed: false
            },

            {
                id: 3,
                text: "Tugas #3",
                completed: false
            },

            {
                id: 4,
                text: "Tugas #4",
                completed: false
            },

            {
                id: 5,
                text: "Tugas #5",
                completed: false
            }
        ];



        const taskInput = document.querySelector("#taskInput");

        const addButton = document.querySelector("#addButton");

        const taskList = document.querySelector("#taskList");

        const remainingCount =
            document.querySelector("#remainingCount");

        const readAllButton =
            document.querySelector("#readAllButton");



        let showAll = true;


        function readAllTasks() {

            taskList.innerHTML = "";


            if (tasks.length === 0) {

                const emptyMessage =
                    document.createElement("p");

                emptyMessage.classList.add("empty-message");

                emptyMessage.textContent =
                    "Belum ada task.";

                taskList.appendChild(emptyMessage);

                updateRemainingCount();

                return;
            }


            tasks.forEach(function(task) {

                const taskElement =
                    document.createElement("div");

                taskElement.classList.add("task");


                if (task.completed) {

                    taskElement.classList.add("completed");

                }



                const checkbox =
                    document.createElement("input");

                checkbox.type = "checkbox";

                checkbox.classList.add("task-checkbox");

                checkbox.checked = task.completed;


                checkbox.addEventListener("change", function() {

                    task.completed = checkbox.checked;

                    readAllTasks();

                });



                const taskText =
                    document.createElement("span");

                taskText.classList.add("task-text");

                taskText.textContent = task.text;



                const deleteButton =
                    document.createElement("button");

                deleteButton.classList.add("delete-button");

                deleteButton.textContent = "×";


                deleteButton.addEventListener("click", function() {

                    deleteTask(task.id);

                });



                taskElement.appendChild(checkbox);

                taskElement.appendChild(taskText);

                taskElement.appendChild(deleteButton);


                taskList.appendChild(taskElement);

            });


            updateRemainingCount();

        }



        function addTask() {

            const taskText =
                taskInput.value.trim();


            if (taskText === "") {

                alert("Task tidak boleh kosong!");

                return;

            }

            const newTask = {

                id: Date.now(),

                text: taskText,

                completed: false

            };


            tasks.push(newTask);

            taskInput.value = "";


            readAllTasks();


            taskInput.focus();

        }


        

        function deleteTask(id) {

            tasks = tasks.filter(function(task) {

                return task.id !== id;

            });


            readAllTasks();

        }


    

        function updateRemainingCount() {

            const remaining =
                tasks.filter(function(task) {

                    return task.completed === false;

                });


            remainingCount.textContent =
                remaining.length;

        }


       

        addButton.addEventListener("click", function() {

            addTask();

        });


    

        taskInput.addEventListener("keydown", function(event) {

            if (event.key === "Enter") {

                addTask();

            }

        });


        
        readAllButton.addEventListener("click", function() {

            showAll = !showAll;


            if (showAll) {

                readAllTasks();

                readAllButton.textContent =
                    "Sembunyikan";

            } else {

                taskList.innerHTML = "";

                readAllButton.textContent =
                    "Tampilkan Semua";

            }

        });


       

        readAllTasks();

        readAllButton.textContent = "Sembunyikan";


//Fitur Dark Mode

const darkModeButton = document.querySelector("#darkModeButton");

    darkModeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark");


    if (document.body.classList.contains("dark")) {

        darkModeButton.textContent = "☀️";

    } else {

        darkModeButton.textContent = "🌙";
        

    }

});