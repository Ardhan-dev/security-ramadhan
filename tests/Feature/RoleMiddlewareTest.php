<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RoleMiddlewareTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_gets_redirected_to_login(): void
    {
        $this->get(route('dashboard'))->assertRedirect(route('login'));
        $this->get(route('admin.users.index'))->assertRedirect(route('login'));
    }

    public function test_warga_cannot_access_admin_routes(): void
    {
        $warga = User::factory()->role('warga')->create();
        $this->actingAs($warga)->get(route('admin.users.index'))->assertForbidden();
    }

    public function test_admin_keuangan_cannot_access_admin_utama_only_routes(): void
    {
        $keuangan = User::factory()->role('admin_keuangan')->create();
        $this->actingAs($keuangan)->get(route('admin.users.index'))->assertForbidden();
    }

    public function test_admin_utama_can_access_admin_routes(): void
    {
        $admin = User::factory()->role('admin_utama')->create();
        $this->actingAs($admin)->get(route('admin.users.index'))->assertOk();
    }

    public function test_warga_cannot_access_security_routes(): void
    {
        $warga = User::factory()->role('warga')->create();
        $this->actingAs($warga)->get(route('security.jadwal'))->assertForbidden();
    }

    public function test_security_can_access_security_routes(): void
    {
        $security = User::factory()->role('security')->create();
        $this->actingAs($security)->get(route('security.jadwal'))->assertOk();
    }

    public function test_warga_cannot_access_cook_routes(): void
    {
        $warga = User::factory()->role('warga')->create();
        $this->actingAs($warga)->get(route('cook.produksi'))->assertForbidden();
    }

    public function test_cook_can_access_cook_routes(): void
    {
        $cook = User::factory()->role('cook')->create();
        $this->actingAs($cook)->get(route('cook.produksi'))->assertOk();
    }

    public function test_warga_can_access_keuangan_routes(): void
    {
        $warga = User::factory()->role('warga')->create();
        $this->actingAs($warga)->get(route('keuangan.transaksi.index'))->assertForbidden();
    }

    public function test_admin_keuangan_can_access_keuangan_routes(): void
    {
        $keuangan = User::factory()->role('admin_keuangan')->create();
        $this->actingAs($keuangan)->get(route('keuangan.transaksi.index'))->assertOk();
    }
}
