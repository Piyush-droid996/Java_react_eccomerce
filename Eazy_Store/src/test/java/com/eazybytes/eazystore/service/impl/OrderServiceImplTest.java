
package com.eazybytes.eazystore.service.impl;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.Optional;

import com.eazybytes.eazystore.entity.Order;
import com.eazybytes.eazystore.entity.User;
import com.eazybytes.eazystore.exception.OrderNotFoundException;
import com.eazybytes.eazystore.repository.CartRepository;
import com.eazybytes.eazystore.repository.OrderItemRepository;
import com.eazybytes.eazystore.repository.OrderRepository;
import com.eazybytes.eazystore.repository.UserRepository;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.junit.jupiter.api.extension.ExtendWith;

@ExtendWith(MockitoExtension.class)
class OrderServiceImplTest {

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private OrderItemRepository orderItemRepository;

    @Mock
    private CartRepository cartRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private OrderServiceImpl orderService;

    @AfterEach
    void clearSecurityContext() {
        SecurityContextHolder.clearContext();
    }

    private void authenticate(String email, String role) {
        var authentication =
                new UsernamePasswordAuthenticationToken(
                        email,
                        null,
                        List.of(new SimpleGrantedAuthority("ROLE_" + role)));

        SecurityContextHolder.getContext()
                .setAuthentication(authentication);
    }

    private Order createOrder() {
        User owner = new User();
        owner.setEmail("customer@example.test");
        owner.setFirstName("Customer");

        Order order = new Order();
        order.setOrderId(1L);
        order.setUser(owner);

        return order;
    }

    @Test
    void customerCanAccessTheirOwnOrder() {
        authenticate("customer@example.test", "USER");

        Order order = createOrder();

        when(orderRepository.findById(1L))
                .thenReturn(Optional.of(order));
        when(orderItemRepository.findByOrder(order))
                .thenReturn(List.of());

        var response = orderService.getOrderById(1L);

        assertEquals(1L, response.getOrderId());
        assertEquals("customer@example.test",
                response.getCustomerEmail());
    }

    @Test
    void customerCannotAccessAnotherCustomersOrder() {
        authenticate("another@example.test", "USER");

        Order order = createOrder();

        when(orderRepository.findById(1L))
                .thenReturn(Optional.of(order));

        assertThrows(
                OrderNotFoundException.class,
                () -> orderService.getOrderById(1L));
    }

    @Test
    void adminCanAccessAnyCustomersOrder() {
        authenticate("admin@example.test", "ADMIN");

        Order order = createOrder();

        when(orderRepository.findById(1L))
                .thenReturn(Optional.of(order));
        when(orderItemRepository.findByOrder(order))
                .thenReturn(List.of());

        var response = orderService.getOrderById(1L);

        assertEquals(1L, response.getOrderId());
        assertEquals("customer@example.test",
                response.getCustomerEmail());
    }
}
