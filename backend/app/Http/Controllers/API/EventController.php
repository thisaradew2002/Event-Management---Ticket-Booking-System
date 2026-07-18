<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class EventController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user && $user->role === 'Organizer') {
            return response()->json(Event::where('organizer_id', $user->id)->latest()->get());
        }

        return response()->json(Event::where('status', 'Approved')->latest()->get());
    }

    public function show($id) 
    {
        // 1. Event එක seats relationship එකත් එක්කම හොයාගන්නවා
        $event = Event::with('seats')->find($id);
        
        if(!$event) {
            return response()->json(['message' => 'Event not found!'], 404);
        }

        // 2. seats relationship එක null වුණොත් crash නොවෙන්න 0 දෙනවා
        $currentSeatsCount = $event->seats ? $event->seats->count() : 0;
        $totalSeatsExpected = intval($event->total_seats);

        // 3. Seats ගාණ මදි නම් හෝ නැත්නම් විතරක් අලුතෙන් Seats හදනවා
        if ($currentSeatsCount < $totalSeatsExpected) {
            
            // seats relationship එකක් තියෙනවා නම් සහ පරණ seats තියෙනවා නම් ඒවා මකනවා
            if ($event->seats && $currentSeatsCount > 0) {
                $event->seats()->delete();
            }

            for ($i = 1; $i <= $totalSeatsExpected; $i++) {
                $rowLetter = chr(65 + floor(($i - 1) / 10)); 
                $event->seats()->create([
                    'seat_number' => 'S-' . $i,
                    'row' => $rowLetter,
                    'is_booked' => 0
                ]);
            }
            
            // නැවත අලුත් seats එක්කම fresh විදිහට data load කරනවා
            $event = Event::with('seats')->find($id);
        }

        return response()->json($event, 200);
    }

    public function store(Request $request) 
    {
        if ($request->user()->role !== 'Organizer') {
            return response()->json(['message' => 'Unauthorized!'], 403);
        }

        $request->validate([
            'title' => 'required|string|max:200',
            'description' => 'required',
            'date' => 'required',
            'venue' => 'required|string|max:200',
            'price' => 'required|numeric',
            'category' => 'required|string',
            'total_seats' => 'required|integer|min:1',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $imagePath = $request->hasFile('image') ? $request->file('image')->store('events', 'public') : null;

        $event = Event::create([
            'organizer_id' => $request->user()->id,
            'title' => $request->title,
            'description' => $request->description,
            'date' => $request->date,
            'venue' => $request->venue,
            'price' => $request->price,
            'category' => $request->category,
            'total_seats' => $request->total_seats,
            'image_path' => $imagePath,
            'status' => 'Pending'
        ]);

        $seatsCount = intval($request->total_seats);
        for ($i = 1; $i <= $seatsCount; $i++) {
            $rowLetter = chr(65 + floor(($i - 1) / 10));
            $event->seats()->create([
                'seat_number' => 'S-' . $i,
                'row' => $rowLetter,
                'is_booked' => 0
            ]);
        }

        return response()->json(['message' => 'Event and Seats created successfully!', 'event' => $event], 201);
    }

    public function update(Request $request, $id) 
    {
        $event = Event::find($id);
        if(!$event || $event->organizer_id !== $request->user()->id) {
            return response()->json(['message' => 'Event not found or Unauthorized!'], 403);
        }

        $request->validate([
            'title' => 'required|string|max:200',
            'description' => 'required',
            'date' => 'required',
            'venue' => 'required|string|max:200',
            'price' => 'required|numeric',
            'category' => 'required|string',
            'total_seats' => 'required|integer|min:1',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $event->title = $request->title;
        $event->description = $request->description;
        $event->date = $request->date;
        $event->venue = $request->venue;
        $event->price = $request->price;
        $event->category = $request->category;
        $event->total_seats = $request->total_seats;
        $event->status = 'Pending';

        if ($request->hasFile('image')) {
            if ($event->image_path && Storage::disk('public')->exists($event->image_path)) {
                Storage::disk('public')->delete($event->image_path);
            }
            $event->image_path = $request->file('image')->store('events', 'public');
        }

        $event->save();

        return response()->json(['message' => 'Event updated successfully!', 'event' => $event], 200);
    }

    public function destroy(Request $request, $id) 
    {
        $event = Event::find($id);
        if(!$event || $event->organizer_id !== $request->user()->id) {
            return response()->json(['message' => 'Event not found or Unauthorized!'], 403);
        }

        if ($event->image_path && Storage::disk('public')->exists($event->image_path)) {
            Storage::disk('public')->delete($event->image_path);
        }

        $event->delete();
        return response()->json(['message' => 'Event deleted successfully!'], 200);
    }
}