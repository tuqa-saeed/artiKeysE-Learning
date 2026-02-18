<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\Testimonial;
use App\Http\Resources\TestimonialResource;
use App\Http\Requests\TestimonialRequest;

class TestimonialController extends BaseCrudController
{
    public function __construct()
    {
        $this->model = Testimonial::class;
        $this->resource = TestimonialResource::class;
        $this->requestClass = TestimonialRequest::class;
    }
}