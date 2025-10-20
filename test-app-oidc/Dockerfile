# --- Stage 1: Build Angular app ---
FROM node:18 AS angular-build
WORKDIR /app
COPY webapp/package*.json ./
RUN npm install --save \
    @angular/cli@17 \
    @angular/core@17 \
    @angular/common@17 \
    @angular/compiler@17 \
    @angular/platform-browser@17 \
    @angular/platform-browser-dynamic@17 \
    @angular/forms@17 \
    @angular/router@17 \
    @angular/animations@17 \
    @angular-devkit/build-angular@17 \
    rxjs@7 \
    zone.js@~0.13 \
    --legacy-peer-deps
COPY webapp/ .
RUN npx ng build --configuration=production

# --- Stage 2: Build Spring Boot JAR ---
FROM maven:3.9.6-eclipse-temurin-17 AS spring-build
WORKDIR /app
COPY resource-server/pom.xml .
RUN mvn dependency:go-offline -B
COPY resource-server/src ./src
RUN mvn clean package -DskipTests

# --- Stage 3: Runtime - Use official nginx image ---
FROM nginx:alpine

# Install Java to run Spring Boot
RUN apk add --no-cache openjdk17-jre

WORKDIR /app

# Copy Spring Boot JAR
COPY --from=spring-build /app/target/resource-server-0.0.1-SNAPSHOT.jar app.jar

# Copy Angular build into Nginx root
COPY --from=angular-build /app/dist/webapp/browser /usr/share/nginx/html/

# Copy nginx config (use the default location)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy entrypoint
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Environment variables
ENV ISSUER=http://auth-01.cnam.tn/ \
    ISSUER_JWKS_URI=http://auth-01.cnam.tn/oauth2/jwks \
    CLIENT_ID=E-CNAM-PRES-ID \
    REDIRECT_URI=http://10.1.10.32:4300

EXPOSE 80 8181

CMD ["/entrypoint.sh"]
