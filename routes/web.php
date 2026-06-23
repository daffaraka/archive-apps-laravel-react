<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DocumentController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect()->route('login');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [\App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');

    // Route untuk dokumen (Hanya pengguna login)
    Route::resource('documents', DocumentController::class)->only(['index', 'show']);

    // Route khusus Admin untuk tambah dokumen dan manajemen pengguna
    Route::middleware(['role:admin'])->group(function () {
        Route::resource('documents', DocumentController::class)->only(['create', 'store']);
        Route::resource('users', \App\Http\Controllers\UserController::class)->except(['show']);
    });
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
