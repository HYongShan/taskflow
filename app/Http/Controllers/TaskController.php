<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use Illuminate\Http\JsonResponse;

class TaskController extends Controller
{
    // GET /api/tasks
    public function index(): JsonResponse
    {
        $tasks = Task::query()
            ->orderBy('position')
            ->orderByDesc('id')
            ->get();

        return response()->json($tasks);
    }

    // POST /api/tasks
    public function store(StoreTaskRequest $request): JsonResponse
    {
        $task = Task::create($request->validated());

        return response()->json($task, 201);
    }

    // GET /api/tasks/{id}
    public function show(Task $task): JsonResponse
    {
        return response()->json($task);
    }

    // PATCH /api/tasks/{id}
    public function update(UpdateTaskRequest $request, Task $task): JsonResponse
    {
        $task->update($request->validated());

        return response()->json($task);
    }

    // DELETE /api/tasks/{id}
    public function destroy(Task $task): JsonResponse
    {
        $task->delete();

        return response()->json(null, 204);
    }
}
