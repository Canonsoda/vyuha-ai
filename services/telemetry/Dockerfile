FROM golang:1.26.3-alpine AS builder
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags="-s -w" -o /out/vyuha-telemetry .

FROM alpine:3.23
RUN addgroup -S vyuha && adduser -S -G vyuha vyuha
COPY --from=builder /out/vyuha-telemetry /usr/local/bin/vyuha-telemetry
USER vyuha
EXPOSE 9091 9090
ENTRYPOINT ["vyuha-telemetry"]
