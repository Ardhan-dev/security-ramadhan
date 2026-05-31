<?php

namespace Tests\Feature;

use App\Models\MasterPosSecurity;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MasterPosSecurityTest extends TestCase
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
        $this->actingAs($this->admin)->get(route('admin.master-pos.index'))->assertOk();
    }

    public function test_warga_cannot_access(): void
    {
        $this->actingAs($this->warga)->get(route('admin.master-pos.index'))->assertForbidden();
    }

    public function test_guest_cannot_access(): void
    {
        $this->get(route('admin.master-pos.index'))->assertRedirect(route('login'));
    }

    public function test_admin_can_create(): void
    {
        $this->actingAs($this->admin)->get(route('admin.master-pos.create'))->assertOk();
    }

    public function test_admin_can_store(): void
    {
        $data = ['nama_pos' => 'Pos Test', 'latitude' => '-6.8436', 'longitude' => '107.4972'];

        $this->actingAs($this->admin)->post(route('admin.master-pos.store'), $data)
            ->assertRedirect(route('admin.master-pos.index'));

        $this->assertDatabaseHas('master_pos_security', ['nama_pos' => 'Pos Test']);
    }

    public function test_store_validates_required_fields(): void
    {
        $this->actingAs($this->admin)->post(route('admin.master-pos.store'), [])
            ->assertSessionHasErrors(['nama_pos']);
    }

    public function test_model_create_and_update(): void
    {
        $pos = MasterPosSecurity::create([
            'nama_pos' => 'Test Awal',
            'latitude' => '-6.8000',
            'longitude' => '107.5000',
        ]);
        $this->assertDatabaseHas('master_pos_security', ['nama_pos' => 'Test Awal']);

        $pos->update(['nama_pos' => 'Test Update']);
        $this->assertDatabaseHas('master_pos_security', ['id' => $pos->id, 'nama_pos' => 'Test Update']);
    }

    public function test_model_delete(): void
    {
        $pos = MasterPosSecurity::create(['nama_pos' => 'Test Hapus']);
        $id = $pos->id;
        $pos->delete();
        $this->assertDatabaseMissing('master_pos_security', ['id' => $id]);
    }

    public function test_admin_can_edit(): void
    {
        $pos = MasterPosSecurity::factory()->create();
        $this->actingAs($this->admin)->get(route('admin.master-pos.edit', $pos))->assertOk();
    }

    public function test_admin_can_delete(): void
    {
        $pos = MasterPosSecurity::factory()->create();
        $this->actingAs($this->admin)->delete(route('admin.master-pos.destroy', $pos))
            ->assertRedirect();
    }
}
