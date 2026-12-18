package com.eazybytes.eazystore.service.impl;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.time.Instant;
import java.util.Optional;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.eazybytes.eazystore.dto.LoginRequest;
import com.eazybytes.eazystore.dto.LoginResponse;
import com.eazybytes.eazystore.dto.RegisterRequest;
import com.eazybytes.eazystore.entity.User;
import com.eazybytes.eazystore.repository.UserRepository;
import com.eazybytes.eazystore.security.JwtService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
class AuthServiceImplTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthServiceImpl authService;

    @Test
    void registrationAlwaysStoresUserRoleWhenRequestIncludesAdminRole() throws Exception {
        RegisterRequest request = new ObjectMapper()
                .disable(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES)
                .readValue(
                        "{\"firstName\":\"Test\",\"lastName\":\"User\","
                                + "\"email\":\"new-user@example.test\","
                                + "\"password\":\"safe-test-password\","
                                + "\"role\":\"ADMIN\"}",
                        RegisterRequest.class);

        when(userRepository.existsByEmail(request.getEmail())).thenReturn(false);
        when(passwordEncoder.encode(anyString())).thenReturn("encoded-test-password");

        authService.register(request);

        ArgumentCaptor<User> userCaptor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(userCaptor.capture());
        assertEquals("USER", userCaptor.getValue().getRole());
        assertTrue(userCaptor.getValue().getEnabled());
    }

    @Test
    void loginStillReturnsGeneratedTokenAndStoredRole() {
        String email = "existing-user@example.test";
        User user = new User();
        user.setEmail(email);
        user.setRole("USER");

        when(userRepository.findByEmail(email)).thenReturn(Optional.of(user));
        when(jwtService.generateToken(email)).thenReturn("test-jwt-token");

        LoginResponse response = authService.login(
                new LoginRequest(email, "safe-test-password"));

        assertEquals("test-jwt-token", response.getToken());
        assertEquals("USER", response.getRole());
    }
}
