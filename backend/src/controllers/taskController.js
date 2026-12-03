
import { supabase } from "../config/supabase.js";

// GET all tasks
export const getTasks = async (req, res) => {
    const { data, error } = await supabase
        .from("tasks")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        return res.status(500).json({ message: error.message });
    }

    res.json(data);
};

// GET single task
export const getTaskById = async (req, res) => {
    const { data, error } = await supabase
        .from("tasks")
        .select("*")
        .eq("id", req.params.id)
        .maybeSingle();

    if (error) {
        return res.status(500).json({ message: error.message });
    }

    if (!data) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json(data);
};

// CREATE task
export const createTask = async (req, res) => {
    const { title } = req.body;

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Task title is required"
        });
    }

    const { data, error } = await supabase
        .from("tasks")
        .insert({ title: title.trim() })
        .select()
        .single();

    if (error) {
        return res.status(500).json({ message: error.message });
    }

    res.status(201).json(data);
};

// UPDATE task
export const updateTask = async (req, res) => {
    const { title, completed } = req.body;

    if (title === undefined && completed === undefined) {
        return res.status(400).json({
            message: "Provide a field to update"
        });
    }

    const updates = {};

    if (title !== undefined) {
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Valid title is required"
            });
        }
        updates.title = title.trim();
    }

    if (completed !== undefined) {
        if (typeof completed !== "boolean") {
            return res.status(400).json({
                message: "Completed must be a boolean"
            });
        }
        updates.completed = completed;
    }

    const { data, error } = await supabase
        .from("tasks")
        .update(updates)
        .eq("id", req.params.id)
        .select()
        .maybeSingle();

    if (error) {
        return res.status(500).json({ message: error.message });
    }

    if (!data) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json(data);
};

// DELETE task
export const deleteTask = async (req, res) => {
    const { data, error } = await supabase
        .from("tasks")
        .delete()
        .eq("id", req.params.id)
        .select("id")
        .maybeSingle();

    if (error) {
        return res.status(500).json({ message: error.message });
    }

    if (!data) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
};
