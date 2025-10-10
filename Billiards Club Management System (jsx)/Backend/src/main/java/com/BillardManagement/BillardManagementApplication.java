package com.BillardManagement;

import com.BillardManagement.Entity.Admin;
import com.BillardManagement.Service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.Scanner;

@SpringBootApplication
public class BillardManagementApplication implements CommandLineRunner {

    @Autowired
    private AdminService adminService;

    public static void main(String[] args) {
        SpringApplication.run(BillardManagementApplication.class, args);
    }

    @Override
    public void run(String... args) {
        Scanner scanner = new Scanner(System.in);
        boolean running = true;

        while (running) {
            System.out.println("\n=== ADMIN MANAGEMENT MENU ===");
            System.out.println("1. Tạo Admin mới");
            System.out.println("2. Login");
            System.out.println("3. Tìm Admin theo Email");
            System.out.println("4. Cập nhật LastLogin cho Admin");
            System.out.println("5. Xem tất cả Admin đang Active");
            System.out.println("6. Deactivate Admin");
            System.out.println("0. Thoát");
            System.out.print("Chọn chức năng: ");
            int choice = scanner.nextInt();
            scanner.nextLine(); // clear buffer

            switch (choice) {
                case 1 -> {
                    System.out.print("Nhập username: ");
                    String username = scanner.nextLine();
                    System.out.print("Nhập password: ");
                    String password = scanner.nextLine();
                    System.out.print("Nhập email: ");
                    String email = scanner.nextLine();

                    Admin newAdmin = new Admin();
                    newAdmin.setUsername(username);
                    newAdmin.setPasswordHash(password); // ở thực tế phải hash
                    newAdmin.setEmail(email);
                    newAdmin.setCreatedDate(Instant.now());
                    newAdmin.setIsActive(true);

                    adminService.createAdmin(newAdmin);
                    System.out.println("✅ Admin created: " + username);
                }

                case 2 -> {
                    System.out.print("Nhập username: ");
                    String username = scanner.nextLine();
                    System.out.print("Nhập password: ");
                    String password = scanner.nextLine();

                    Optional<Admin> loginAdmin = adminService.login(username, password);
                    if (loginAdmin.isPresent()) {
                        System.out.println("✅ Login thành công: " + loginAdmin.get().getUsername());
                    } else {
                        System.out.println("❌ Sai username hoặc password");
                    }
                }

                case 3 -> {
                    System.out.print("Nhập email: ");
                    String email = scanner.nextLine();
                    Optional<Admin> found = adminService.findByEmail(email);
                    found.ifPresentOrElse(
                            a -> System.out.println("✅ Tìm thấy Admin: " + a.getUsername()),
                            () -> System.out.println("❌ Không tìm thấy Admin")
                    );
                }

                case 4 -> {
                    System.out.print("Nhập ID admin cần update: ");
                    Integer id = scanner.nextInt();
                    scanner.nextLine();

                    Optional<Admin> updateAdmin = adminService.getAllActiveAdmins()
                            .stream().filter(a -> a.getId().equals(id)).findFirst();

                    if (updateAdmin.isPresent()) {
                        Admin a = updateAdmin.get();
                        a.setLastLogin(Instant.now());
                        adminService.updateAdmin(a);
                        System.out.println("✅ Updated lastLogin cho Admin: " + a.getUsername());
                    } else {
                        System.out.println("❌ Không tìm thấy Admin với ID: " + id);
                    }
                }

                case 5 -> {
                    List<Admin> admins = adminService.getAllActiveAdmins();
                    System.out.println("=== Danh sách Admin Active ===");
                    admins.forEach(a ->
                            System.out.println("ID: " + a.getId() + " | Username: " + a.getUsername() + " | Email: " + a.getEmail())
                    );
                }

                case 6 -> {
                    System.out.print("Nhập ID admin cần deactivate: ");
                    Integer id = scanner.nextInt();
                    scanner.nextLine();
                    adminService.deactivateAdmin(id);
                    System.out.println("✅ Admin đã deactivate ID: " + id);
                }

                case 0 -> {
                    running = false;
                    System.out.println("Thoát chương trình...");
                }

                default -> System.out.println("❌ Lựa chọn không hợp lệ!");
            }
        }
    }
}
