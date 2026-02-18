<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
   protected $fillable = [
        'name', 
        'subject', 
        'message', 
        'grade', 
        'term', 
        'image'
    ];
}
