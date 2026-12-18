package com.eazybytes.eazystore.config;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;


import com.eazybytes.eazystore.security.CustomUserDetailsService;
import com.eazybytes.eazystore.security.JwtAuthenticationFilter;
import com.eazybytes.eazystore.security.JwtService;

import com.eazybytes.eazystore.service.IProductService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(com.eazybytes.eazystore.controller.ProductController.class)
@Import({SecurityConfig.class, CorsConfig.class, JwtAuthenticationFilter.class})
class ProductControllerFilterTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private IProductService productService;

    @MockitoBean
    private CustomUserDetailsService userDetailsService;

    @MockitoBean
    private JwtService jwtService;

    @Test
    void passesSearchCategoryAndPaginationToProductService() throws Exception {
        when(productService.getProducts("Java", 0, 8, "name", "desc", 4L))
                .thenReturn(Page.empty(PageRequest.of(0, 8)));

        mockMvc.perform(get("/api/v1/products")
                        .queryParam("keyword", "Java")
                        .queryParam("categoryId", "4")
                        .queryParam("page", "0")
                        .queryParam("size", "8")
                        .queryParam("sortBy", "name")
                        .queryParam("direction", "desc"))
                .andExpect(status().isOk());

        verify(productService).getProducts("Java", 0, 8, "name", "desc", 4L);
    }

    @Test
    void categoryFilterRemainsOptional() throws Exception {
        when(productService.getProducts("", 0, 5, "productId", "asc", null))
                .thenReturn(Page.empty(PageRequest.of(0, 5)));

        mockMvc.perform(get("/api/v1/products"))
                .andExpect(status().isOk());

        verify(productService).getProducts("", 0, 5, "productId", "asc", null);
    }
}
