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

        // Seeding Documents (50 data dummy)
        $typeIds = \App\Models\DocumentType::pluck('id')->toArray();
        $deptIds = \App\Models\Department::pluck('id')->toArray();

        for ($i = 1; $i <= 50; $i++) {
            \App\Models\Document::create([
                'document_number' => 'ND-' . date('Y') . '-' . str_pad($i, 4, '0', STR_PAD_LEFT),
                'title' => 'Naskah Dinas Contoh ' . $i . ' Terkait Pengawasan Sektor',
                'document_date' => now()->subDays(rand(1, 60))->format('Y-m-d'),
                'document_type_id' => $typeIds[array_rand($typeIds)],
                'department_id' => $deptIds[array_rand($deptIds)],
                'file_path' => 'documents/dummy.pdf',
                'uploaded_by' => $admin->id,
            ]);
        }
    }
}
