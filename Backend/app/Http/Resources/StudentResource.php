<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class StudentResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone,
            'academic_level' => [
                'id' => $this->academicLevel->id,
                'name' => $this->academicLevel->name,
            ],
            'created_at' => $this->created_at->format('Y-m-d'),
        ];
    }
}