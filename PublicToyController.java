package com.wonderland.toystorebackend.controller;

import com.wonderland.toystorebackend.entity.Toy;
import com.wonderland.toystorebackend.service.ToyService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/toys")
@CrossOrigin(origins = "http://localhost:3000")
public class PublicToyController {

    private final ToyService toyService;

    public PublicToyController(ToyService toyService) {
        this.toyService = toyService;
    }

    @GetMapping
    public List<Toy> getAllToys() {
        return toyService.getAll();
    }

    @GetMapping("/{id}")
    public Toy getToyById(@PathVariable Long id) {
        return toyService.getToyById(id);
    }

    @GetMapping("/search")
    public List<Toy> searchToys(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice
    ) {
        return toyService.searchToys(name, categoryId, minPrice, maxPrice);
    }
}
