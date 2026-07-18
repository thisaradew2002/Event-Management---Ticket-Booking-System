<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
    use HasFactory;

    protected $fillable = ['admin_id', 'type', 'data', 'generated_at'];

    // 🎯 මේ cast එක දාපුවම ඔයාට frontend එකේදී ආයේ json decode කරන්න ඕන නෑ, auto array එකක් වෙනවා.
    protected $casts = [
        'data' => 'array',
    ];
}
