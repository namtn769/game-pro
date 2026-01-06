<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
// THÊM DÒNG NÀY ĐỂ HẾT LỖI 500:
use Illuminate\Http\Request; 
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth; // Thêm dòng này ở đầu file để dùng thư viện Đăng nhập
class AdminController extends Controller
{
    public function showRegister()
    {
        return Inertia::render('Admin/Register');
    }

    public function storeRegister(Request $request)
    {
        // Khi đã có dòng 'use Illuminate\Http\Request' ở trên, 
        // Laravel sẽ hiểu $request ở đây là gì và không còn lỗi 500 nữa.
        
        $data = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:users',
        'password' => 'required|min:6',
    ]);

    // 2. Đẩy dữ liệu vào Database
        User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
        ]);

    // 3. Sau khi lưu xong, đuổi về trang login
            return redirect('/admin/login')->with('success', 'Đăng ký tài khoản thành công!');
    }   
    // 1. Hàm hiện trang Login
    public function showLogin() {
        return Inertia::render('Admin/Login');
    }

    // 2. Hàm xử lý Đăng nhập
    public function login(Request $request) {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        // Kiểm tra trong Database xem có khớp không
        if (Auth::attempt($credentials)) {
            $request->session()->regenerate(); // Tạo lại phiên làm việc mới bảo mật hơn

            return redirect()->to('/admin/dashboard');
        }

        // Nếu sai tài khoản/mật khẩu, trả về lỗi
        return back()->withErrors([
            'email' => 'Thông tin đăng nhập không chính xác.',
        ]);
    }
    public function index()
    {
        $users = \App\Models\User::all();
        return Inertia::render('Admin/Dashboard', [
            'users' => $users,
            'adminCount' => $users->count(), // Gửi thêm số lượng để làm thẻ thống kê
        ]);
    }
}