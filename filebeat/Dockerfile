FROM docker.elastic.co/beats/filebeat-oss:7.15.0

# Copy configuration
COPY filebeat.yml /usr/share/filebeat/filebeat.yml

# Set permissions
USER root
RUN chmod go-w /usr/share/filebeat/filebeat.yml \
    && chown -R root:filebeat /usr/share/filebeat/

# Set working directory
WORKDIR /usr/share/filebeat
