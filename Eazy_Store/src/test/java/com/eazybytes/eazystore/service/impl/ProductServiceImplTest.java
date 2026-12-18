package com.eazybytes.eazystore.service.impl;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.eazybytes.eazystore.entity.Product;
import com.eazybytes.eazystore.repository.CategoryRepository;
import com.eazybytes.eazystore.repository.ProductRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

@ExtendWith(MockitoExtension.class)
class ProductServiceImplTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private CategoryRepository categoryRepository;

    @InjectMocks
    private ProductServiceImpl productService;

    @Test
    void searchesWithinSelectedCategory() {
        when(productRepository.findByNameContainingIgnoreCaseAndCategoryCategoryId(
                eq("Java"),
                eq(4L),
                any(Pageable.class)))
                .thenReturn(Page.empty());

        productService.getProducts("Java", 0, 8, "productId", "asc", 4L);

        verify(productRepository).findByNameContainingIgnoreCaseAndCategoryCategoryId(
                eq("Java"),
                eq(4L),
                any(Pageable.class));
    }

    @Test
    void filtersByCategoryWhenKeywordIsBlank() {
        when(productRepository.findAllByCategoryCategoryId(eq(4L), any(Pageable.class)))
                .thenReturn(Page.empty());

        productService.getProducts("  ", 0, 8, "productId", "asc", 4L);

        verify(productRepository).findAllByCategoryCategoryId(
                eq(4L),
                any(Pageable.class));
    }

    @Test
    void preservesExistingKeywordSearchWithoutCategory() {
        when(productRepository.findByNameContainingIgnoreCase(
                eq("Java"),
                any(Pageable.class)))
                .thenReturn(Page.empty());

        productService.getProducts("Java", 0, 8, "productId", "asc", null);

        verify(productRepository).findByNameContainingIgnoreCase(
                eq("Java"),
                any(Pageable.class));
    }

    @Test
    void preservesUnfilteredProductListing() {
        when(productRepository.findAll(any(Pageable.class))).thenReturn(Page.empty());

        productService.getProducts("", 0, 8, "productId", "asc", null);

        verify(productRepository).findAll(any(Pageable.class));
    }
}
