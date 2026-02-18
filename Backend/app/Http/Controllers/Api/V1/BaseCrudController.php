<?php

namespace App\Http\Controllers\Api\V1;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Traits\HandleFileUploads;

class BaseCrudController extends Controller
{
    protected $model;
    protected $resource;
    protected $requestClass;
    use HandleFileUploads;

    public function index()
    {
        $data = $this->model::paginate(10);
        return $this->resource::collection($data);
    }

    
 public function store(Request $request)
{
    $validated = app($this->requestClass)->validated();

    foreach ($request->allFiles() as $key => $file) {
        $folder = (new $this->model)->getTable();
        $validated[$key] = $this->uploadFile($file, $folder);
    }

    $item = $this->model::create($validated);
    return new $this->resource($item);
}

    public function show($id)
    {
        $item = $this->model::findOrFail($id);
        return new $this->resource($item);
    }

    public function update(Request $request, $id)
{
    $item = $this->model::findOrFail($id); 
    $validated = app($this->requestClass)->validated();

    if ($request->hasFile('image')) {
        if ($item->image) {
            \Storage::delete($item->image); 
        }

        $validated['image'] = $this->uploadFile($request->file('image'), 'testimonials');
    }

    $item->update($validated);

    return new $this->resource($item);
}

    public function destroy($id)
    {
        $this->model::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted successfully']);
    }
}