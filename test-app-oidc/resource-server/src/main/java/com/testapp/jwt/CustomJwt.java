package com.testapp.jwt;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import java.util.List;
import java.util.Map;

import java.util.Collection;


public class CustomJwt extends JwtAuthenticationToken {

    public CustomJwt(Jwt jwt) {
        super(jwt, List.of()); 
    }

    
    public Map<String, Object> getAllClaims() {
        return this.getToken().getClaims();
    }
}

