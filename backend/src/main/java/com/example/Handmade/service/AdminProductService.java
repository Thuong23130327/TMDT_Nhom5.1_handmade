package com.example.Handmade.service;

import com.example.Handmade.dto.AdminProductDtos.*;
import com.example.Handmade.exception.AppException;
import com.example.Handmade.exception.ErrorCode;
import com.example.Handmade.model.Product;
import com.example.Handmade.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminProductService {

    private final ProductRepository productRepository;

    @Transactional(readOnly = true)
    public List<AdminProductItemResponse> getProducts(String status, String keyword) {
        List<Product> products = productRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));

        return products.stream()
                .filter(p -> {
                    if (status == null || "all".equalsIgnoreCase(status)) return true;
                    return p.getStatus() != null && p.getStatus().name().equalsIgnoreCase(status);
                })
                .filter(p -> {
                    if (keyword == null || keyword.trim().isEmpty()) return true;
                    return p.getName() != null && p.getName().toLowerCase().contains(keyword.trim().toLowerCase());
                })
                .map(this::mapToItemResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public AdminProductItemResponse updateProductStatus(Long productId, String newStatus) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new AppException(ErrorCode.PRODUCT_NOT_FOUND));

        try {
            Product.ProductStatus statusEnum = Product.ProductStatus.valueOf(newStatus.toUpperCase().trim());
            product.setStatus(statusEnum);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Trạng thái không hợp lệ! Chỉ chấp nhận: ACTIVE hoặc HIDDEN");
        }

        Product savedProduct = productRepository.save(product);
        return mapToItemResponse(savedProduct);
    }

    @Transactional
    public void deleteProduct(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new AppException(ErrorCode.PRODUCT_NOT_FOUND));
        productRepository.delete(product);
    }

    private AdminProductItemResponse mapToItemResponse(Product p) {
        String artisanName = (p.getArtisan() != null && p.getArtisan().getFullName() != null)
                ? p.getArtisan().getFullName() : "N/A";
        String artisanEmail = (p.getArtisan() != null && p.getArtisan().getEmail() != null)
                ? p.getArtisan().getEmail() : "N/A";

        return AdminProductItemResponse.builder()
                .id(p.getId())
                .name(p.getName())
                .price(p.getPrice())
                .stockQuantity(p.getStockQuantity())
                .thumbnailUrl(p.getThumbnailUrl())
                .status(p.getStatus() != null ? p.getStatus().name() : "ACTIVE")
                .artisanName(artisanName)
                .artisanEmail(artisanEmail)
                .createdAt(p.getCreatedAt())
                .build();
    }
}