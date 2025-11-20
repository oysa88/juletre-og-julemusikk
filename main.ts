input.onButtonPressed(Button.A, function () {
    // Frase 1
    music.playMelody("G4:6 A4:2 G4:4 E4:8 R:4 G4:6 A4:2 G4:4 E4:8 R:4", 120)
    // Frase 2
    music.playMelody("D5:7 R:1 D5:4 B4:7 R:1 B4:4 C5:7 R:1 C5:4 G4:8 R:4", 120)
    // Frase 3
    music.playMelody("A4:7 R:1 A4:4 C5:6 B4:2 A4:4 G4:6 A4:2 G4:4 E4:8 R:4", 120)
    // Frase 4
    music.playMelody("A4:7 R:1 A4:4 C5:6 B4:2 A4:4 G4:6 A4:2 G4:4 E4:8 R:4", 120)
    // Frase 5
    music.playMelody("D5:5 R:1 D5:1 R:1 D5:4 F5:4 D5:4 B4:4 C5:12 E5:8 R:4", 120)
    // Frase 6
    music.playMelody("C5:6 G4:2 E4:4 G4:6 F4:2 D4:4 C4:16", 120)
})
let lysvalg = 0
let farge = 0
let fargevalg = 0
let strip = neopixel.create(DigitalPin.P1, 10, NeoPixelMode.RGB)
strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Green))
strip.setPixelColor(1, neopixel.colors(NeoPixelColors.Red))
strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Red))
strip.setPixelColor(3, neopixel.colors(NeoPixelColors.Red))
strip.setPixelColor(4, neopixel.colors(NeoPixelColors.Green))
strip.setPixelColor(5, neopixel.colors(NeoPixelColors.Red))
strip.setPixelColor(6, neopixel.colors(NeoPixelColors.Red))
strip.setPixelColor(7, neopixel.colors(NeoPixelColors.Green))
strip.setPixelColor(8, neopixel.colors(NeoPixelColors.Red))
strip.setPixelColor(9, neopixel.colors(NeoPixelColors.Yellow))
strip.show()
basic.forever(function () {
    fargevalg = randint(0, 100)
    if (fargevalg >= 0 && fargevalg < 50) {
        farge = neopixel.colors(NeoPixelColors.Red)
    } else if (fargevalg >= 50 && fargevalg < 80) {
        farge = neopixel.colors(NeoPixelColors.Green)
    } else if (fargevalg >= 80) {
        farge = neopixel.colors(NeoPixelColors.Blue)
    }
    lysvalg = randint(0, 8)
    strip.setPixelColor(lysvalg, farge)
    strip.show()
    basic.pause(500)
})
