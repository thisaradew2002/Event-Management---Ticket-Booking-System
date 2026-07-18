<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\EventController;
use App\Http\Controllers\API\BookingController;
use App\Http\Controllers\API\AdminController; 
use App\Models\User; 
use App\Http\Controllers\API\ContactController;

// Contact Form Route


/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// 🔓 Public Routes (ලොග් වෙන්නෙ නැතුව ඕනම කෙනෙක්ට පේන ඒවා)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/events', [EventController::class, 'index']); // Browse Events (Landing Page එකට - Approved ඒවා විතරයි)
Route::get('/events/{id}', [EventController::class, 'show']); // View Event Details & Seats
Route::post('/contact', [ContactController::class, 'store']);


// 🔐 Protected Routes (Sign In වුණාට පස්සේ විතරක් වැඩ කරන ඒවා)
Route::middleware('auth:sanctum')->group(function () {
    
    // 🚪 Auth & User Profile
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // 🎯 FIXED: Organizer Dashboard එකට එද්දී එයාගේ සේරම (Pending/Approved/Rejected) ඉවෙන්ට්ස් ගන්න මේ රවුට් එක පාවිච්චි කරයි
    Route::get('/organizer/events', [EventController::class, 'index']); 

    // 🎟️ Customer Bookings
    Route::get('/my-bookings', [BookingController::class, 'myBookings']);
    Route::get('/booking/{id}', [BookingController::class, 'show']);
    Route::post('/bookings', [BookingController::class, 'store']); // Create a Booking

    // 🛠️ Organizer/Admin Ticket Verification
    Route::post('/bookings/verify', [BookingController::class, 'verifyTicket']);

    // 📅 Organizer (Event Creation & Management)
    Route::post('/events', [EventController::class, 'store']);
    Route::put('/events/{id}', [EventController::class, 'update']);
    Route::delete('/events/{id}', [EventController::class, 'destroy']);

    // 👑 Admin Only Routes
    // --- 📊 Reports & Stats ---
    Route::get('/admin/system-overview', [AdminController::class, 'getSystemReport']); 
    Route::post('/admin/reports/generate', [AdminController::class, 'generateDynamicReport']);
    Route::get('/admin/reports', [AdminController::class, 'getAllReports']); 

    // --- 📅 Event Approval System ---
    Route::get('/admin/events/pending', [AdminController::class, 'getPendingEvents']); 
    Route::get('/admin/events', [AdminController::class, 'getAllEventsForAdmin']); 
    Route::put('/admin/events/{id}/status', [AdminController::class, 'updateEventStatus']); 

    // --- 👥 User & Organizer Management ---
    Route::put('/users/{id}/toggle-status', [AdminController::class, 'toggleUserStatus']); 
    Route::get('/users', function (Request $request) {
        if ($request->has('role')) {
            return response()->json(User::where('role', $request->role)->get());
        }
        return response()->json(User::all());
    });

    // 📊 Admin/Organizer - Get All System Bookings
    Route::get('/bookings', [BookingController::class, 'index']);
});