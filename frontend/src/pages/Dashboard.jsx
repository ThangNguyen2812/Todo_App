import { useState, useEffect, useMemo } from "react";
import useAuth from "../hooks/AuthHook";
import Navbar from "../components/Navbar";
import TodoItem from "../components/TodoItem";
import styles from "../styles/Dashboard.module.css";

export default function Dashboard() {
    const { authFetch } = useAuth();
    const [categories, setCategories] = useState([]);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [todos, setTodos] = useState([]);
    const [newTodoTitle, setNewTodoTitle] = useState("");
    const [selectedCategory, setSelectCategory] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState("desc");
    const [page, setPage] = useState(1);

    const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date.toLocaleString("en-US", { month: "short" });
        const year = date.getFullYear();

        const suffix = (d) => {
            if (d > 3 && d < 21) return "th";
            switch (d % 10) {
                case 1:  return "st";
                case 2:  return "nd";
                case 3:  return "rd";
                default: return "th";
            }
        };

        return `${day}${suffix(day)} ${month} ${year}`;
    };

    const getCategoryName = (categoryInput) => {
        if (!categoryInput) return "";
        if (typeof categoryInput === "object") return categoryInput.name || "";
        return categories.find(c => c._id === categoryInput)?.name || "";
    };

    const filteredTodos = useMemo(() => {
        let result = [...todos];

        // 1. Search Query Filter
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter(todo => todo.title.toLowerCase().includes(query));
        }

        // 2. Status Filter
        if (statusFilter !== "all") {
            result = result.filter(todo => todo.status === statusFilter);
        }

        // 3. Sorting
        result.sort((a, b) => {
            let valA, valB;
            if (sortBy === "title") {
                valA = a.title.toLowerCase();
                valB = b.title.toLowerCase();
            } else {
                valA = new Date(a.createdAt);
                valB = new Date(b.createdAt);
            }

            if (valA < valB) return sortOrder === "asc" ? -1 : 1;
            if (valA > valB) return sortOrder === "asc" ? 1 : -1;
            return 0;
        });

        return result;
    }, [todos, searchQuery, statusFilter, sortBy, sortOrder]);

    const paginatedTodos = useMemo(() => {
        const startIndex = (page - 1) * 5;
        return filteredTodos.slice(startIndex, startIndex + 5);
    }, [filteredTodos, page]);

    const totalPages = useMemo(() => {
        return Math.ceil(filteredTodos.length / 5) || 1;
    }, [filteredTodos]);


    
    //fetch categories
    const fetchCategories = async () => {
        try {
            const res = await authFetch("http://localhost:3000/category/categories");
            const data = await res.json();
            if (data.success) setCategories(data.data);
        } catch (err) {
            console.error(err);
        }
    };

    //fech todo items
    const fetchTodos = async () => {
        try {
            const res = await authFetch("http://localhost:3000/todo/todos?limit=10000");
            const data = await res.json();
            if (data.success) setTodos(data.data);
        } catch (err) {
            console.error(err);
        }
    };

    // Load initial categories and todos
    useEffect(() => {
        let active = true;
        const loadData = async () => {
            try {
                // Fetch Categories
                const resCats = await authFetch("http://localhost:3000/category/categories");
                const dataCats = await resCats.json();
                // Fetch Todos
                const resTodos = await authFetch("http://localhost:3000/todo/todos?limit=10000");
                const dataTodos = await resTodos.json();
                if (active) {
                    if (dataCats.success) setCategories(dataCats.data);
                    if (dataTodos.success) setTodos(dataTodos.data);
                }
            } catch (err) {
                console.error("Failed to load dashboard data:", err);
            }
        };
        loadData();
        return () => {
            active = false;
        };
    }, [authFetch]);

    //Add Category
    const handleAddCategory = async (e) => {
        e.preventDefault();
        if (!newCategoryName.trim()) return;

        try {
            const res = await authFetch("http://localhost:3000/category/add", {
                method: "POST",
                body: JSON.stringify({ name: newCategoryName }),
            });
            const data = await res.json();

            if (data.success) {
                setNewCategoryName("");
                fetchCategories();
            }
        } catch (err) {
            console.error(err);
        }
    };

    //Delete Category
    const handleDeleteCategory = async (id) => {
        try {
            const res = await authFetch(`http://localhost:3000/category/delete/${id}`, {
                method: "DELETE",
            });
            const data = await res.json();
            if (data.success) fetchCategories();
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddTodo = async (e) => {
        e.preventDefault();
        if (!newTodoTitle.trim()) return;

        try {
            const res = await authFetch("http://localhost:3000/todo/add", {
                method: "POST",
                body: JSON.stringify({ title: newTodoTitle, category: selectedCategory }),
            });
            const data = await res.json();

            if (data.success) {
                setNewTodoTitle("");
                setSelectCategory("");
                fetchTodos();
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleToggleTodo = async (id) => {
        try {
            const res = await authFetch(`http://localhost:3000/todo/update/${id}/toggle`, {
                method: "PUT",
            });
            const data = await res.json();
            if (data.success) fetchTodos();
        } catch (err) {
            console.error(err);
        }
    };

    const handleSaveTodoEdit = async (id, newTitle) => {
        try {
            const res = await authFetch(`http://localhost:3000/todo/update/${id}`, {
                method: "PUT",
                body: JSON.stringify({ title: newTitle }),
            });
            const data = await res.json();
            if (data.success) {
                fetchTodos();
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteTodo = async (id) => {
        try {
            const res = await authFetch(`http://localhost:3000/todo/delete/${id}`, {
                method: "DELETE",
            });
            const data = await res.json();
            if (data.success) fetchTodos();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className={styles.container}>
            <Navbar 
                searchQuery={searchQuery} 
                setSearchQuery={(q) => {
                    setSearchQuery(q);
                    setPage(1);
                }} 
            />
            <div className={styles.content}>
                {/* Todos Panel (First, main focus) */}
                <div className={styles.section}>
                    <h3>To-Do Items</h3>
                    <form onSubmit={handleAddTodo} className={styles.flexGroup}>
                        <input
                            type="text"
                            className={styles.input}
                            value={newTodoTitle}
                            onChange={(e) => setNewTodoTitle(e.target.value)}
                            placeholder="Add new Task..."
                        />
                        <select
                            className={styles.select}
                            value={selectedCategory}
                            onChange={(e) => setSelectCategory(e.target.value)}
                        >
                            <option value="">Select Category (Optional)</option>
                            {categories.map((c) => (
                                <option key={c._id} value={c._id}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                        <button type="submit" className={styles.button}>Add</button>
                    </form>
                    {/* Filter & Sort Controls */}
                    <div className={styles.controlsRow}>
                        <div className={styles.controlGroup}>
                            <span className={styles.controlLabel}>Filter</span>
                            <select
                                className={styles.controlSelect}
                                value={statusFilter}
                                onChange={(e) => {
                                    setStatusFilter(e.target.value);
                                    setPage(1);
                                }}
                            >
                                <option value="all">All</option>
                                <option value="pending">Pending</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                        <div className={styles.controlGroup}>
                            <span className={styles.controlLabel}>Sort</span>
                            <select
                                className={styles.controlSelect}
                                value={sortBy}
                                onChange={(e) => {
                                    setSortBy(e.target.value);
                                    setPage(1);
                                }}
                            >
                                <option value="createdAt">Added date</option>
                                <option value="title">Alphabetical</option>
                            </select>
                            <button
                                type="button"
                                className={styles.sortOrderBtn}
                                onClick={() => {
                                    setSortOrder(prev => prev === "asc" ? "desc" : "asc");
                                    setPage(1);
                                }}
                                title="Toggle sort direction"
                            >
                                {sortOrder === "asc" ? "▲" : "▼"}
                            </button>
                        </div>
                    </div>

                    <ul className={styles.list}>
                        {paginatedTodos.map((t) => (
                            <TodoItem
                                key={t._id}
                                todo={t}
                                categoryName={getCategoryName(t.category)}
                                onToggleComplete={handleToggleTodo}
                                onEdit={handleSaveTodoEdit}
                                onDelete={handleDeleteTodo}
                                formatDate={formatDate}
                            />
                        ))}
                    </ul>

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                        <div className={styles.paginationRow}>
                            <button
                                type="button"
                                className={styles.paginationBtn}
                                onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                                disabled={page === 1}
                            >
                                &larr; Prev
                            </button>
                            <span className={styles.paginationInfo}>
                                Page {page} of {totalPages}
                            </span>
                            <button
                                type="button"
                                className={styles.paginationBtn}
                                onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={page === totalPages}
                            >
                                Next &rarr;
                            </button>
                        </div>
                    )}
                </div>

                {/* Categories Panel (Second, smaller and compact) */}
                <div className={styles.categoriesSection}>
                    <h4>Categories</h4>
                    <form onSubmit={handleAddCategory} className={styles.flexGroup}>
                        <input
                            type="text"
                            className={`${styles.input} ${styles.smallInput}`}
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                            placeholder="Add new Category..."
                        />
                        <button type="submit" className={`${styles.button} ${styles.smallButton}`}>Add</button>
                    </form>
                    <ul className={styles.categoriesList}>
                        {categories.map((c) => (
                            <li key={c._id} className={styles.categoryChip}>
                                <span>{c.name}</span>
                                <button
                                    onClick={() => handleDeleteCategory(c._id)}
                                    className={styles.chipDeleteBtn}
                                    title="Delete category"
                                >
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}