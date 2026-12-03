const handleResponse = async (response) => {
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            data.message || "Something went wrong"
        );
    }

    return data;
};

const API_URL = import.meta.env.VITE_API_URL;

// GET all tasks
export const getTasks = async () => {
    const response = await fetch(`${API_URL}/api/tasks`);

   return handleResponse(response); 
    return response.json();
};

// CREATE task
export const createTask = async (title) => {
    const response = await fetch(`${API_URL}/api/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title })
    });

    return handleResponse(response);

    return response.json();
};

// UPDATE task
export const updateTask = async (id, updates) => {
    const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updates)
    });

    return handleResponse(response);

    return response.json();
};

// DELETE task
export const deleteTask = async (id) => {
    const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: "DELETE"
    });

   return handleResponse(response);

    return response.json();
};
