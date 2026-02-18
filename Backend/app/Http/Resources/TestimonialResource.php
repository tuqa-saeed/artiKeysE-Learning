<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class TestimonialResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'subject' => $this->subject,
            'message' => $this->message,
            'grade' => $this->grade,
            'term' => $this->term,
            'image_url' => $this->image ? asset('storage/' . $this->image) : null,
        ];
    }
}