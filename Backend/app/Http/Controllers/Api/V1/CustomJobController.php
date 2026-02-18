<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\custom_jobs;
use App\Http\Resources\customJobResource;
use App\Http\Requests\CustomJobRequest;
class CustomJobController extends BaseCrudController
{
    public function __construct()
    {
        $this->model = custom_jobs::class;
        $this->resource = customJobResource::class;
        $this->requestClass = CustomJobRequest::class;

    }

    public function index()
    {
        $jobs = $this->model::where('is_active', true)->get();
        return customJobResource::collection($jobs);
    }
}