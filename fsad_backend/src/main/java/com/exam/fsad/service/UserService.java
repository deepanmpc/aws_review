package com.exam.fsad.service;

import com.exam.fsad.model.RegisteredUser;
import com.exam.fsad.repository.RegisteredUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private RegisteredUserRepository registeredUserRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public boolean authenticate(String username, String password) {
        Optional<RegisteredUser> userOpt = registeredUserRepository.findByEmail(username);

        if (userOpt.isPresent()) {
            RegisteredUser user = userOpt.get();
            // Check if the provided password matches the stored encrypted password
            return passwordEncoder.matches(password, user.getPassword());
        } else {
            // User not found
            return false;
        }
    }

    public Optional<RegisteredUser> getUserByUsername(String username) {
        return registeredUserRepository.findByEmail(username);
    }
}
