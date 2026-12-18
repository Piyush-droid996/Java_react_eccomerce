package com.eazybytes.eazystore.config;

import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import com.eazybytes.eazystore.controller.OrderController;
import com.eazybytes.eazystore.security.CustomUserDetailsService;
import com.eazybytes.eazystore.security.JwtAuthenticationFilter;
import com.eazybytes.eazystore.security.JwtService;
import com.eazybytes.eazystore.service.OrderService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

@WebMvcTest(OrderController.class)
@Import({SecurityConfig.class, CorsConfig.class, JwtAuthenticationFilter.class})
class OrderAuthorizationTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private OrderService orderService;

    @MockitoBean
    private CustomUserDetailsService userDetailsService;

    @MockitoBean
    private JwtService jwtService;

    @Test
    void userCanReadTheirOwnOrders() throws Exception {
        when(orderService.getOrders()).thenReturn(List.of());

        mockMvc.perform(get("/api/v1/orders")
                        .with(user("customer@example.test").roles("USER")))
                .andExpect(status().isOk());

        verify(orderService).getOrders();
    }

    @Test
    void userCannotListAllOrders() throws Exception {
        mockMvc.perform(get("/api/v1/orders/admin")
                        .with(user("customer@example.test").roles("USER")))
                .andExpect(status().isForbidden());

        verify(orderService, never()).getAllOrders();
    }

    @Test
    void adminCanListAllOrders() throws Exception {
        when(orderService.getAllOrders()).thenReturn(List.of());

        mockMvc.perform(get("/api/v1/orders/admin")
                        .with(user("admin@example.test").roles("ADMIN")))
                .andExpect(status().isOk());

        verify(orderService).getAllOrders();
    }

    @Test
    void userCannotUpdateOrderStatus() throws Exception {
        mockMvc.perform(put("/api/v1/orders/1/status")
                        .with(user("customer@example.test").roles("USER"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"SHIPPED\"}"))
                .andExpect(status().isForbidden());

        verify(orderService, never()).updateOrderStatus(
                org.mockito.ArgumentMatchers.eq(1L),
                org.mockito.ArgumentMatchers.any());
    }

    @Test
    void adminCanUpdateOrderStatus() throws Exception {
        mockMvc.perform(put("/api/v1/orders/1/status")
                        .with(user("admin@example.test").roles("ADMIN"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"SHIPPED\"}"))
                .andExpect(status().isOk());

        verify(orderService).updateOrderStatus(
                org.mockito.ArgumentMatchers.eq(1L),
                org.mockito.ArgumentMatchers.any());
    }
}
