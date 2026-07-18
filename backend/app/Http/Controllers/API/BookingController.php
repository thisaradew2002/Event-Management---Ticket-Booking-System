<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Seat;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BookingController extends Controller
{
    /**
     * 🎟️ Admin Dashboard සහ Organizer Dashboard එකට
     * සියලුම බුකින් විස්තර relationships (Eager Loading) සමඟ ලබා දීම.
     */
    public function index(Request $request) {
        $user = $request->user();

        // 👑 ලොග් වෙලා ඉන්නේ Admin කෙනෙක් නම් මුළු සිස්ටම් එකේම බුකින්ස් දෙනවා
        if ($user->role === 'Admin') {
            $bookings = Booking::with(['event', 'seat', 'user'])->get();
            return response()->json($bookings, 200);
        }

        // 🧑‍💼 ලොග් වෙලා ඉන්නේ Organizer කෙනෙක් නම් එයාගේ ඉවෙන්ට්ස් වල බුකින්ස් විතරක් දෙනවා
        if ($user->role === 'Organizer') {
            $bookings = Booking::with(['event', 'seat', 'user'])
                ->whereHas('event', function($query) use ($user) {
                    $query->where('organizer_id', $user->id);
                })
                ->get();
            return response()->json($bookings, 200);
        }

        // 👤 සාමාන්‍ය Customer කෙනෙක් නම් තමන් කරපු බුකින්ස් විතරයි පේන්නේ
        $bookings = Booking::with(['event', 'seat', 'user'])
            ->where('user_id', $user->id)
            ->get();
            
        return response()->json($bookings, 200);
    }

    /**
     * 🛒 Book a Seat (ටිකට් එකක් බුක් කිරීමේ මෙතඩ් එක)
     */
    public function store(Request $request) {
        $request->validate([
            'event_id' => 'required|exists:events,id',
            'seat_id' => 'required|exists:seats,id',
        ]);

        // Database Lock (Seat Conflict Detection - එකම වෙලාවේ දෙන්නෙක් එකම සීට් එක බුක් කරන එක නවත්වයි)
        $seat = Seat::where('id', $request->seat_id)
                    ->where('event_id', $request->event_id)
                    ->lockForUpdate() 
                    ->first();

        if(!$seat || $seat->is_booked == 1) {
            return response()->json(['message' => 'Sorry, this seat is already booked!'], 400);
        }

        // Seat එක බුක් කරපු බව සලකුණු කිරීම
        $seat->update(['is_booked' => 1]);

        // සුවිශේෂී Confirmation Code එකක් සෑදීම
        $confirmationCode = 'TIC-' . strtoupper(Str::random(8));

        // 3. Booking රෙකෝඩ් එක ඩේටාබේස් එකේ සෑදීම
        $booking = Booking::create([
            'user_id' => $request->user()->id,
            'event_id' => $request->event_id,
            'seat_id' => $request->seat_id,
            'status' => 'Paid',
            'confirmation_code' => $confirmationCode,
            'booked_at' => now()
        ]);

        return response()->json([
            'message' => 'Ticket Booked Successfully!',
            'booking_details' => $booking
        ], 201);
    }

    /**
     * 🟢 අඩුවෙලා තිබ්බ මෙතඩ් එක එකතු කරා: 
     * React එකෙන් එන /my-bookings එකට උත්තර දෙන්නේ මෙන්න මෙයා.
     */
    public function myBookings(Request $request) {
        $user = $request->user();

        $bookings = Booking::with(['event', 'seat', 'user'])
            ->where('user_id', $user->id)
            ->orderBy('id', 'desc')
            ->get();
            
        return response()->json($bookings, 200);
    }
    /**
     * 🎟️ තනි ටිකට් එකක සම්පූර්ණ විස්තර ලබා ගැනීම (View Ticket)
     */
    public function show(Request $request, $id) {
        // අදාළ ID එකට තියෙන බුකින් එක, ඉවෙන්ට් සහ සීට් විස්තර එක්කම ගන්නවා
        $booking = Booking::with(['event', 'seat'])
            ->where('id', $id)
            ->where('user_id', $request->user()->id) // වෙන අයගේ ටිකට් බලන්න බැරි වෙන්න සෙකියුරිටි එකට
            ->first();

        if (!$booking) {
            return response()->json(['message' => 'Ticket not found!'], 404);
        }

        return response()->json($booking, 200);
    }
    /**
     * 🔍 Gate Verification: Confirmation Code එකෙන් ටිකට් එක චෙක් කරලා ඇතුළට ගැනීම.
     */
    public function verifyTicket(Request $request) {
        $request->validate([
            'confirmation_code' => 'required|string',
        ]);

        $user = $request->user();

        // 1. කෝඩ් එකට අදාළ බුකින් රෙකෝඩ් එක ඉවෙන්ට්, සීට් සහ යූසර් විස්තර එක්කම ඩේටාබේස් එකෙන් හොයනවා.
        $booking = Booking::with(['event', 'seat', 'user'])
            ->where('confirmation_code', $request->confirmation_code)
            ->first();

        // ❌ ටිකට් එකක් හොයාගන්න නැත්නම් (වැරදි කෝඩ් එකක් නම්)
        if (!$booking) {
            return response()->json(['message' => 'Invalid Ticket! Code not found.'], 404);
        }

        // 🛡️ Security Check: ලොග් වෙලා ඉන්න Organizer ට අයිති ඉවෙන්ට් එකක ටිකට් එකක්ද කියලා බලනවා (Admin ට ඕනෑම එකක් පුළුවන්)
        if ($user->role !== 'Admin' && $booking->event->organizer_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized! This event does not belong to you.'], 403);
        }

        // ❌ Double-Entry Detection: ටිකට් එක දැනටමත් පාවිච්චි කරලා නම් (කලින් ඇතුළට ගිහින් නම්)
        if ($booking->status === 'Checked-In') {
            return response()->json([
                'message' => 'Warning! This ticket has already been used.',
                'booking_details' => $booking
            ], 400); // 400 Bad Request
        }

        // ✅ ටිකට් එක සාර්ථක නම්, Status එක 'Checked-In' කරනවා
        $booking->update([
            'status' => 'Checked-In'
        ]);

        return response()->json([
            'message' => 'Access Granted! Ticket Verified Successfully. ✅',
            'booking_details' => $booking
        ], 200);
    }
}