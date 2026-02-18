<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class customJobResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'is_active' => $this->is_active,
        ];
    }
}