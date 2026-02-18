<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\CareerSubmission;
use App\Http\Resources\CareerSubmissionResource;
use App\Http\Requests\CareerSubmissionRequest;

class CareerSubmissionController extends BaseCrudController
{
    public function __construct()
    {
        $this->model = CareerSubmission::class;
        $this->resource = CareerSubmissionResource::class;
        $this->requestClass = CareerSubmissionRequest::class;
    }

    public function index()
    {
        $data = $this->model::with(['job', 'major'])->latest()->paginate(10);
        return $this->resource::collection($data);
    }
}