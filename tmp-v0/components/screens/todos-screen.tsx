"use client"

import { useState } from "react"
import { useAppStore } from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Trash2, CheckCircle2, Circle } from "lucide-react"
import { cn } from "@/lib/utils"

export function TodosScreen() {
  const { todos, addTodo, deleteTodo, toggleTodo } = useAppStore()
  const [newTodo, setNewTodo] = useState("")
  const [showInput, setShowInput] = useState(false)

  const completedCount = todos.filter((t) => t.completed).length
  const pendingTodos = todos.filter((t) => !t.completed)
  const completedTodos = todos.filter((t) => t.completed)

  const handleAddTodo = () => {
    if (newTodo.trim()) {
      addTodo(newTodo.trim())
      setNewTodo("")
      setShowInput(false)
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border px-6 pt-12 pb-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">오늘 할 일</h1>
              <p className="text-sm text-muted-foreground mt-1">
                {new Date().toLocaleDateString("ko-KR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  weekday: "long",
                })}
              </p>
            </div>
          </div>

          {/* Progress */}
          <div className="bg-secondary/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">진행 상황</span>
              <span className="text-sm font-medium text-foreground">
                {completedCount}/{todos.length} 완료
              </span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{
                  width: `${todos.length > 0 ? (completedCount / todos.length) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-6 py-6 space-y-6">
        {/* Add Todo */}
        {showInput ? (
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex gap-2">
                <Input
                  placeholder="할 일을 입력하세요"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
                  className="h-10"
                  autoFocus
                />
                <Button onClick={handleAddTodo} size="sm" className="h-10 px-4">
                  추가
                </Button>
              </div>
              <button
                onClick={() => {
                  setShowInput(false)
                  setNewTodo("")
                }}
                className="text-sm text-muted-foreground mt-2"
              >
                취소
              </button>
            </CardContent>
          </Card>
        ) : (
          <Button
            variant="outline"
            className="w-full h-12 border-dashed bg-transparent"
            onClick={() => setShowInput(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            새 할 일 추가
          </Button>
        )}

        {/* Pending Todos */}
        {pendingTodos.length > 0 && (
          <div>
            <h2 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              <Circle className="w-4 h-4" />
              진행 중 ({pendingTodos.length})
            </h2>
            <div className="space-y-2">
              {pendingTodos.map((todo) => (
                <Card key={todo.id} className="bg-card border-border">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={todo.completed}
                        onCheckedChange={() => toggleTodo(todo.id)}
                        className="mt-0.5"
                      />
                      <div className="flex-1">
                        <p className="text-foreground">{todo.text}</p>
                      </div>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Completed Todos */}
        {completedTodos.length > 0 && (
          <div>
            <h2 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              완료됨 ({completedTodos.length})
            </h2>
            <div className="space-y-2">
              {completedTodos.map((todo) => (
                <Card key={todo.id} className="bg-card border-border opacity-60">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={todo.completed}
                        onCheckedChange={() => toggleTodo(todo.id)}
                        className="mt-0.5"
                      />
                      <div className="flex-1">
                        <p className={cn("text-foreground line-through")}>{todo.text}</p>
                      </div>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {todos.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium text-foreground mb-2">할 일이 없습니다</h3>
            <p className="text-sm text-muted-foreground">
              새 할 일을 추가하여 오늘의 목표를 설정하세요
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
