<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Seat extends Model
{
    protected $fillable = ['event_id', 'seat_number', 'row', 'is_booked'];
}
