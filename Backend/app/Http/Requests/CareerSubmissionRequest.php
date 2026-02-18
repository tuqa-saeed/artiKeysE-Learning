<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CareerSubmissionRequest extends FormRequest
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
        $careerSubmissionId = $this->route('career_submission');

        return [
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:20',
            'experience_years' => 'required|integer|min:0',
            
            'job_id' => 'required|exists:jobs,id',
            'major_id' => 'required|exists:majors,id',

            'cv_file' => $careerSubmissionId
                ? 'nullable|file|mimes:pdf,doc,docx|max:2048'
                : 'required|file|mimes:pdf,doc,docx|max:2048',

            'status' => 'nullable|string|in:pending,approved,rejected',
        ];
    }
}