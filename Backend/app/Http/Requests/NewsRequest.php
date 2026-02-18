<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class NewsRequest extends FormRequest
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
         $newsId = $this->route('news'); 
        if (is_object($newsId)) {
        $newsId = $newsId->id;
    }

   
        return [
            'title' => 'required|string|max:255',
            #'slug' => 'required|string|max:255|unique:news,slug,' . $newsId,
            'slug' => 'required|unique:news,slug,' . $newsId,
            'description' => 'required|string',
            'image' => $newsId
                ? 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048'
                : 'required|image|mimes:jpg,jpeg,png,gif|max:2048',
            'publish_date' => 'required|date',
            'is_active' => 'nullable|boolean',
        ];
    }
}