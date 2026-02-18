<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class CareerSubmissionResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'full_name' => $this->full_name,
            'email' => $this->email,
            'phone' => $this->phone,
            'experience_years' => $this->experience_years,
            

            
            'job' => $this->job ? [
                'id' => $this->job->id,
                'title' => $this->job->title,
            ] : null,

            
            'major' => $this->major ? [
                'id' => $this->major->id,
                'name' => $this->major->name,
            ] : null,
            'cv_url' => $this->cv_file ? asset('storage/' . $this->cv_file) : null,
            'status' => $this->status,
            'created_at' => $this->created_at->format('Y-m-d'),
        ];
    }
}