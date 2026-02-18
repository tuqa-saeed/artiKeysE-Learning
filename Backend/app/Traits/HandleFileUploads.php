<?php

namespace App\Traits;

trait HandleFileUploads
{
    public function uploadFile($file, $path)
    {
        return $file->store($path, 'public');
    }
}