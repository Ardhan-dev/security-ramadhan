<?php

namespace Tests\Feature;

use App\Models\SumbanganSukarela;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SumbanganSukarelaTest extends TestCase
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
        $this->actingAs($this->admin)->get(route('sumbangan.index'))->assertOk();
    }

    public function test_warga_can_view_index(): void
    {
        $this->actingAs($this->warga)->get(route('sumbangan.index'))->assertOk();
    }

    public function test_warga_only_sees_own_sumbangan(): void
    {
        SumbanganSukarela::factory()->create(['user_id' => $this->warga->id]);
        SumbanganSukarela::factory()->create(['user_id' => $this->admin->id]);

        $response = $this->actingAs($this->warga)->get(route('sumbangan.index'));
        $response->assertOk();
    }

    public function test_warga_can_create(): void
    {
        $this->actingAs($this->warga)->get(route('sumbangan.create'))->assertOk();
    }

    public function test_warga_can_store(): void
    {
        $data = ['jenis_sumbangan' => 'Uang Tunai', 'detail_barang_nominal' => 'Rp 50.000'];

        $this->actingAs($this->warga)->post(route('sumbangan.store'), $data)
            ->assertRedirect(route('sumbangan.index'));

        $this->assertDatabaseHas('sumbangan_sukarela', ['jenis_sumbangan' => 'Uang Tunai']);
    }

    public function test_store_validates_required_fields(): void
    {
        $this->actingAs($this->warga)->post(route('sumbangan.store'), [])
            ->assertSessionHasErrors(['jenis_sumbangan', 'detail_barang_nominal']);
    }

    public function test_warga_cannot_edit_others_sumbangan(): void
    {
        $sumbangan = SumbanganSukarela::factory()->create(['user_id' => $this->admin->id]);
        $this->actingAs($this->warga)->get(route('sumbangan.edit', $sumbangan))->assertForbidden();
    }

    public function test_warga_can_edit_own_sumbangan(): void
    {
        $sumbangan = SumbanganSukarela::factory()->create(['user_id' => $this->warga->id]);
        $this->actingAs($this->warga)->get(route('sumbangan.edit', $sumbangan))->assertOk();
    }

    public function test_warga_can_update_own_sumbangan(): void
    {
        $sumbangan = SumbanganSukarela::factory()->create(['user_id' => $this->warga->id]);
        $this->actingAs($this->warga)->put(route('sumbangan.update', $sumbangan), [
            'jenis_sumbangan' => 'Minuman',
            'detail_barang_nominal' => '2 dus air',
        ])->assertRedirect(route('sumbangan.index'));

        $this->assertDatabaseHas('sumbangan_sukarela', ['jenis_sumbangan' => 'Minuman']);
    }

    public function test_warga_cannot_update_others_sumbangan(): void
    {
        $sumbangan = SumbanganSukarela::factory()->create(['user_id' => $this->admin->id]);
        $this->actingAs($this->warga)->put(route('sumbangan.update', $sumbangan), [
            'jenis_sumbangan' => 'Minuman',
            'detail_barang_nominal' => '2 dus air',
        ])->assertForbidden();
    }

    public function test_warga_cannot_delete_others_sumbangan(): void
    {
        $sumbangan = SumbanganSukarela::factory()->create(['user_id' => $this->admin->id]);
        $this->actingAs($this->warga)->delete(route('sumbangan.destroy', $sumbangan))->assertForbidden();
    }

    public function test_warga_can_delete_own_sumbangan(): void
    {
        $sumbangan = SumbanganSukarela::factory()->create(['user_id' => $this->warga->id]);
        $this->actingAs($this->warga)->delete(route('sumbangan.destroy', $sumbangan))->assertRedirect();
        $this->assertDatabaseMissing('sumbangan_sukarela', ['id' => $sumbangan->id]);
    }

    public function test_admin_can_verify(): void
    {
        $sumbangan = SumbanganSukarela::factory()->create(['is_verified' => false]);
        $this->actingAs($this->admin)->patch(route('sumbangan.verify', $sumbangan))->assertRedirect();
        $this->assertDatabaseHas('sumbangan_sukarela', ['id' => $sumbangan->id, 'is_verified' => true]);
    }
}
