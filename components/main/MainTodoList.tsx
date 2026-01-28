"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckSquare, Plus } from "lucide-react"
import { cn } from "@/lib/utils/cn"

interface Todo {
  id: string
  text: string
  completed: boolean
}

interface MainTodoListProps {
  todos: Todo[]
}

export function MainTodoList({ todos }: MainTodoListProps) {
  const completedCount = todos.filter((t) => t.completed).length
  const incompleteTodos = todos.filter((t) => !t.completed)
  const completedTodos = todos.filter((t) => t.completed)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-semibold">오늘의 To-Do</CardTitle>
        <Button variant="outline" size="sm" asChild>
          <Link href="/todos">
            <Plus className="h-4 w-4 mr-2" />
            추가하기
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {todos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8">
            <CheckSquare className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground mb-4">오늘의 할 일이 없습니다</p>
            <Button variant="outline" asChild>
              <Link href="/todos">
                <Plus className="h-4 w-4 mr-2" />
                첫 번째 할 일 추가하기
              </Link>
            </Button>
          </div>
        ) : (
          <>
            {incompleteTodos.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  진행 중 ({incompleteTodos.length}개)
                </p>
                {incompleteTodos.map((todo) => (
                  <div
                    key={todo.id}
                    className="flex items-center gap-3 rounded-lg border p-3 hover:bg-accent/50 transition-colors"
                  >
                    <Checkbox checked={todo.completed} />
                    <span className="flex-1 text-foreground">{todo.text}</span>
                  </div>
                ))}
              </div>
            )}

            {completedTodos.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  완료됨 ({completedCount}개)
                </p>
                {completedTodos.map((todo) => (
                  <div
                    key={todo.id}
                    className={cn(
                      "flex items-center gap-3 rounded-lg border p-3 bg-muted/50",
                      "opacity-60"
                    )}
                  >
                    <Checkbox checked={todo.completed} />
                    <span className="flex-1 text-muted-foreground line-through">
                      {todo.text}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {todos.length > 5 && (
              <div className="pt-2 border-t">
                <Button variant="ghost" className="w-full" asChild>
                  <Link href="/todos">전체 To-Do 보기</Link>
                </Button>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}
