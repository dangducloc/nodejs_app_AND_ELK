# FROM nginx:1.21.3-alpine #no firewall
FROM owasp/modsecurity-crs:3.3.4-nginx-alpine-202301110601@sha256:46c78b60dff1c3767782d147657ff1058f99b3e538eeb6149b1ccd76bf582a34

# COPY nginx.conf /etc/nginx/nginx.conf #no firewall
COPY default.conf /etc/nginx/templates/conf.d/default.conf.template

# Create SSL directory and copy certificates
RUN mkdir -p /etc/nginx/ssl /var/log/modsecurity
COPY ssl/cert.pem /etc/nginx/ssl/cert.pem
COPY ssl/key.pem /etc/nginx/ssl/key.pem

# Ensure correct permissions
RUN chmod -R 777 /etc/modsecurity.d/owasp-crs/rules 

# Expose HTTP and HTTPS ports
EXPOSE 80 443
