<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\AcademicLevel;
use App\Http\Resources\AcademicLevelResource;
use App\Http\Requests\AcademicLevelRequest;

class AcademicLevelController extends BaseCrudController
{
    public function __construct()
    {
        $this->model = AcademicLevel::class;
        $this->resource = AcademicLevelResource::class;
        $this->requestClass = AcademicLevelRequest::class;
    }
}