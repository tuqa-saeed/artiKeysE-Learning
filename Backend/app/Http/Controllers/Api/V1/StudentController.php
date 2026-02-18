<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\Student;
use App\Http\Resources\StudentResource;
use App\Http\Requests\StudentRequest;

class StudentController extends BaseCrudController
{
    public function __construct()
    {
        $this->model = Student::class;
        $this->resource = StudentResource::class;
        $this->requestClass = StudentRequest::class;
    }
}