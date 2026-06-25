import { useState } from "react";
import styles from "../styles/TodoItem.module.css";

export default function TodoItem({
    todo,
    categoryName,
    onToggleComplete,
    onEdit,
    onDelete,
    formatDate
}) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.title);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleSave = () => {
        if (editText.trim() && editText.trim() !== todo.title) {
            onEdit(todo._id, editText.trim());
        }
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSave();
        } else if (e.key === "Escape") {
            setEditText(todo.title);
            setIsEditing(false);
        }
    };

    const handleDeleteClick = () => {
        if (showConfirm) {
            onDelete(todo._id);
        } else {
            setShowConfirm(true);
            setTimeout(() => setShowConfirm(false), 3000);
        }
    };

    const isCompleted = todo.status === "completed";

    return (
        <div className={`${styles.todoItem} ${isCompleted ? styles.completed : ""}`}>
            {/* Checkbox and Title */}
            <label className={styles.todoCheckboxLabel}>
                <input
                    type="checkbox"
                    checked={isCompleted}
                    onChange={() => onToggleComplete(todo._id)}
                    className={styles.todoCheckbox}
                />
                {isEditing ? (
                    <input
                        type="text"
                        className={styles.inlineEditInput}
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onBlur={handleSave}
                        onKeyDown={handleKeyDown}
                        onClick={(e) => e.stopPropagation()} // Prevents checkbox toggle on click
                        autoFocus
                    />
                ) : (
                    <span className={styles.todoTitle}>{todo.title}</span>
                )}
            </label>

            {/* Metadata Row */}
            <div className={styles.todoMetadata}>
                {categoryName && (
                    <span className={styles.todoCategory}>
                        {categoryName}
                    </span>
                )}
                <span className={styles.todoDate}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="16" x2="12" y2="12" />
                        <line x1="12" y1="8" x2="12.01" y2="8" />
                    </svg>
                    <span>{formatDate(todo.createdAt)}</span>
                </span>
            </div>

            {/* Edit and Delete Actions */}
            <div className={styles.todoActions}>
                {!isEditing && (
                    <button
                        onClick={() => setIsEditing(true)}
                        className={`${styles.todoBtn} ${styles.todoEditBtn}`}
                        title="Edit"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                    </button>
                )}

                <button
                    onClick={handleDeleteClick}
                    className={`${styles.todoBtn} ${styles.todoDeleteBtn}`}
                    title={showConfirm ? "Confirm Delete" : "Delete"}
                    style={{ color: showConfirm ? "#ff5e36" : "inherit" }}
                >
                    {showConfirm ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M3 6h18"></path>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    )}
                </button>
            </div>
        </div>
    );
}
