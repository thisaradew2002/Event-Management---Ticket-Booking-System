<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Event extends Model
{
    protected $fillable = [
        'organizer_id', 
        'title', 
        'description', 
        'date', 
        'venue', 
        'price', 
        'category', 
        'status',
        'total_seats', // 👈 මේක දාන්න
        'image_path' , // 👈 මේකත් දාන්න
    ];

    //  seats() function 
    public function seats(): HasMany
    {
        return $this->hasMany(Seat::class);
    }
}
