<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TestimonialRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        $testimonialId = $this->route('testimonial');

        return [
            'name' => 'required|string|max:255',
            'subject' => 'nullable|string|max:255',
            'message' => 'required|string',
            'grade' => 'nullable|string|max:50',
            'term' => 'nullable|string|max:50',
            'image' => $testimonialId
                ? 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048'
                : 'required|image|mimes:jpg,jpeg,png,gif|max:2048',
        ];
    }
}