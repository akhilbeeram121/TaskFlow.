
let tasks = [
    {
        id: 1,
        title: "Learn Node.js",
        completed: false
    },
    {
        id: 2,
        title: "Learn Supabase",
        completed: false
    }
];

// GET all tasks
export const getTasks = (req, res) => {
    res.json(tasks);
};

// GET single task
export const getTaskById = (req, res) => {
    const task = tasks.find(
        (t) => t.id === Number(req.params.id)
    );

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.json(task);
};

// CREATE task
export const createTask = (req, res) => {
    const { title } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            message: "Task title is required"
        });
    }

    const newTask = {
        id: Date.now(),
        title: title.trim(),
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
};

// UPDATE task
export const updateTask = (req, res) => {
    const task = tasks.find(
        (t) => t.id === Number(req.params.id)
    );

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const { title, completed } = req.body;

    if (title !== undefined) {
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Valid task title is required"
            });
        }

        task.title = title.trim();
    }

    if (completed !== undefined) {
        if (typeof completed !== "boolean") {
            return res.status(400).json({
                message: "Completed must be a boolean"
            });
        }

        task.completed = completed;
    }

    res.json(task);
};

// DELETE task
export const deleteTask = (req, res) => {
    const taskExists = tasks.some(
        (t) => t.id === Number(req.params.id)
    );

    if (!taskExists) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks = tasks.filter(
        (t) => t.id !== Number(req.params.id)
    );

    res.json({
        message: "Task deleted successfully"
    });
};
