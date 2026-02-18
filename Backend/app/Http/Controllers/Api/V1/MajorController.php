<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\Major;
use App\Http\Resources\MajorResource;
use App\Http\Requests\MajorRequest;

class MajorController extends BaseCrudController
{
    public function __construct()
    {
        $this->model = Major::class;
        $this->resource = MajorResource::class;
        $this->requestClass = MajorRequest::class;
    }
}