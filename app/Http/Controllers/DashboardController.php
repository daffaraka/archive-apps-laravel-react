<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Document;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index()
    {
        // 1. Total Naskah Keseluruhan
        $totalDocuments = Document::count();

        // 2. Naskah Bulan Ini
        $documentsThisMonth = Document::whereMonth('created_at', now()->month)
                                      ->whereYear('created_at', now()->year)
                                      ->count();

        // 3. Data untuk Donut Chart (Jumlah Naskah per Bidang)
        $chartData = Document::select('departments.name as name', DB::raw('count(documents.id) as value'))
            ->join('departments', 'documents.department_id', '=', 'departments.id')
            ->groupBy('departments.id', 'departments.name')
            ->get();

        return Inertia::render('Dashboard', [
            'metrics' => [
                'total_documents' => $totalDocuments,
                'documents_this_month' => $documentsThisMonth,
            ],
            'chartData' => $chartData
        ]);
    }
}
