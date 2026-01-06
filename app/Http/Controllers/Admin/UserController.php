<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Http\Request;

class UserController extends Controller
{
    // Hiển thị danh sách
    public function index()
    {
        return Inertia::render('Admin/UserList', [
            'users' => User::all()
        ]);
    }

    // Xóa User
  public function destroy($id)
    {
        $user = \App\Models\User::findOrFail($id);
        $user->delete();

        // Chuyển hướng rõ ràng về route hiển thị danh sách
        return redirect()->to('admin.dashboard')->with('success', 'Xóa thành công!');
    }
} // Kết thúc class