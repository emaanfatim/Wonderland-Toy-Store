package com.wonderland.toystorebackend.controller;

import com.wonderland.toystorebackend.entity.Order;
import com.wonderland.toystorebackend.entity.OrderStatus;
import com.wonderland.toystorebackend.entity.User;
import com.wonderland.toystorebackend.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // ✅ FIXED: Order is created UNPAID
    @PostMapping
    public ResponseEntity<Order> placeOrder(@RequestBody Map<String, Object> body) {

        Long toyId = ((Number) body.get("toyId")).longValue();
        int quantity = (Integer) body.get("quantity");

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        return ResponseEntity.ok(orderService.placeOrder(toyId, quantity, user));
    }

    @GetMapping("/my")
    public ResponseEntity<List<Order>> myOrders(@RequestParam String email) {
        return ResponseEntity.ok(orderService.getMyOrders(email));
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<Order> cancel(@PathVariable Long id, @RequestParam String email) {
        return ResponseEntity.ok(orderService.cancelOrder(id, email));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Order> updateStatus(@PathVariable Long id, @RequestParam OrderStatus status) {
        return ResponseEntity.ok(orderService.updateStatus(id, status));
    }

    // ✅ IMPORTANT: Called after Stripe success
    @PostMapping("/{id}/confirm-payment")
    public ResponseEntity<Order> confirmPayment(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.confirmPayment(id));
    }

    // ✅ ADMIN VIEW
    @GetMapping
    public ResponseEntity<List<Order>> all() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }
}
