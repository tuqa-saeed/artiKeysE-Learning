<?php

use Illuminate\Support\Facades\Route;
use App\Models\Student;
use App\Models\Major;
use App\Models\News;
use App\Models\CareerSubmission;
// Controllers
use App\Http\Controllers\Api\V1\StudentController;
use App\Http\Controllers\Api\V1\MajorController;
use App\Http\Controllers\Api\V1\NewsController;
use App\Http\Controllers\Api\V1\TestimonialController;
use App\Http\Controllers\Api\V1\AcademicLevelController;
use App\Http\Controllers\Api\V1\CareerSubmissionController;
use App\Http\Controllers\Api\V1\CustomJobController;
use App\Http\Controllers\Api\V1\AuthController;

Route::prefix('v1')->group(function () {

    //  Public Routes
    Route::post('login', [AuthController::class, 'login']);
    Route::get('custom-jobs', action: [CustomJobController::class, 'index']);

    //  Protected Routes
    Route::middleware('auth:sanctum')->group(function () {
        Route::apiResource('custom-jobs', CustomJobController::class)->except(['index']);
        Route::apiResource('students', StudentController::class);
        Route::apiResource('majors', MajorController::class);
        Route::apiResource('news', NewsController::class);
        Route::apiResource('testimonials', TestimonialController::class);
        Route::apiResource('academic-levels', AcademicLevelController::class);
        Route::apiResource('career-submissions', CareerSubmissionController::class);
        Route::post('logout', [AuthController::class, 'logout']);

    });


Route::get('/statistics', function() {
    return response()->json([
        'students_count'    => Student::count(),
        'majors_count'      => Major::count(),
        'news_count'        => News::count(),
        'submissions_count' => CareerSubmission::count(),
    ]);
})->middleware('auth:sanctum'); 
});