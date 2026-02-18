<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Major extends Model
{
    protected $fillable = ['name'];
    protected $casts = [
        'is_active' => 'boolean',
    ];
    public function submissions()
    {
        return $this->hasMany(CareerSubmission::class);
    }
}
