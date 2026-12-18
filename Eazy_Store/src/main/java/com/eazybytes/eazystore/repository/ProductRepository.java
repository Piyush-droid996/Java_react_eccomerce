package com.eazybytes.eazystore.repository;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.eazybytes.eazystore.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

    Page<Product> findByNameContainingIgnoreCase(String keyword, Pageable pageable);
    List<Product> findByCategoryCategoryId(Long categoryId);
    Page<Product> findAllByCategoryCategoryId(Long categoryId, Pageable pageable);
    Page<Product> findByNameContainingIgnoreCaseAndCategoryCategoryId(
            String keyword,
            Long categoryId,
            Pageable pageable);


}