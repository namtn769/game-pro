<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\UserController;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
Route::get('/admin/register', [AdminController::class, 'showRegister']);
Route::post('/admin/register', [AdminController::class, 'storeRegister']);
Route::get('/admin/login', [AdminController::class, 'showLogin']);
Route::post('/admin/login', [AdminController::class, 'login']);
// Group các trang bắt buộc phải ĐĂNG NHẬP mới xem được
Route::middleware('auth')->group(function () {
    Route::get('/admin/dashboard', [AdminController::class, 'index'])->name('admin.dashboard');
    Route::post('/logout', function (Request $request) {
        Auth::logout(); // Xóa session đăng nhập
        $request->session()->invalidate(); // Hủy session hiện tại
        $request->session()->regenerateToken(); // Tạo lại token bảo mật mới
        return redirect('/admin/login'); // Sau khi xóa xong thì đuổi về trang Login
    })->name('logout');
    Route::get('/admin/users', [UserController::class, 'index']);
    Route::delete('/admin/users/{id}', [UserController::class, 'destroy']);
}); 