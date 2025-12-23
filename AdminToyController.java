package com.wonderland.toystorebackend.controller;

import com.wonderland.toystorebackend.entity.Toy;
import com.wonderland.toystorebackend.service.ToyService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/admin/toys")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminToyController {

    private final ToyService toyService;

    public AdminToyController(ToyService toyService) {
        this.toyService = toyService;
    }

    @GetMapping
    public List<Toy> getAllToys() {
        return toyService.getAll();
    }

    @PostMapping
    public Toy addToy(
            @RequestParam String name,
            @RequestParam double price,
            @RequestParam int stock,
            @RequestParam Long categoryId,
            @RequestParam(required = false) MultipartFile image
    ) throws IOException {
        return toyService.saveToy(name, price, stock, categoryId, image);
    }

    @PutMapping("/{id}")
    public Toy updateToy(
            @PathVariable Long id,
            @RequestParam String name,
            @RequestParam double price,
            @RequestParam int stock,
            @RequestParam Long categoryId,
            @RequestParam(required = false) MultipartFile image
    ) throws IOException {
        return toyService.updateToy(id, name, price, stock, categoryId, image);
    }

    @DeleteMapping("/{id}")
    public void deleteToy(@PathVariable Long id) {
        toyService.deleteToy(id);
    }

}
