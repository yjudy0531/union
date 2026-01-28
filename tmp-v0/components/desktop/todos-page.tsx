"use client"

import React from "react"

import { useState } from "react"
import { useAppStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { CheckSquare, Plus, Trash2, Calendar, Target } from "lucide-react"

export function TodosPage() {
  const { todos, addTodo, deleteTodo, toggleTodo } = useAppStore()
  const [newTodo, setNewTodo] = useState("")

  const completedCount = todos.filter((t) => t.completed).length
  const progress = todos.length > 0 ? (completedCount / todos.length) * 100 : 0

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault()
    if (newTodo.trim()) {
      addTodo(newTodo.trim())
      setNewTodo("")
    }
  }

  const today = new Date().toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  })

  const incompleteTodos = todos.filter((t) => !t.completed)
  const completedTodos = todos.filter((t) => t.completed)

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">오늘의 할 일</h1>
        <p className="text-muted-foreground mt-1 flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          {today}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Todo List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Add Todo Form */}
          <Card>
            <CardContent className="pt-6">
              <form onSubmit={handleAddTodo} className="flex gap-3">
                <Input
                  placeholder="새로운 할 일을 입력하세요..."
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit">
                  <Plus className="h-4 w-4 mr-2" />
                  추가
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Incomplete Todos */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                진행 중
                <span className="text-sm font-normal text-muted-foreground ml-2">
                  {incompleteTodos.length}개
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {incompleteTodos.length === 0 ? (
                <div className="text-center py-8">
                  <CheckSquare className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                  <p className="text-muted-foreground">모든 할 일을 완료했습니다!</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {incompleteTodos.map((todo) => (
                    <div
                      key={todo.id}
                      className="group flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 transition-all"
                    >
                      <Checkbox
                        checked={todo.completed}
                        onCheckedChange={() => toggleTodo(todo.id)}
                        className="h-5 w-5"
                      />
                      <span className="flex-1 text-foreground">{todo.text}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteTodo(todo.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Completed Todos */}
          {completedTodos.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckSquare className="h-5 w-5 text-accent" />
                  완료됨
                  <span className="text-sm font-normal text-muted-foreground ml-2">
                    {completedTodos.length}개
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {completedTodos.map((todo) => (
                    <div
                      key={todo.id}
                      className="group flex items-center gap-4 p-4 rounded-lg bg-muted/50 transition-all"
                    >
                      <Checkbox
                        checked={todo.completed}
                        onCheckedChange={() => toggleTodo(todo.id)}
                        className="h-5 w-5"
                      />
                      <span className="flex-1 text-muted-foreground line-through">
                        {todo.text}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteTodo(todo.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Progress Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">오늘의 진행률</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">
                  {Math.round(progress)}%
                </div>
                <p className="text-muted-foreground">
                  {completedCount} / {todos.length} 완료
                </p>
              </div>
              <Progress value={progress} className="h-3" />
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <div className="text-2xl font-bold text-foreground">
                    {incompleteTodos.length}
                  </div>
                  <p className="text-sm text-muted-foreground">남은 할 일</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-accent/10">
                  <div className="text-2xl font-bold text-accent">
                    {completedCount}
                  </div>
                  <p className="text-sm text-muted-foreground">완료한 할 일</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tips Card */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-6">
              <h3 className="font-semibold text-foreground mb-2">학습 팁</h3>
              <p className="text-sm text-muted-foreground">
                큰 과제는 작은 단위로 나누어 관리하면 더 효율적으로 완료할 수 있습니다.
                목표를 명확하게 설정하세요!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
