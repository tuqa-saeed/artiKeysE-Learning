<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CareerSubmission extends Model
{
    protected $fillable = [
        'full_name', 'email', 'phone', 'experience_years', 
        'job_id', 'major_id', 'cv_file', 'status'
    ];

    public function job()
    {
        return $this->belongsTo(custom_jobs::class);
    }

    public function major()
    {
        return $this->belongsTo(Major::class);
    }
}
