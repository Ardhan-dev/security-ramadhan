<?php

namespace Tests\Feature;

use App\Models\DataSecurity;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DataSecurityTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;
    private User $warga;

    protected function setUp(): void
    {
        parent::setUp();
        $this->admin = User::factory()->role('admin_utama')->create();
        $this->warga = User::factory()->role('warga')->create();
    }

    public function test_admin_can_view_index(): void
    {
        $this->actingAs($this->admin)->get(route('admin.data-security.index'))->assertOk();
    }

    public function test_warga_cannot_access_index(): void
    {
        $this->actingAs($this->warga)->get(route('admin.data-security.index'))->assertForbidden();
    }

    public function test_guest_cannot_access_index(): void
    {
        $this->get(route('admin.data-security.index'))->assertRedirect(route('login'));
    }

    public function test_admin_can_create(): void
    {
        $this->actingAs($this->admin)->get(route('admin.data-security.create'))->assertOk();
    }

    public function test_admin_can_store(): void
    {
        $data = ['nama_security' => 'Test Security', 'no_hp' => '08123456789', 'is_active' => true];

        $this->actingAs($this->admin)->post(route('admin.data-security.store'), $data)
            ->assertRedirect(route('admin.data-security.index'));

        $this->assertDatabaseHas('data_security', ['nama_security' => 'Test Security']);
    }

    public function test_store_validates_required_fields(): void
    {
        $this->actingAs($this->admin)->post(route('admin.data-security.store'), [])
            ->assertSessionHasErrors(['nama_security']);
    }

    public function test_admin_can_edit(): void
    {
        $security = DataSecurity::factory()->create();
        $this->actingAs($this->admin)->get(route('admin.data-security.edit', $security))->assertOk();
    }

    public function test_admin_can_update(): void
    {
        $security = DataSecurity::factory()->create();
        $this->actingAs($this->admin)->put(route('admin.data-security.update', $security), [
            'nama_security' => 'Updated Name',
            'no_hp' => '08123456789',
            'is_active' => false,
        ])->assertRedirect(route('admin.data-security.index'));

        $this->assertDatabaseHas('data_security', ['nama_security' => 'Updated Name', 'is_active' => false]);
    }

    public function test_admin_can_delete(): void
    {
        $security = DataSecurity::factory()->create();
        $this->actingAs($this->admin)->delete(route('admin.data-security.destroy', $security))
            ->assertRedirect();

        $this->assertDatabaseMissing('data_security', ['id' => $security->id]);
    }
}
