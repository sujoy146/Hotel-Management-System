System roles are divided into two types: managers (administrators) and employees (ordinary users). Managers (administrators) have the authority to view all reservations, delete rooms, view employees, add employees, etc. Employees (ordinary users) have the authority to view available rooms, make customer reservations, modify reservations, delete reservations, register new customers, etc. (tasks are self-defined)





User Roles

| User | Permissions |
| ------- | :----------------------------------------------- |
| Manager | Add, delete, and check guest rooms, add, delete, and check employee information, and view your own salary |
| Employee 2 | Check availability, reserve a room, cancel a reservation, check out, and view salary |
Cleaner 3 | Receive information from guests after check-out, clean, and check your salary.
|         |                                                  |
| Admin | View all room information and revenue information, add, delete, modify, and query manager information. |

# Main Process

1. The manager sets the room status and sets the nightly price.

2. Customers can reserve rooms through staff or reserve rooms by themselves and can choose the reservation time (including hourly rooms)

3. When the guest checks out, the cleaning staff will be notified to clean the room. After the cleaning staff confirms the sanitation, the room will become available for booking again and the password will be randomly generated again.

5. The boss can set the salary of managers, employees and cleaners and distribute them according to the performance ratio

# Main Entity

User: User ID, account name, password, real name, age, ID number, permissions, total performance.

Order: order ID, room ID, user ID, start time, end time, total price, current status (paid, pending payment, checked in, not checked in, canceled)

Room: room ID, room location, room price, room status (0. disabled, 1. unreserved, 2. reserved, 3. to be cleaned), room password

Configuration: manager salary percentage, employee salary percentage, cleaner salary percentage, manager base salary, employee base salary, cleaner base salary


Revise:

Employee plus mobile number, room plus room type



Personal information management (modify information, modify avatar)

Manager: Employee management (add and delete employees), room management (add, delete, modify to inactive or unbooked), order viewing;

Staff: room booking (1. Display room list -> Generate order, fill in information), order management (payment, room modification, check-out, order cancellation, order list)

Cleaner: View the list of rooms to be cleaned and modify the room status

Administrator (personnel management (authority modification, password reset), salary management (modification), performance (view summary, all order lists))

