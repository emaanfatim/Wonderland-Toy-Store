package com.wonderland.toystorebackend.controller;

import com.wonderland.toystorebackend.service.StripeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/stripe")
@CrossOrigin(origins = "http://localhost:3000")
public class StripeController {

    private final StripeService stripeService;

    public StripeController(StripeService stripeService) {
        this.stripeService = stripeService;
    }

    @PostMapping("/create-payment-intent")
    public ResponseEntity<?> createIntent(@RequestBody Map<String, Object> data) throws Exception {

        int amount = (int) data.get("amount"); // dollars
        long cents = amount * 100L;

        return ResponseEntity.ok(stripeService.createPaymentIntent(cents));
    }
}
