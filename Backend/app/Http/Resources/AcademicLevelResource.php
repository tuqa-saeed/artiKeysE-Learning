<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class AcademicLevelResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'description' => $this->description,
            'students_count' => $this->students()->count(),
            'image_url' => $this->image ? asset('storage/' . $this->image) : null,
        ];
    }
}