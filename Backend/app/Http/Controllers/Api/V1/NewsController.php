<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\News;
use App\Http\Resources\NewsResource;
use App\Http\Requests\NewsRequest;

class NewsController extends BaseCrudController
{

    public function __construct()
    {
        $this->model = News::class;
        $this->resource = NewsResource::class;
        $this->requestClass = NewsRequest::class;
    }

    
}