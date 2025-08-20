#include <WiFi.h>
#include <AsyncTCP.h>
#include <ESPAsyncWebServer.h>

const char* ssid = "*****";
const char* password = "*****";

AsyncWebServer server(80);
AsyncWebSocket ws("/ws");

void setup() {
  Serial.begin(115200);
  delay(100);
  Serial.println("ESP32 Touch Test");

  WiFi.begin(ssid, password);
  Serial.println("Connecting to WiFi...");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi connected!");
  Serial.print("IP address: ");
  Serial.println(WiFi.localIP());

  server.addHandler(&ws);
  server.begin();
}

void loop() {
  int touchValue = touchRead(4); // GPIO 4

  Serial.println(touchValue);

  if (touchValue < 40) {
    Serial.println("TOUCHED!");
    ws.textAll("HOME");
    delay(500); // Prevent spamming if held
  }

  delay(100);
}