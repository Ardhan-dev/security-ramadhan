<?php

namespace Tests\Feature;

use App\Models\Pengumuman;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PengumumanTest extends TestCase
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
        $this->actingAs($this->admin)->get(route('admin.pengumuman.index'))->assertOk();
    }

    public function test_warga_cannot_access(): void
    {
        $this->actingAs($this->warga)->get(route('admin.pengumuman.index'))->assertForbidden();
    }

    public function test_admin_can_store(): void
    {
        $data = ['judul' => 'Test Pengumuman', 'isi_pengumuman' => 'Isi test.', 'is_active' => true];

        $this->actingAs($this->admin)->post(route('admin.pengumuman.store'), $data)
            ->assertRedirect(route('admin.pengumuman.index'));

        $this->assertDatabaseHas('pengumuman', ['judul' => 'Test Pengumuman']);
    }

    public function test_store_validates_required_fields(): void
    {
        $this->actingAs($this->admin)->post(route('admin.pengumuman.store'), [])
            ->assertSessionHasErrors(['judul', 'isi_pengumuman']);
    }

    public function test_admin_can_update(): void
    {
        $pengumuman = Pengumuman::factory()->create(['user_id' => $this->admin->id]);
        $this->actingAs($this->admin)->put(route('admin.pengumuman.update', $pengumuman), [
            'judul' => 'Updated Judul',
            'isi_pengumuman' => 'Updated isi.',
            'is_active' => false,
        ])->assertRedirect(route('admin.pengumuman.index'));

        $this->assertDatabaseHas('pengumuman', ['judul' => 'Updated Judul', 'is_active' => false]);
    }

    public function test_admin_can_toggle(): void
    {
        $pengumuman = Pengumuman::factory()->create(['user_id' => $this->admin->id, 'is_active' => true]);
        $this->actingAs($this->admin)->patch(route('admin.pengumuman.toggle', $pengumuman))
            ->assertRedirect();

        $this->assertDatabaseHas('pengumuman', ['id' => $pengumuman->id, 'is_active' => false]);
    }

    public function test_admin_can_delete(): void
    {
        $pengumuman = Pengumuman::factory()->create(['user_id' => $this->admin->id]);
        $this->actingAs($this->admin)->delete(route('admin.pengumuman.destroy', $pengumuman))
            ->assertRedirect();

        $this->assertDatabaseMissing('pengumuman', ['id' => $pengumuman->id]);
    }
}
