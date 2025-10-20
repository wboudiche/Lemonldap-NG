package com.testapp.controller;

import com.testapp.jwt.CustomJwt;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

import java.text.MessageFormat;

@RestController
@CrossOrigin(
        origins = "${REDIRECT_URI}",
        allowedHeaders = "*",
        methods = { RequestMethod.GET }
)
@RequestMapping("/api/v1")
public class HelloController {

    /**
     * By default if the supplied role does not start with 'ROLE_' it will be added
     * @see https://docs.spring.io/spring-security/site/docs/4.2.x/reference/html/el-access.html
     * @return
     */

    @GetMapping("/hello")
    public Map<String, Object> hello() {
        var jwt = (CustomJwt) SecurityContextHolder.getContext().getAuthentication();
        Map<String, Object> claims = jwt.getAllClaims();
        return claims;
    }
}



