# 🏨 Hotel Management System Overview

## ✅ System Roles

| User             | Permissions                                                                                                   |
|------------------|---------------------------------------------------------------------------------------------------------------|
| **Manager**      | Add, delete, and view guest rooms, manage employee information, view own salary                           |
| **Employee**     | Check room availability, make/cancel reservations, modify orders, check-out, view own salary             |
| **Cleaner**      | View rooms to clean, confirm sanitation, update room status, view own salary                              |
| **Administrator**| Manage all personnel (modify permissions, reset passwords), manage salaries, view performance and orders |

---

## ⚙️ Main Process Flow

1. Manager sets room status and nightly price.  
2. Customers reserve rooms via staff or self-service, specifying date/time (including hourly).  
3. Upon checkout, cleaner receives notification to sanitize the room.  
4. After cleaning confirmation, room becomes available and a new random password is set.  
5. Manager sets salary for all employees based on performance ratios.

---

## 📋 Main Entities

- **User**  
  Attributes:  
  - User ID  
  - Account Name  
  - Password  
  - Real Name  
  - Age  
  - ID Number  
  - Permissions  
  - Mobile Number  
  - Total Performance

- **Order**  
  Attributes:  
  - Order ID  
  - Room ID  
  - User ID  
  - Start Time  
  - End Time  
  - Total Price  
  - Current Status (paid, pending payment, checked in, not checked in, canceled)

- **Room**  
  Attributes:  
  - Room ID  
  - Room Type  
  - Room Location  
  - Room Price  
  - Room Status (0. Disabled, 1. Unreserved, 2. Reserved, 3. To be cleaned)  
  - Room Password

- **Configuration**  
  Attributes:  
  - Manager Salary %  
  - Employee Salary %  
  - Cleaner Salary %  
  - Manager Base Salary  
  - Employee Base Salary  
  - Cleaner Base Salary

---

## 👤 Personal Information Management

- Modify personal info  
- Modify avatar

---

## 🧱 Feature Breakdown

### 🔧 Manager
- Employee Management (Add, Delete Employees)  
- Room Management (Add, Delete, Modify Room Status)  
- Order Viewing

### 🛎️ Staff
- Room Booking (Display Room List → Generate Order → Fill Info)  
- Order Management (Payment, Modify Order, Checkout, Cancel, View Orders)

### 🧹 Cleaner
- View Rooms To Be Cleaned  
- Update Room Status

### 👑 Administrator
- Personnel Management (Modify Permissions, Password Reset)  
- Salary Management (Modify Salary Configs)  
- Performance Management (View Summary, View All Orders)

---

## 🌐 Website Preview

### 🏠 Home Page  
![Home Page](images/homepage.png)

### 📋 Room List Page  
![Room List](images/roomlist.png)

### 📝 Order Management Page  
![Order Management](images/ordermanagement.png)

### 🧹 Cleaner Dashboard  
![Cleaner Dashboard](images/cleaner_dashboard.png)

### 👤 User Profile Page  
![User Profile](images/userprofile.png)
