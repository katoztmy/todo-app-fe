"use client";

import { useState } from "react";
import { useQuery } from "@apollo/client";
import { GetTodosDocument } from "@/gql/graphql";
import type { GetTodosQuery } from "@/gql/graphql";

export default function Home() {
  const [title, setTitle] = useState("");
  const { loading, error, data } = useQuery<GetTodosQuery>(GetTodosDocument, {
    errorPolicy: "all",
    fetchPolicy: "network-only",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    // TODO: バックエンドにmutationが実装されたら追加
    alert(
      "Todoの作成機能は、バックエンドにmutationが実装されたら利用可能になります"
    );
    setTitle("");
  };

  const handleToggle = async (id: string, completed: boolean) => {
    // TODO: バックエンドにmutationが実装されたら追加
    alert(
      "Todoの更新機能は、バックエンドにmutationが実装されたら利用可能になります"
    );
  };

  const handleDelete = async (id: string) => {
    // TODO: バックエンドにmutationが実装されたら追加
    alert(
      "Todoの削除機能は、バックエンドにmutationが実装されたら利用可能になります"
    );
  };

  return (
    <main className="container">
      <div className="todo-container">
        <h1>Todo App</h1>

        <form onSubmit={handleSubmit} className="todo-form">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="新しいTodoを入力..."
            className="todo-input"
          />
          <button type="submit" className="todo-button">
            追加
          </button>
        </form>

        {error && (
          <div className="error">
            エラーが発生しました: {error.message}
            {error.networkError && (
              <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>
                ネットワークエラー:
                バックエンドサーバー（localhost:3000）が起動しているか、CORS設定を確認してください。
              </div>
            )}
          </div>
        )}

        {loading ? (
          <div className="loading">読み込み中...</div>
        ) : (
          <ul className="todo-list">
            {data?.todos?.map((todo) => (
              <li key={todo.id} className="todo-item">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id, todo.completed)}
                  className="todo-checkbox"
                />
                <div style={{ flex: 1 }}>
                  <span
                    className={`todo-text ${todo.completed ? "completed" : ""}`}
                  >
                    {todo.title}
                  </span>
                  {todo.description && (
                    <div
                      style={{
                        fontSize: "0.875rem",
                        color: "#666",
                        marginTop: "0.25rem",
                      }}
                    >
                      {todo.description}
                    </div>
                  )}
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#999",
                      marginTop: "0.25rem",
                    }}
                  >
                    {todo.createdAt &&
                      new Date(todo.createdAt).toLocaleString("ja-JP")}
                    {todo.dueDate &&
                      ` | 期限: ${new Date(todo.dueDate).toLocaleString(
                        "ja-JP"
                      )}`}
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="todo-delete"
                >
                  削除
                </button>
              </li>
            ))}
            {data?.todos?.length === 0 && (
              <li
                style={{ padding: "2rem", textAlign: "center", color: "#999" }}
              >
                Todoがありません
              </li>
            )}
          </ul>
        )}
      </div>
    </main>
  );
}
