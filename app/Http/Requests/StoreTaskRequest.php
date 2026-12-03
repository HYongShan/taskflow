<?php

namespace App\Http\Requests;

use App\Models\Task;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreTaskRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title'       => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
            'status'      => ['nullable', Rule::in(Task::STATUSES)],
            'priority'    => ['nullable', Rule::in(Task::PRIORITIES)],
            'due_date'   => ['nullable', 'date'],
        ];
    }
}
