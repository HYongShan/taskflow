<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

// API 占位（Day 4 写真正的控制器）
Route::get('/api/tasks', function () {
    return response()->json([
        ['id' => 1, 'title' => '示例任务：搭前端架子', 'status' => 'done'],
        ['id' => 2, 'title' => '示例任务：写后端 CRUD', 'status' => 'pending'],
    ]);
});
