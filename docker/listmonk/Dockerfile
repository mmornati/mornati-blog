# The weekly digest job: digest.py, run every hour by BusyBox crond (it decides itself when a digest is due).
FROM python:3.13-alpine
RUN apk add --no-cache tzdata
COPY digest.py /app/digest.py
RUN echo '15 * * * * python3 /app/digest.py > /proc/1/fd/1 2>&1' > /etc/crontabs/root
CMD ["crond", "-f", "-l", "8"]
