package com.wonderland.toystorebackend.controller;

import com.wonderland.toystorebackend.entity.Category;
import com.wonderland.toystorebackend.service.CategoryService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "http://localhost:3000")
public class CategoryController {
    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) { this.categoryService = categoryService; }

    @GetMapping
    public List<Category> getCategories() { return categoryService.getAllCategories(); }

    @PostMapping
    public Category addCategory(@RequestBody Category category) { return categoryService.addCategory(category); }

    @PutMapping("/{id}")
    public Category updateCategory(@PathVariable Long id, @RequestBody Category category) { return categoryService.updateCategory(id, category); }

    @DeleteMapping("/{id}")
    public void deleteCategory(@PathVariable Long id) { categoryService.deleteCategory(id); }
}
