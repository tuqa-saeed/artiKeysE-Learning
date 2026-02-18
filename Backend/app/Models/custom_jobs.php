<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class custom_jobs extends Model
{
    protected $fillable = ['title', 'is_active'];

    public function submissions()
    {
        return $this->hasMany(CareerSubmission::class);
    }
}
