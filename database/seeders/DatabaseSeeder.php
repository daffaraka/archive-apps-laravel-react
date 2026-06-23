<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Buat Roles (Spatie)
        $roleAdmin = \Spatie\Permission\Models\Role::create(['name' => 'admin']);
        $rolePimpinan = \Spatie\Permission\Models\Role::create(['name' => 'pimpinan']);
        $roleViewer = \Spatie\Permission\Models\Role::create(['name' => 'viewer']);

        // Buat Akun Admin
        $admin = User::create([
            'name' => 'Administrator',
            'email' => 'admin@arsip.jakarta.go.id',
            'password' => bcrypt('password123'),
        ]);
        $admin->assignRole($roleAdmin);

        // Buat Akun Pimpinan
        $pimpinan = User::create([
            'name' => 'Pimpinan Dinas',
            'email' => 'pimpinan@arsip.jakarta.go.id',
            'password' => bcrypt('password123'),
        ]);
        $pimpinan->assignRole($rolePimpinan);

        // Buat Akun Viewer (Perangkat Daerah)
        $viewer = User::create([
            'name' => 'Perangkat Daerah',
            'email' => 'viewer@arsip.jakarta.go.id',
            'password' => bcrypt('password123'),
        ]);
        $viewer->assignRole($roleViewer);

        // Buat Kategori Jenis Naskah
        $types = ['Produk Hukum', 'Telaahan Staf', 'Nota Dinas', 'Dokumentasi Kegiatan', 'Surat Disposisi'];
        foreach ($types as $type) {
            \App\Models\DocumentType::create(['name' => $type]);
        }

        // Buat Kategori Bidang (Sektor KPKP)
        $departments = ['Peternakan', 'Perikanan', 'Kelautan', 'Pangan', 'Pertanian'];
        foreach ($departments as $dept) {
            \App\Models\Department::create(['name' => $dept]);
        }
    }
}
