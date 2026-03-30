// switches a motor of a fan on and off depending on room temperature
const int sensorPin = A0;
const int motorPin = 8;

void setup()
{
    pinMode(motorPin, OUTPUT);
}

void loop()
{
    int sensorValue = analogRead(sensorPin);
    float voltage = sensorValue * 5.0 / 1024.0; // corrected variable name
    float temp = voltage * 100;                 // LM35-style conversion
    if (temp > 30)
        digitalWrite(motorPin, HIGH);
    else
        digitalWrite(motorPin, LOW);
}