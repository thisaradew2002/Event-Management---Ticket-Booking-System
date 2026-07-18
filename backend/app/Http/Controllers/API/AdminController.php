<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Event;
use App\Models\User;
use Illuminate\Http\Request;
use App\Models\Report; 
use Carbon\Carbon;

class AdminController extends Controller
{
    /**
     * 📊 Admin Report & System Overview Stats
     */
    public function getSystemReport(Request $request) {
        // ලොග් වී සිටින්නේ Admin ද කියා පරික්ෂා කිරීම
        if ($request->user()->role !== 'Admin') {
            return response()->json(['message' => 'Unauthorized! Only Admins can view reports.'], 403);
        }

        $totalUsers = User::where('role', 'Organizer')->count(); // Dashboard එකේ පෙන්වන්න Organizers ලා විතරක් ගනිමු
        $totalEvents = Event::count();
        $totalBookings = Booking::count();
        
        // Paid හෝ Checked-In වෙච්ච හැම ටිකට් එකකම නියම මිල එකතු කරනවා (Dynamic Revenue)
        $totalEarnings = Booking::whereIn('status', ['Paid', 'Checked-In', 'Attended'])
            ->join('events', 'bookings.event_id', '=', 'events.id')
            ->sum('events.price');

        return response()->json([
            'message' => 'System Report Generated Successfully!',
            'report_data' => [
                'total_users' => $totalUsers,
                'total_events' => $totalEvents,
                'total_bookings' => $totalBookings,
                'total_earnings' => (float)$totalEarnings
            ]
        ], 200);
    }

    /**
     * ⏳ 1. Admin Dashboard එකට තීරණයක් නොගත් (Pending) Events පමණක් ලබා ගැනීම
     * Route: GET /api/admin/events/pending
     */
    public function getPendingEvents(Request $request)
    {
        if ($request->user()->role !== 'Admin') {
            return response()->json(['message' => 'Unauthorized!'], 403);
        }

        // Status එක Pending වෙච්ච ඒවා විතරක් ලඟදීම දාපු පිළිවෙළට ගන්නවා
        $pendingEvents = Event::where('status', 'Pending')->latest()->get();

        return response()->json([
            'message' => 'Pending events fetched successfully!',
            'events' => $pendingEvents
        ], 200);
    }

    /**
     * 📂 2. Admin ට පාලනය කිරීම සඳහා පද්ධතියේ ඇති සියලුම Events ලබා ගැනීම
     * Route: GET /api/admin/events
     */
    public function getAllEventsForAdmin(Request $request)
    {
        if ($request->user()->role !== 'Admin') {
            return response()->json(['message' => 'Unauthorized!'], 403);
        }

        // Approved, Rejected, Pending සියල්ලම ලබා දේ (Toggle කිරීම සඳහා)
        $allEvents = Event::latest()->get();

        return response()->json([
            'message' => 'All events fetched successfully for admin!',
            'events' => $allEvents
        ], 200);
    }

    /**
     * 🔄 3. Event එකක Status එක මාරු කිරීම (Approve / Reject / Pending Revert)
     * Route: PUT /api/admin/events/{id}/status
     */
    public function updateEventStatus(Request $request, $id)
    {
        if ($request->user()->role !== 'Admin') {
            return response()->json(['message' => 'Unauthorized! Only Admins can change event status.'], 403);
        }

        $request->validate([
            'status' => 'required|in:Approved,Rejected,Pending'
        ]);

        $event = Event::find($id);

        if (!$event) {
            return response()->json(['message' => 'Event not found!'], 404);
        }

        // Status එක අප්ඩේට් කිරීම (Approved හෝ Rejected හෝ Pending විදිහට)
        $event->status = $request->status;
        $event->save();

        return response()->json([
            'message' => "Event status updated to {$request->status} successfully.",
            'event' => $event
        ], 200);
    }

    /**
     * 👥 Organizer කෙනෙක්ව Active / Block කිරීම
     */
    public function toggleUserStatus(Request $request, $id)
    {
        if ($request->user()->role !== 'Admin') {
            return response()->json(['message' => 'Unauthorized! Only Admins can block users.'], 403);
        }

        $request->validate([
            'status' => 'required|in:Active,Blocked'
        ]);

        $user = User::find($id);

        if (!$user) {
            return response()->json(['message' => 'User not found!'], 404);
        }

        $user->status = $request->status;
        $user->save();

        return response()->json([
            'message' => "User status changed to {$request->status} successfully.",
            'user' => $user
        ], 200);
    }

    /**
     * 💾 Dynamic Report එකක් Generate කරලා `reports` Table එකේ Save කිරීම.
     * Route: POST /api/admin/reports/generate
     */
    public function generateDynamicReport(Request $request)
    {
        if ($request->user()->role !== 'Admin') {
            return response()->json(['message' => 'Unauthorized! Only Admins can generate reports.'], 403);
        }

        $request->validate([
            'type' => 'required|in:financial,event_performance,user_activity'
        ]);

        $type = $request->type;
        $adminId = $request->user()->id; 
        $reportData = [];

        switch ($type) {
            case 'financial':
                $totalEarnings = Booking::whereIn('bookings.status', ['Paid', 'Checked-In', 'Attended'])
                        ->join('events', 'bookings.event_id', '=', 'events.id')
                        ->selectRaw('SUM(events.price) as total')
                        ->first()
                        ->total ?? 0;

                $reportData = [
                    'total_earnings' => (float)$totalEarnings,
                    'platform_commission' => $totalEarnings * 0.10, 
                    'total_paid_bookings' => Booking::whereIn('status', ['Paid', 'Checked-In', 'Attended'])->count()
                ];
                break;

            case 'event_performance':
                $reportData = [
                    'total_events' => Event::count(),
                    'approved_events' => Event::where('status', 'Approved')->count(),
                    'pending_events' => Event::where('status', 'Pending')->count(),
                    'rejected_events' => Event::where('status', 'Rejected')->count()
                ];
                break;

            case 'user_activity':
                $reportData = [
                    'total_organizers' => User::where('role', 'Organizer')->count(),
                    'active_organizers' => User::where('role', 'Organizer')->where('status', 'Active')->count(),
                    'blocked_organizers' => User::where('role', 'Organizer')->where('status', 'Blocked')->count()
                ];
                break;
        }

        $report = Report::create([
            'admin_id' => $adminId,
            'type' => $type,
            'data' => json_encode($reportData), 
            'generated_at' => Carbon::now()
        ]);

        return response()->json([
            'message' => ucfirst($type) . ' report generated and saved successfully!',
            'report' => $report
        ], 201);
    }

    /**
     * 📜 කලින් Generate කරපු ඔක්කොම Reports ටික History එකක් විදිහට ලබා ගැනීම.
     * Route: GET /api/admin/reports
     */
    public function getAllReports(Request $request)
    {
        if ($request->user()->role !== 'Admin') {
            return response()->json(['message' => 'Unauthorized! Only Admins can view report history.'], 403);
        }

        $reports = Report::latest()->get(); 

        return response()->json([
            'message' => 'Reports history fetched successfully!',
            'reports' => $reports
        ], 200);
    }
}