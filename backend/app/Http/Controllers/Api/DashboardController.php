<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $projectsCount = $user->projects()->count();
        $tasksCount = $user->tasks()->count();

        $tasksByStatus = $user->tasks()
            ->select('status', DB::raw('count(*) as total'))
            ->groupBy('status')
            ->get()
            ->pluck('total', 'status');

        return response()->json([
            'projects_count' => $projectsCount,
            'tasks_count' => $tasksCount,
            'tasks_by_status' => [
                'todo' => $tasksByStatus->get('todo', 0),
                'in-progress' => $tasksByStatus->get('in-progress', 0),
                'done' => $tasksByStatus->get('done', 0),
            ],
        ]);
    }
}
