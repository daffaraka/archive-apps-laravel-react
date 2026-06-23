<?php

namespace App\Http\Controllers;

use App\Models\Document;
use App\Models\Department;
use App\Models\DocumentType;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class DocumentController extends Controller
{
    public function index(Request $request)
    {
        $query = Document::with(['type', 'department', 'uploader']);

        if ($request->has('search')) {
            $query->where('title', 'like', '%' . $request->search . '%')
                  ->orWhere('document_number', 'like', '%' . $request->search . '%');
        }

        if ($request->has('type') && $request->type != '') {
            $query->where('document_type_id', $request->type);
        }

        $documents = $query->orderBy('created_at', 'desc')->paginate(10)->withQueryString();
        $types = DocumentType::all();
        $departments = Department::all();

        return Inertia::render('Documents/Index', [
            'documents' => $documents,
            'types' => $types,
            'departments' => $departments,
            'filters' => $request->only(['search', 'type']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Documents/Create', [
            'types' => DocumentType::all(),
            'departments' => Department::all(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'document_number' => 'required|unique:documents,document_number',
            'title' => 'required|string|max:255',
            'document_date' => 'required|date',
            'document_type_id' => 'required|exists:document_types,id',
            'department_id' => 'required|exists:departments,id',
            'file' => 'required|mimes:pdf|max:10240', // Max 10MB
        ], [
            'document_number.unique' => 'Nomor naskah ini sudah pernah digunakan.',
            'title.required' => 'Judul naskah wajib diisi.',
            'file.required' => 'File PDF naskah wajib diunggah.',
            'file.mimes' => 'File harus berformat PDF.',
            'file.max' => 'Ukuran file maksimal 10 MB.',
        ]);

        $path = $request->file('file')->store('documents', 'local');

        Document::create([
            'document_number' => $request->document_number,
            'title' => $request->title,
            'document_date' => $request->document_date,
            'document_type_id' => $request->document_type_id,
            'department_id' => $request->department_id,
            'file_path' => $path,
            'uploaded_by' => auth()->id(),
        ]);

        return redirect()->route('documents.index')->with('success', 'Naskah dinas berhasil diunggah dan disimpan.');
    }

    public function show(Document $document)
    {
        // Hanya user yang login yang bisa mengakses file ini via route
        if (!Storage::disk('local')->exists($document->file_path)) {
            abort(404, 'File tidak ditemukan.');
        }

        return response()->file(storage_path('app/private/' . $document->file_path)); // Default Laravel 11 local disk is now in app/private usually? Wait.
    }
}
