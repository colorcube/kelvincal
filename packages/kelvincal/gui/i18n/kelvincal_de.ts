<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="de_DE">
<context>
    <name>BatchDialog</name>
    <message>
        <source>Batch Calibration</source>
        <translation>Batch-Kalibrierung</translation>
    </message>
    <message>
        <source>Calibrate several targets on {display}</source>
        <translation>Mehrere Ziele auf {display} kalibrieren</translation>
    </message>
    <message>
        <source>The sensor is placed once; the targets then run one after another without any questions (contrast search once, then whitepoint, patches, profile and verification per target). Every profile is saved with its hardware settings. Afterwards the display returns to its previous state, ready to combine the profiles into presets.</source>
        <translation>Das Messgerät wird einmal angesetzt; danach laufen die Ziele ohne Rückfragen nacheinander (Kontrastsuche einmal, dann je Ziel Weißpunkt, Messfelder, Profil und Verifikation). Jedes Profil wird mit seinen Hardware-Einstellungen gespeichert. Anschließend kehrt der Monitor in seinen vorherigen Zustand zurück – bereit, die Profile zu Presets zusammenzustellen.</translation>
    </message>
    <message>
        <source>Target</source>
        <translation>Ziel</translation>
    </message>
    <message>
        <source>Luminance</source>
        <translation>Helligkeit</translation>
    </message>
    <message>
        <source>Whitepoint</source>
        <translation>Weißpunkt</translation>
    </message>
    <message>
        <source>Tone curve</source>
        <translation>Tonwertkurve</translation>
    </message>
    <message>
        <source>Patches</source>
        <translation>Felder</translation>
    </message>
    <message>
        <source>Duration</source>
        <translation>Dauer</translation>
    </message>
    <message>
        <source>{minutes} min</source>
        <translation>{minutes} min</translation>
    </message>
    <message>
        <source>Verify every profile (ΔE00, approx. {minutes} min each)</source>
        <translation>Jedes Profil verifizieren (ΔE00, je ca. {minutes} min)</translation>
    </message>
    <message>
        <source>Start Batch</source>
        <translation>Batch starten</translation>
    </message>
    <message>
        <source>{count} targets · approx. {hours} h {minutes} min in total</source>
        <translation>{count} Ziele · insgesamt ca. {hours} h {minutes} min</translation>
    </message>
    <message>
        <source>{ok} of {total} targets calibrated · {display}</source>
        <translation>{ok} von {total} Zielen kalibriert · {display}</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Weiß</translation>
    </message>
    <message>
        <source>DDC B/C/R/G/B</source>
        <translation>DDC H/K/R/G/B</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>Profil</translation>
    </message>
    <message>
        <source>The profiles are in the profile library; their hardware settings are stored next to them, so the inspector can switch the display to them.</source>
        <translation>Die Profile liegen in der Profilbibliothek; ihre Hardware-Einstellungen sind daneben gespeichert, sodass der Inspektor den Monitor darauf umschalten kann.</translation>
    </message>
    <message>
        <source>Open Profile Folder</source>
        <translation>Profilordner öffnen</translation>
    </message>
    <message>
        <source>Create Presets…</source>
        <translation>Presets erstellen…</translation>
    </message>
</context>
<context>
    <name>ContrastOptimizer</name>
    <message>
        <source>ΔL={delta_l:.2f} cd/m² &lt;= {limit:.2f} cd/m² (full clipping)</source>
        <translation>ΔL={delta_l:.2f} cd/m² &lt;= {limit:.2f} cd/m² (vollständiges Clipping)</translation>
    </message>
    <message>
        <source>Rel. step {gain:.2f}% &lt; {limit:.2f}% (highlight compression)</source>
        <translation>Rel. Stufe {gain:.2f} % &lt; {limit:.2f} % (Lichter-Kompression)</translation>
    </message>
    <message>
        <source>Δu&apos;v&apos;={delta_uv:.4f} &gt; {limit:.4f} (single-channel R/G/B clipping)</source>
        <translation>Δu&apos;v&apos;={delta_uv:.4f} &gt; {limit:.4f} (Clipping eines R/G/B-Kanals)</translation>
    </message>
    <message>
        <source>OK (no clipping)</source>
        <translation>OK (kein Clipping)</translation>
    </message>
</context>
<context>
    <name>Controller</name>
    <message>
        <source>Phase 1a: binary contrast search on {display_label} [{min_contrast}..{max_contrast}]...</source>
        <translation>Phase 1a: Kontrast-Binärsuche auf {display_label} [{min_contrast}..{max_contrast}]...</translation>
    </message>
    <message>
        <source>✓ Optimal contrast: {optimal_contrast}% ({peak_luminance_cdm2:.1f} cd/m²)</source>
        <translation>✓ Optimaler Kontrast: {optimal_contrast}% ({peak_luminance_cdm2:.1f} cd/m²)</translation>
    </message>
    <message>
        <source>Phase 1b: whitepoint (x={x:.4f}, y={y:.4f}) &amp; luminance regulation ({target_luminance:.0f} cd/m²)...</source>
        <translation>Phase 1b: Weißpunkt- (x={x:.4f}, y={y:.4f}) &amp; Helligkeitsregelung ({target_luminance:.0f} cd/m²)...</translation>
    </message>
    <message>
        <source>✓ Whitepoint regulated: brightness {brightness}%, RGB ({red_gain}, {green_gain}, {blue_gain}), {Y:.1f} cd/m², {cct_kelvin:.0f} K</source>
        <translation>✓ Weißpunkt eingeregelt: Helligkeit {brightness}%, RGB ({red_gain}, {green_gain}, {blue_gain}), {Y:.1f} cd/m², {cct_kelvin:.0f} K</translation>
    </message>
    <message>
        <source>{connector} has no DDC/CI (I²C) bus; hardware phases are unavailable.</source>
        <translation>{connector} hat keinen DDC/CI-(I²C-)Bus; Hardware-Phasen sind nicht verfügbar.</translation>
    </message>
    <message>
        <source>Place the sensor in the centre of the crosshair</source>
        <translation>Sensor mittig auf das Fadenkreuz legen</translation>
    </message>
    <message>
        <source>ColorGuard active</source>
        <translation>ColorGuard aktiv</translation>
    </message>
    <message>
        <source>Allow ~30 min display warm-up for best accuracy</source>
        <translation>Für beste Genauigkeit den Monitor ca. 30 min warmlaufen lassen</translation>
    </message>
    <message>
        <source>Sensor calibration failed – close the protective cap tightly (no light) and press Space to retry</source>
        <translation>Sensorkalibrierung fehlgeschlagen – Schutzkappe dicht schließen (kein Lichteinfall) und mit Leertaste erneut versuchen</translation>
    </message>
    <message>
        <source>Calibrate the sensor: close its protective cap (or place it on its calibration tile), then press Space</source>
        <translation>Sensor kalibrieren: Schutzkappe schließen (bzw. auf die Kalibrierkachel setzen) und Leertaste drücken</translation>
    </message>
    <message>
        <source>Calibrating sensor …</source>
        <translation>Kalibriere Sensor …</translation>
    </message>
    <message>
        <source>Remove the cap, place the sensor in the centre of the crosshair, then press Space</source>
        <translation>Kappe abnehmen, Sensor mittig auf das Fadenkreuz legen und Leertaste drücken</translation>
    </message>
    <message>
        <source>Original DDC values restored.</source>
        <translation>Ursprüngliche DDC-Werte wiederhergestellt.</translation>
    </message>
    <message>
        <source>Could not restore DDC values: {exc}</source>
        <translation>DDC-Werte konnten nicht wiederhergestellt werden: {exc}</translation>
    </message>
    <message>
        <source>Compositor brightness of {connector} set to {brightness} % (= DDC).</source>
        <translation>Compositor-Helligkeit von {connector} auf {brightness} % gesetzt (= DDC).</translation>
    </message>
    <message>
        <source>Could not set the compositor brightness: {exc}</source>
        <translation>Compositor-Helligkeit konnte nicht gesetzt werden: {exc}</translation>
    </message>
    <message>
        <source>⚠ Phase 1a: every tested contrast clipped; falling back to minimum contrast {optimal_contrast}%.</source>
        <translation>⚠ Phase 1a: jeder getestete Kontrast zeigte Clipping; Rückfall auf Minimalkontrast {optimal_contrast} %.</translation>
    </message>
    <message>
        <source>hardware control range exhausted</source>
        <translation>Hardware-Regelbereich ausgeschöpft</translation>
    </message>
    <message>
        <source>maximum iterations reached before full convergence</source>
        <translation>maximale Iterationen vor vollständiger Konvergenz erreicht</translation>
    </message>
    <message>
        <source>⚠ Phase 1b: target not fully reached (measured {Y:.1f} cd/m² vs. {target:.0f} cd/m², Δu&apos;v&apos;={duv:.4f}) – {reason}.</source>
        <translation>⚠ Phase 1b: Ziel nicht vollständig erreicht (gemessen {Y:.1f} cd/m² statt {target:.0f} cd/m², Δu&apos;v&apos;={duv:.4f}) – {reason}.</translation>
    </message>
    <message>
        <source>✓ Phase 1c: no clipping with the final settings (contrast {contrast}, brightness {brightness}, RGB {r}/{g}/{b}).</source>
        <translation>✓ Phase 1c: kein Clipping mit den endgültigen Werten (Kontrast {contrast}, Helligkeit {brightness}, RGB {r}/{g}/{b}).</translation>
    </message>
    <message>
        <source>⚠ Phase 1c: clipping at contrast {contrast} ({reason}); cannot lower further.</source>
        <translation>⚠ Phase 1c: Clipping bei Kontrast {contrast} ({reason}); weiter absenken ist nicht möglich.</translation>
    </message>
    <message>
        <source>Phase 1c: clipping at contrast {contrast} ({reason}) – lowering to {lowered} and re-regulating whitepoint/luminance.</source>
        <translation>Phase 1c: Clipping bei Kontrast {contrast} ({reason}) – senke auf {lowered} und regle Weißpunkt/Helligkeit nach.</translation>
    </message>
    <message>
        <source>⚠ Phase 1c: still clipping after {n} corrections.</source>
        <translation>⚠ Phase 1c: nach {n} Korrekturen weiterhin Clipping.</translation>
    </message>
    <message>
        <source>⚠ DDC readback {actual} differs from written {expected} (check monitor OSD color mode).</source>
        <translation>⚠ Zurückgelesene DDC-Werte {actual} weichen von den geschriebenen {expected} ab (Farbmodus im Monitor-OSD prüfen).</translation>
    </message>
    <message>
        <source>⚠ Could not verify DDC readback: {exc}</source>
        <translation>⚠ DDC-Rückleseprüfung fehlgeschlagen: {exc}</translation>
    </message>
    <message>
        <source>Measurement file contains {count} invalid (NaN/non-numeric) sensor reading(s). Make sure the sensor&apos;s dark calibration was performed with the cap closed and the sensor was placed properly on the screen.</source>
        <translation>Messdatei enthält {count} ungültige (NaN/nicht-numerische) Sensormesswert(e). Bitte sicherstellen, dass die Dunkelkalibrierung mit geschlossener Schutzkappe durchgeführt wurde und der Sensor sauber auf dem Bildschirm auflag.</translation>
    </message>
    <message>
        <source>Measurement file contains no valid patches.</source>
        <translation>Messdatei enthält keine gültigen Messfelder.</translation>
    </message>
    <message>
        <source>Re-measuring {count} isolated outlier(s) automatically once …</source>
        <translation>Messe {count} vereinzelte(n) Ausreißer automatisch einmal nach …</translation>
    </message>
    <message>
        <source>⚠ Automatic re-measure failed: {exc}</source>
        <translation>⚠ Automatisches Nachmessen fehlgeschlagen: {exc}</translation>
    </message>
    <message>
        <source>Re-measured patches are plausible now.</source>
        <translation>Nachgemessene Felder sind jetzt plausibel.</translation>
    </message>
    <message>
        <source>Plausibility check: {count} of {total} patches deviate (ΔE00 &gt; {threshold}).</source>
        <translation>Plausibilitätsprüfung: {count} von {total} Feldern weichen ab (ΔE00 &gt; {threshold}).</translation>
    </message>
    <message>
        <source>Automatic re-measure improved the result, but {count} patch(es) still deviate.</source>
        <translation>Automatisches Nachmessen hat das Ergebnis verbessert, aber {count} Feld(er) weichen noch ab.</translation>
    </message>
    <message>
        <source>Automatic re-measure did not improve the result; keeping original values.</source>
        <translation>Automatisches Nachmessen brachte keine Verbesserung; ursprüngliche Werte werden beibehalten.</translation>
    </message>
    <message>
        <source>Outliers kept; computing the profile anyway.</source>
        <translation>Ausreißer übernommen; Profil wird trotzdem berechnet.</translation>
    </message>
    <message>
        <source>Patches still deviate after re-measuring; continuing.</source>
        <translation>Felder weichen nach dem Nachmessen weiterhin ab; es geht trotzdem weiter.</translation>
    </message>
    <message>
        <source>Re-measuring patch {id} ({n}/{total})</source>
        <translation>Feld {id} wird nachgemessen ({n}/{total})</translation>
    </message>
    <message>
        <source>Phase 1s: interactive display adjustment on {display} (target {luminance:.0f} cd/m²) – adjust monitor and press Space to continue...</source>
        <translation>Phase 1s: Interaktive Monitoreinstellung auf {display} (Ziel {luminance:.0f} cd/m²) – Monitor einregeln und mit Leertaste fortfahren …</translation>
    </message>
    <message>
        <source>ℹ Phase 1s: regulating luminance to {luminance:.0f} cd/m² via dispcal (-b); adjusting hardware backlight first preserves contrast and tonal steps.</source>
        <translation>ℹ Phase 1s: Leuchtdichte wird über dispcal (-b) auf {luminance:.0f} cd/m² geregelt; die Hintergrundbeleuchtung zuerst am Monitor einzustellen erhält Kontrast und Tonwertstufen.</translation>
    </message>
    <message>
        <source>Phase 1s: software calibration (dispcal 1D curves, tone={tone}, γ={gamma:g}) on {display}...</source>
        <translation>Phase 1s: Software-Kalibrierung (dispcal 1D-Kurven, Tonwert={tone}, γ={gamma:g}) auf {display} …</translation>
    </message>
    <message>
        <source>Phase 1s · Software calibration {index}/{total}</source>
        <translation>Phase 1s · Software-Kalibrierung {index}/{total}</translation>
    </message>
    <message>
        <source>✓ Software calibration (1D curves) saved: {file}</source>
        <translation>✓ Software-Kalibrierung (1D-Kurven) gespeichert: {file}</translation>
    </message>
    <message>
        <source>Phase 2 · Patch {index}/{total} ({percent} %)</source>
        <translation>Phase 2 · Feld {index}/{total} ({percent} %)</translation>
    </message>
    <message>
        <source>Diagnostics · {connector}</source>
        <translation>Diagnose · {connector}</translation>
    </message>
    <message>
        <source>Visual whitepoint · {connector}</source>
        <translation>Visueller Weißabgleich · {connector}</translation>
    </message>
    <message>
        <source>Calibrate the spectrometer: put it on its calibration tile (or cap it), then press Space</source>
        <translation>Spektralfotometer kalibrieren: auf die Kalibrierkachel setzen (bzw. Deckel aufsetzen), dann Leertaste drücken</translation>
    </message>
    <message>
        <source>Place the spectrometer in the centre of the crosshair, then press Space</source>
        <translation>Spektralfotometer mittig auf das Fadenkreuz setzen, dann Leertaste drücken</translation>
    </message>
    <message>
        <source>Spectral correction · Patch {index}/{total}</source>
        <translation>Spektralkorrektur · Feld {index}/{total}</translation>
    </message>
    <message>
        <source>Verification · {name} ({index}/{total})</source>
        <translation>Verifikation · {name} ({index}/{total})</translation>
    </message>
    <message>
        <source>Verification: mean ΔE00 {mean}, max ΔE00 {max} ({name}).</source>
        <translation>Verifikation: ΔE00 Ø {mean}, max {max} ({name}).</translation>
    </message>
    <message>
        <source>Batch {index}/{total}: {label}</source>
        <translation>Batch {index}/{total}: {label}</translation>
    </message>
    <message>
        <source>✓ Batch {index}/{total}: {label} → {file}</source>
        <translation>✓ Batch {index}/{total}: {label} → {file}</translation>
    </message>
    <message>
        <source>⚠ Batch {index}/{total}: {label} failed: {error}</source>
        <translation>⚠ Batch {index}/{total}: {label} fehlgeschlagen: {error}</translation>
    </message>
    <message>
        <source>ℹ Compositor software dimming ({pct} %) on {connector} temporarily set to 100 % for measurement.</source>
        <translation>ℹ Software-Dimmung des Compositors ({pct} %) auf {connector} für die Messung vorübergehend auf 100 % gesetzt.</translation>
    </message>
    <message>
        <source>ℹ Restored compositor software dimming to {pct} % on {connector} (active luminance is lower than the 100 % profile measurement).</source>
        <translation>ℹ Software-Dimmung des Compositors auf {connector} wieder auf {pct} % gestellt (aktive Leuchtdichte liegt unter der 100-%-Profilmessung).</translation>
    </message>
</context>
<context>
    <name>Corrections</name>
    <message>
        <source>Standard white LED (W-LED)</source>
        <translation>Standard-Weiß-LED (W-LED)</translation>
    </message>
    <message>
        <source>Wide-gamut LED / PFS (KSF) phosphor</source>
        <translation>Wide-Gamut-LED / PFS-(KSF-)Phosphor</translation>
    </message>
    <message>
        <source>GB-r-LED</source>
        <translation>GB-r-LED</translation>
    </message>
    <message>
        <source>RGB LED</source>
        <translation>RGB-LED</translation>
    </message>
    <message>
        <source>Quantum dot (QD)</source>
        <translation>Quantum Dot (QD)</translation>
    </message>
    <message>
        <source>OLED</source>
        <translation>OLED</translation>
    </message>
    <message>
        <source>CCFL</source>
        <translation>CCFL</translation>
    </message>
    <message>
        <source>Spectral correction</source>
        <translation>Spektralkorrektur</translation>
    </message>
    <message>
        <source>Colorimeter correction for the backlight of this display (.ccss for a technology, .ccmx for a display/instrument pair). Without a file the instrument uses its built-in calibration.</source>
        <translation>Colorimeter-Korrektur für die Hintergrundbeleuchtung dieses Monitors (.ccss für eine Technologie, .ccmx für ein Paar aus Monitor und Messgerät). Ohne Datei misst das Gerät mit seiner eingebauten Kalibrierung.</translation>
    </message>
    <message>
        <source>Import…</source>
        <translation>Importieren…</translation>
    </message>
    <message>
        <source>Built-in measurement mode of the colorimeter (spotread/dispread -y), e.g. for displays with or without refresh (CRT, plasma, some LED backlights).</source>
        <translation>Eingebauter Messmodus des Colorimeters (spotread/dispread -y), z. B. für Bildschirme mit oder ohne Refresh (Röhre, Plasma, manche LED-Hintergrundbeleuchtungen).</translation>
    </message>
    <message>
        <source>None (built-in calibration)</source>
        <translation>Keine (eingebaute Kalibrierung)</translation>
    </message>
    <message>
        <source>No correction files installed. Import a .ccss/.ccmx file, or install the manufacturer&apos;s corrections with ArgyllCMS “oeminst”.</source>
        <translation>Keine Korrekturdateien installiert. Eine .ccss/.ccmx-Datei importieren oder die Korrekturen des Herstellers mit ArgyllCMS „oeminst“ installieren.</translation>
    </message>
    <message>
        <source>The instrument takes its calibration and refresh mode from the correction file.</source>
        <translation>Das Messgerät übernimmt Kalibrierung und Refresh-Modus aus der Korrekturdatei.</translation>
    </message>
    <message>
        <source>Measure Own…</source>
        <translation>Eigene messen…</translation>
    </message>
    <message>
        <source>general ({maker})</source>
        <translation>allgemein ({maker})</translation>
    </message>
    <message>
        <source>general</source>
        <translation>allgemein</translation>
    </message>
    <message>
        <source>Measurement mode</source>
        <translation>Messmodus</translation>
    </message>
    <message>
        <source>Colorimetric observer</source>
        <translation>Farbmetrischer Beobachter</translation>
    </message>
    <message>
        <source>Colorimetric observer (-Q) passed to spotread, dispread and dispcal. Observers other than CIE 1931 2° require spectral data (.ccss file or spectrometer).</source>
        <translation>Farbmetrischer Beobachter (-Q) für spotread, dispread und dispcal. Andere Beobachter als CIE 1931 2° erfordern Spektraldaten (.ccss-Datei oder Spektrometer).</translation>
    </message>
    <message>
        <source>{name} measures the spectrum itself and needs no correction.</source>
        <translation>{name} misst das Spektrum selbst und braucht keine Korrektur.</translation>
    </message>
    <message>
        <source>{name} cannot use spectral samples (.ccss); only correction matrices (.ccmx) made for this instrument are listed.</source>
        <translation>{name} kann keine Spektraldaten (.ccss) verwenden; aufgeführt sind nur Korrekturmatrizen (.ccmx) für dieses Messgerät.</translation>
    </message>
    <message>
        <source>Observers other than CIE 1931 2° require spectral data (.ccss file or spectrometer).</source>
        <translation>Andere Beobachter als CIE 1931 2° erfordern Spektraldaten (.ccss-Datei oder Spektrometer).</translation>
    </message>
    <message>
        <source>CIE 1931 2° (Standard)</source>
        <translation>CIE 1931 2° (Standard)</translation>
    </message>
    <message>
        <source>CIE 2015 2° (recommended for Wide-Gamut / OLED)</source>
        <translation>CIE 2015 2° (empfohlen für Wide-Gamut / OLED)</translation>
    </message>
    <message>
        <source>Measures white, red, green and blue of this display with {name} and creates a .ccss correction for the colorimeter (about 2 minutes).</source>
        <translation>Misst Weiß, Rot, Grün und Blau dieses Monitors mit {name} und erzeugt daraus eine .ccss-Korrektur für das Colorimeter (etwa 2 Minuten).</translation>
    </message>
    <message>
        <source>Needs a spectrometer (e.g. i1 Pro, ColorMunki); connect it and press F5.</source>
        <translation>Benötigt ein Spektralfotometer (z. B. i1 Pro, ColorMunki); anschließen und F5 drücken.</translation>
    </message>
    <message>
        <source>Import Correction</source>
        <translation>Korrektur importieren</translation>
    </message>
    <message>
        <source>Colorimeter corrections (*.ccss *.ccmx)</source>
        <translation>Colorimeter-Korrekturen (*.ccss *.ccmx)</translation>
    </message>
</context>
<context>
    <name>Errors</name>
    <message>
        <source>{name} is not a .ccss/.ccmx file (starts with &apos;{start}&apos;).</source>
        <translation>{name} ist keine .ccss/.ccmx-Datei (beginnt mit „{start}“).</translation>
    </message>
    <message>
        <source>{path} is not an ICC profile.</source>
        <translation>{path} ist kein ICC-Profil.</translation>
    </message>
    <message>
        <source>ArgyllCMS tool &apos;{tool}&apos; was not found in PATH.</source>
        <translation>Das ArgyllCMS-Programm „{tool}“ wurde nicht im PATH gefunden.</translation>
    </message>
    <message>
        <source>{tool} failed (exit code {code}):
{output}</source>
        <translation>{tool} ist fehlgeschlagen (Exit-Code {code}):
{output}</translation>
    </message>
    <message>
        <source>The ICC profile was not created at {path}.</source>
        <translation>Das ICC-Profil wurde nicht unter {path} erzeugt.</translation>
    </message>
    <message>
        <source>spotread ended before it was ready (is the sensor connected?). Output:
{output}</source>
        <translation>spotread wurde beendet, bevor es bereit war (ist der Sensor angeschlossen?). Ausgabe:
{output}</translation>
    </message>
    <message>
        <source>spotread did not get ready within {seconds} s (sensor not responding?). Output:
{output}</source>
        <translation>spotread war nach {seconds} s nicht bereit (Sensor reagiert nicht?). Ausgabe:
{output}</translation>
    </message>
    <message>
        <source>spotread ended during the measurement (sensor unplugged?). Output:
{output}</source>
        <translation>spotread wurde während der Messung beendet (Sensor abgezogen?). Ausgabe:
{output}</translation>
    </message>
    <message>
        <source>Could not read a measurement from spotread (is the sensor connected?). Output:
{output}</source>
        <translation>spotread hat keinen Messwert geliefert (ist das Messgerät angeschlossen?). Ausgabe:
{output}</translation>
    </message>
    <message>
        <source>kscreen-doctor was not found in PATH (package: kscreen).</source>
        <translation>kscreen-doctor wurde nicht im PATH gefunden (Paket: kscreen).</translation>
    </message>
    <message>
        <source>No access to the Wayland socket ($XDG_RUNTIME_DIR/$WAYLAND_DISPLAY). kscreen-doctor must be executed inside an active Wayland session.</source>
        <translation>Kein Zugriff auf den Wayland-Socket ($XDG_RUNTIME_DIR/$WAYLAND_DISPLAY). kscreen-doctor muss in einer aktiven Wayland-Sitzung laufen.</translation>
    </message>
    <message>
        <source>GNOME/Mutter is not supported yet; colour profiles can only be switched under KDE Plasma.</source>
        <translation>GNOME/Mutter wird noch nicht unterstützt; Farbprofile lassen sich nur unter KDE Plasma umschalten.</translation>
    </message>
    <message>
        <source>Preset &apos;{name}&apos; was not found in {path}.</source>
        <translation>Preset „{name}“ wurde in {path} nicht gefunden.</translation>
    </message>
    <message>
        <source>Preset &apos;{name}&apos; was not found.</source>
        <translation>Preset „{name}“ wurde nicht gefunden.</translation>
    </message>
    <message>
        <source>Preset name &apos;{name}&apos; is empty or already used.</source>
        <translation>Der Preset-Name „{name}“ ist leer oder schon vergeben.</translation>
    </message>
    <message>
        <source>dispcal did not create the expected calibration file: {path}</source>
        <translation>dispcal hat die erwartete Kalibrierungsdatei nicht erzeugt: {path}</translation>
    </message>
</context>
<context>
    <name>ExpertPage</name>
    <message>
        <source>Parameters</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>Calibration</source>
        <translation>Kalibrierung</translation>
    </message>
    <message>
        <source>Target template</source>
        <translation>Ziel-Vorlage</translation>
    </message>
    <message>
        <source>Hardware (DDC/CI)</source>
        <translation>Hardware (DDC/CI)</translation>
    </message>
    <message>
        <source>Software (vcgt)</source>
        <translation>Software (vcgt)</translation>
    </message>
    <message>
        <source>Profile Only</source>
        <translation>Nur profilieren</translation>
    </message>
    <message>
        <source>Workflow (Run All Phases)</source>
        <translation type="vanished">Workflow (Alle Phasen starten)</translation>
    </message>
    <message>
        <source>Target luminance</source>
        <translation>Ziel-Luminanz</translation>
    </message>
    <message>
        <source>Whitepoint</source>
        <translation>Weißpunkt</translation>
    </message>
    <message>
        <source>Reference curve for the profile check. Calibration curves are not generated yet.</source>
        <translation type="vanished">Referenzkurve für die Profilprüfung. Kalibrierkurven werden noch nicht erzeugt.</translation>
    </message>
    <message>
        <source>Target tone curve for software calibration (dispcal) and reference curve for the profile check.</source>
        <translation type="vanished">Ziel-Tonwertkurve für die Software-Kalibrierung (dispcal) und Referenzkurve für die Profilprüfung.</translation>
    </message>
    <message>
        <source>Workflow</source>
        <translation>Workflow</translation>
    </message>
    <message>
        <source>Target tone curve for software calibration and reference curve for the profile check.</source>
        <translation>Ziel-Tonwertkurve für die Software-Kalibrierung und Referenzkurve für die Profilprüfung.</translation>
    </message>
    <message>
        <source>Tone curve</source>
        <translation>Tonwertkurve</translation>
    </message>
    <message>
        <source>cLUT</source>
        <translation>cLUT</translation>
    </message>
    <message>
        <source>Shaper + Matrix</source>
        <translation>Shaper + Matrix</translation>
    </message>
    <message>
        <source>Matrix</source>
        <translation>Matrix</translation>
    </message>
    <message>
        <source>Most accurate, larger file</source>
        <translation>Am genauesten, größere Datei</translation>
    </message>
    <message>
        <source>Free-form curves, best for OLED/wide-gamut</source>
        <translation>Freie Kurven, am besten für OLED/breiten Farbraum</translation>
    </message>
    <message>
        <source>Gamma curves, for displays with clean power-law channels</source>
        <translation>Gammakurven, für Displays mit sauberen Potenzkanälen</translation>
    </message>
    <message>
        <source>Profile type</source>
        <translation>Profiltyp</translation>
    </message>
    <message>
        <source>Min </source>
        <translation>Min </translation>
    </message>
    <message>
        <source>Max </source>
        <translation>Max </translation>
    </message>
    <message>
        <source>Contrast search range</source>
        <translation>Kontrast-Suchbereich</translation>
    </message>
    <message>
        <source>ΔY ratio </source>
        <translation>ΔY-Anteil </translation>
    </message>
    <message>
        <source>Minimum share of the ideal luminance step between 248 and 255 (highlight compression).</source>
        <translation>Mindestanteil der idealen Helligkeitsstufe zwischen 248 und 255 (Lichter-Kompression).</translation>
    </message>
    <message>
        <source>Clipping thresholds</source>
        <translation>Schwellwerte</translation>
    </message>
    <message>
        <source>Fast · 79</source>
        <translation>Schnell · 79</translation>
    </message>
    <message>
        <source>Standard · 175</source>
        <translation>Standard · 175</translation>
    </message>
    <message>
        <source>High · 403</source>
        <translation>Hoch · 403</translation>
    </message>
    <message>
        <source>Custom</source>
        <translation>Frei</translation>
    </message>
    <message>
        <source>Patch count (targen)</source>
        <translation>Patch-Anzahl (targen)</translation>
    </message>
    <message>
        <source>3D-LUT quality</source>
        <translation>3D-LUT-Qualität</translation>
    </message>
    <message>
        <source>Phase 1s · Software calibration</source>
        <translation>Phase 1s · Software-Kalibrierung</translation>
    </message>
    <message>
        <source>Measure patches &amp; create ICC profile</source>
        <translation>Messfelder messen &amp; ICC-Profil erstellen</translation>
    </message>
    <message>
        <source>Test patch window</source>
        <translation type="vanished">Patch-Fenster testen</translation>
    </message>
    <message>
        <source>Check placement on the display</source>
        <translation type="vanished">Platzierung auf dem Monitor prüfen</translation>
    </message>
    <message>
        <source>Phase 1a · Contrast binary search</source>
        <translation>Phase 1a · Kontrast-Binärsuche</translation>
    </message>
    <message>
        <source>6–7 measurements · approx. 20 s</source>
        <translation>6–7 Messungen · ca. 20 s</translation>
    </message>
    <message>
        <source>Phase 1b · Whitepoint &amp; luminance</source>
        <translation>Phase 1b · Weißpunkt &amp; Helligkeit</translation>
    </message>
    <message>
        <source>RGB gains + backlight via DDC</source>
        <translation>RGB-Gains + Backlight per DDC</translation>
    </message>
    <message>
        <source>Phase 1s · Software (dispcal)</source>
        <translation type="vanished">Phase 1s · Software (dispcal)</translation>
    </message>
    <message>
        <source>Whitepoint &amp; tone curve via vcgt</source>
        <translation>Weißpunkt &amp; Tonwertkurve über vcgt</translation>
    </message>
    <message>
        <source>Phase 2+3 · Profiling</source>
        <translation>Phase 2+3 · Profilierung</translation>
    </message>
    <message>
        <source>DDC values stay unchanged</source>
        <translation>DDC-Werte bleiben unverändert</translation>
    </message>
    <message>
        <source>Run All Phases</source>
        <translation>Alle Phasen ausführen</translation>
    </message>
    <message>
        <source>approx. {minutes} min</source>
        <translation>ca. {minutes} Min.</translation>
    </message>
</context>
<context>
    <name>Inspector</name>
    <message>
        <source>Key {key}</source>
        <translation>Taste {key}</translation>
    </message>
    <message>
        <source>Profile Inspector – KelvinCal</source>
        <translation>Profil-Inspektor – KelvinCal</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>Profil</translation>
    </message>
    <message>
        <source>Verification</source>
        <translation>Verifikation</translation>
    </message>
    <message>
        <source>White Y max</source>
        <translation>Weiß Y max</translation>
    </message>
    <message>
        <source>Black Y min</source>
        <translation>Schwarz Y min</translation>
    </message>
    <message>
        <source>Contrast</source>
        <translation>Kontrast</translation>
    </message>
    <message>
        <source>Whitepoint (profile)</source>
        <translation>Weißpunkt (laut Profil)</translation>
    </message>
    <message>
        <source>Effective gamma</source>
        <translation>Gamma effektiv</translation>
    </message>
    <message>
        <source>Coverage (2D, u′v′)</source>
        <translation>Abdeckung (2D, u′v′)</translation>
    </message>
    <message>
        <source>Tone Curves</source>
        <translation>Tonwertkurven</translation>
    </message>
    <message>
        <source>Gamma γ(x)</source>
        <translation>Gamma γ(x)</translation>
    </message>
    <message>
        <source>Kink Magnifier Δ%</source>
        <translation>Knick-Lupe Δ%</translation>
    </message>
    <message>
        <source>Gamut</source>
        <translation>Farbraum</translation>
    </message>
    <message>
        <source>Red</source>
        <translation>Rot</translation>
    </message>
    <message>
        <source>Green</source>
        <translation>Grün</translation>
    </message>
    <message>
        <source>Blue</source>
        <translation>Blau</translation>
    </message>
    <message>
        <source>Measured points</source>
        <translation>Messpunkte</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Referenz</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>Monitor</translation>
    </message>
    <message>
        <source>Live preview on {connector}</source>
        <translation>Live-Vorschau auf {connector}</translation>
    </message>
    <message>
        <source>{source} · no ICC</source>
        <translation>{source} · ohne ICC</translation>
    </message>
    <message>
        <source>New profile</source>
        <translation>Neues Profil</translation>
    </message>
    <message>
        <source>Previous profile</source>
        <translation>Vorheriges Profil</translation>
    </message>
    <message>
        <source>This profile</source>
        <translation>Dieses Profil</translation>
    </message>
    <message>
        <source>Current profile</source>
        <translation>Aktuelles Profil</translation>
    </message>
    <message>
        <source>Uncalibrated</source>
        <translation>Unkalibriert</translation>
    </message>
    <message>
        <source>sRGB · no ICC</source>
        <translation>sRGB · ohne ICC</translation>
    </message>
    <message>
        <source>Switches the real desktop of {connector} for a visual comparison, e.g. of photos. The graphs always show the inspected profile.</source>
        <translation>Schaltet den echten Desktop von {connector} zum Sichtvergleich um, z. B. für Fotos. Die Graphen zeigen immer das geprüfte Profil.</translation>
    </message>
    <message>
        <source>1 and 3 with the display settings (DDC) of the profile, 2 with the previous ones.</source>
        <translation>1 und 3 mit den Monitoreinstellungen (DDC) des Profils, 2 mit den vorherigen.</translation>
    </message>
    <message>
        <source>Save</source>
        <translation>Speichern</translation>
    </message>
    <message>
        <source>Activate in KWin for {connector}</source>
        <translation>In KWin für {connector} aktivieren</translation>
    </message>
    <message>
        <source>Also update in preset</source>
        <translation>Zusätzlich im Preset aktualisieren</translation>
    </message>
    <message>
        <source>Only {connector} is overwritten: its current DDC values and this ICC profile. Other displays in the preset stay unchanged.</source>
        <translation>Nur {connector} wird überschrieben: aktuelle DDC-Werte und dieses ICC-Profil. Die anderen Monitore im Preset bleiben unverändert.</translation>
    </message>
    <message>
        <source>Save As…</source>
        <translation>Speichern unter…</translation>
    </message>
    <message>
        <source>Discard &amp;&amp; Restore Previous Profile</source>
        <translation>Verwerfen &amp;&amp; vorheriges Profil wiederherstellen</translation>
    </message>
    <message>
        <source>Open Another Profile…</source>
        <translation>Anderes Profil öffnen…</translation>
    </message>
    <message>
        <source>Close</source>
        <translation>Schließen</translation>
    </message>
    <message>
        <source>Verification (ΔE2000)</source>
        <translation>Verifikation (ΔE2000)</translation>
    </message>
    <message>
        <source>Reference transfer curve for 8-bit sRGB test patches (KWin 6 decodes untagged sRGB surfaces with γ 2.2; other compositors use piecewise IEC 61966-2-1 sRGB). Switching recalculates live.</source>
        <translation>Referenz-Übertragungskurve für 8-Bit-sRGB-Testfelder (KWin 6 dekodiert unprofilierte sRGB-Oberflächen mit γ 2,2; andere Compositoren nutzen stückweises IEC 61966-2-1 sRGB). Umschalten berechnet sofort neu.</translation>
    </message>
    <message>
        <source>BPC</source>
        <translation>Tiefenkompensation (BPC)</translation>
    </message>
    <message>
        <source>Black point compensation: scale expected shadow luminance to the display&apos;s measured black level (off = strict colorimetric reference; on = isolates finite panel contrast from profile errors).</source>
        <translation>Schwarzpunktkompensation (BPC): skaliert die erwartete Schattenleuchtdichte auf den gemessenen Schwarzwert des Monitors (aus = streng farbmetrische Referenz; ein = trennt endlichen Panelkontrast von Profilfehlern).</translation>
    </message>
    <message>
        <source>Measure Verification</source>
        <translation>Verifikation messen</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Abbrechen</translation>
    </message>
    <message>
        <source>Save Report…</source>
        <translation>Bericht speichern…</translation>
    </message>
    <message>
        <source>Mean ΔE00</source>
        <translation>ΔE00 Ø</translation>
    </message>
    <message>
        <source>Max ΔE00</source>
        <translation>ΔE00 max</translation>
    </message>
    <message>
        <source>Gray balance</source>
        <translation>Graubalance</translation>
    </message>
    <message>
        <source>Whitepoint (measured)</source>
        <translation>Weißpunkt (gemessen)</translation>
    </message>
    <message>
        <source>White / black</source>
        <translation>Weiß / Schwarz</translation>
    </message>
    <message>
        <source>Patch</source>
        <translation>Feld</translation>
    </message>
    <message>
        <source>Target / measured</source>
        <translation>Soll / Ist</translation>
    </message>
    <message>
        <source>Gray balance a*b*</source>
        <translation>Graubalance a*b*</translation>
    </message>
    <message>
        <source>Deviation of the gray patches from neutral; circles at 1.0 and 2.0.</source>
        <translation>Abweichung der Graufelder von neutral; Kreise bei 1,0 und 2,0.</translation>
    </message>
    <message>
        <source>Measuring needs the display this profile belongs to: open the inspector from the calibration or via the display (↗).</source>
        <translation>Zum Messen braucht der Inspektor den zugehörigen Monitor: nach der Kalibrierung oder über den Monitor (↗) öffnen.</translation>
    </message>
    <message>
        <source>Measures {count} sRGB test patches (ColorChecker, gray ramp, primaries) with the currently active profile – {profile}. Use the live preview to verify another state.</source>
        <translation>Misst {count} sRGB-Testfelder (ColorChecker, Graurampe, Grundfarben) mit dem gerade aktiven Profil – {profile}. Über die Live-Vorschau lässt sich auch ein anderer Zustand messen.</translation>
    </message>
    <message>
        <source>Measure Again</source>
        <translation>Erneut messen</translation>
    </message>
    <message>
        <source>Measured state: {state} · {time} · {eotf}</source>
        <translation>Gemessener Zustand: {state} · {time} · {eotf}</translation>
    </message>
    <message>
        <source>Measured state: {state} · {time}</source>
        <translation type="vanished">Gemessener Zustand: {state} · {time}</translation>
    </message>
    <message>
        <source>recommended ≤ {r}, nominal ≤ {n}</source>
        <translation>empfohlen ≤ {r}, nominal ≤ {n}</translation>
    </message>
    <message>
        <source>max Δa*b* of the grays</source>
        <translation>max. Δa*b* der Graufelder</translation>
    </message>
    <message>
        <source>Δu′v′ {duv} to target</source>
        <translation>Δu′v′ {duv} zum Ziel</translation>
    </message>
    <message>
        <source>Profile does not match the current display state?</source>
        <translation>Profil passt nicht zum aktuellen Monitorzustand?</translation>
    </message>
    <message>
        <source>Verification outside the recommended range.</source>
        <translation>Verifikation außerhalb des empfohlenen Bereichs.</translation>
    </message>
    <message>
        <source>Save Verification Report</source>
        <translation>Verifikationsbericht speichern</translation>
    </message>
    <message>
        <source>HTML files (*.html)</source>
        <translation>HTML-Dateien (*.html)</translation>
    </message>
    <message>
        <source>New profile for {connector}</source>
        <translation>Neues Profil für {connector}</translation>
    </message>
    <message>
        <source>{count} patches</source>
        <translation>{count} Felder</translation>
    </message>
    <message>
        <source>Target {value}</source>
        <translation>Ziel {value}</translation>
    </message>
    <message>
        <source>measured</source>
        <translation>gemessen</translation>
    </message>
    <message>
        <source>static</source>
        <translation>statisch</translation>
    </message>
    <message>
        <source>Δu′v′ {value} to {ref}</source>
        <translation>Δu′v′ {value} zu {ref}</translation>
    </message>
    <message>
        <source>&lt;b&gt;Kink check: no findings.&lt;/b&gt; Curves are smooth and monotonic, gray balance is continuous.</source>
        <translation>&lt;b&gt;Knick-Check: keine Auffälligkeiten.&lt;/b&gt; Kurven stetig und monoton, Graubalance stetig.</translation>
    </message>
    <message>
        <source>(+{count} more)</source>
        <translation>(+{count} weitere)</translation>
    </message>
    <message>
        <source>&lt;b&gt;Kink check: {count} finding(s).&lt;/b&gt; {details}</source>
        <translation>&lt;b&gt;Knick-Check: {count} Auffälligkeit(en).&lt;/b&gt; {details}</translation>
    </message>
    <message>
        <source>Target line</source>
        <translation>Ziellinie</translation>
    </message>
    <message>
        <source>Move the mouse over the graph for live values</source>
        <translation>Maus über den Graphen bewegen für Live-Werte</translation>
    </message>
    <message>
        <source>Source rTRC/gTRC/bTRC</source>
        <translation>Quelle rTRC/gTRC/bTRC</translation>
    </message>
    <message>
        <source>Preview Switch Error</source>
        <translation>Fehler beim Umschalten der Vorschau</translation>
    </message>
    <message>
        <source>Setting display hardware (DDC/CI)…</source>
        <translation>Monitor-Hardware wird gesetzt (DDC/CI)…</translation>
    </message>
    <message>
        <source>Hardware now: brightness {b} · contrast {c} · RGB {r}/{g}/{bl}</source>
        <translation>Hardware jetzt: Helligkeit {b} · Kontrast {c} · RGB {r}/{g}/{bl}</translation>
    </message>
    <message>
        <source>uncalibrated (sRGB, no ICC)</source>
        <translation>unkalibriert (sRGB, ohne ICC)</translation>
    </message>
    <message>
        <source>Save &amp;&amp; Activate</source>
        <translation>Speichern &amp;&amp; Aktivieren</translation>
    </message>
    <message>
        <source>Save ICC Profile As</source>
        <translation>ICC-Profil speichern unter</translation>
    </message>
    <message>
        <source>ICC Profiles (*.icc *.icm)</source>
        <translation>ICC-Profile (*.icc *.icm)</translation>
    </message>
    <message>
        <source>Open ICC Profile</source>
        <translation>ICC-Profil öffnen</translation>
    </message>
    <message>
        <source>Profile Load Error</source>
        <translation>Fehler beim Laden des Profils</translation>
    </message>
    <message>
        <source>Signal %</source>
        <translation>Signal %</translation>
    </message>
    <message>
        <source>The profile contains no TRC curves.</source>
        <translation>Das Profil enthält keine TRC-Kurven.</translation>
    </message>
    <message>
        <source>Signal {value} %</source>
        <translation>Signal {value} %</translation>
    </message>
    <message>
        <source>Ideal {value}</source>
        <translation>Ideal {value}</translation>
    </message>
</context>
<context>
    <name>LogPanel</name>
    <message>
        <source>Measurement &amp; Diagnostic Log</source>
        <translation>Mess- &amp; Diagnoseprotokoll</translation>
    </message>
    <message>
        <source>Copy</source>
        <translation>Kopieren</translation>
    </message>
    <message>
        <source>Export…</source>
        <translation>Exportieren…</translation>
    </message>
    <message>
        <source>Measurement and diagnostic log...</source>
        <translation>Mess- und Diagnoseprotokoll...</translation>
    </message>
    <message>
        <source>Export Log</source>
        <translation>Protokoll exportieren</translation>
    </message>
    <message>
        <source>Log files (*.log *.txt)</source>
        <translation>Protokolldateien (*.log *.txt)</translation>
    </message>
</context>
<context>
    <name>MainWindow</name>
    <message>
        <source>Test Patch Window</source>
        <translation>Patch-Fenster testen</translation>
    </message>
    <message>
        <source>Reading displays via DRM sysfs, ddcutil, and compositor...</source>
        <translation>Lese Monitore über DRM-sysfs, ddcutil und KWin aus...</translation>
    </message>
    <message>
        <source>Display Detection Error</source>
        <translation>Fehler bei der Monitorerkennung</translation>
    </message>
    <message>
        <source>Opening Wayland fullscreen patch window on {display_label}...</source>
        <translation>Öffne Wayland-Vollbild-Patchfenster auf {display_label}...</translation>
    </message>
    <message>
        <source>Contrast Optimizer Error</source>
        <translation>Fehler beim Kontrast-Optimizer</translation>
    </message>
    <message>
        <source>Whitepoint Optimizer Error</source>
        <translation>Fehler bei Weißpunkt-Regelung</translation>
    </message>
    <message>
        <source>Profiling Error</source>
        <translation>Fehler bei der Profilierung</translation>
    </message>
    <message>
        <source>Calibration Error</source>
        <translation>Fehler bei der Kalibrierung</translation>
    </message>
    <message>
        <source>Save Preset</source>
        <translation>Preset speichern</translation>
    </message>
    <message>
        <source>Name for the new/updated preset:</source>
        <translation>Name für das neue/aktualisierte Preset:</translation>
    </message>
    <message>
        <source>Preset Error</source>
        <translation>Preset-Fehler</translation>
    </message>
    <message>
        <source>Calibration running</source>
        <translation>Kalibrierung läuft</translation>
    </message>
    <message>
        <source>A measurement is still running. Cancel it and quit?</source>
        <translation>Eine Messung läuft noch. Abbrechen und beenden?</translation>
    </message>
    <message>
        <source>Displays detected: {count}</source>
        <translation>Erkannte Monitore: {count}</translation>
    </message>
    <message>
        <source>Cancelling...</source>
        <translation>Breche ab...</translation>
    </message>
    <message>
        <source>ICC profile discarded; previous profile restored.</source>
        <translation>ICC-Profil verworfen; vorheriges Profil wiederhergestellt.</translation>
    </message>
    <message>
        <source>Select ICC Profile to Inspect</source>
        <translation>Zu prüfendes ICC-Profil auswählen</translation>
    </message>
    <message>
        <source>Preset &apos;{name}&apos; saved.</source>
        <translation>Preset &apos;{name}&apos; gespeichert.</translation>
    </message>
    <message>
        <source>&amp;File</source>
        <translation>&amp;Datei</translation>
    </message>
    <message>
        <source>Open ICC Profile…</source>
        <translation>ICC-Profil öffnen…</translation>
    </message>
    <message>
        <source>Refresh Displays &amp;&amp; Sensor</source>
        <translation>Monitore &amp;&amp; Sensor aktualisieren</translation>
    </message>
    <message>
        <source>&amp;Quit</source>
        <translation>&amp;Beenden</translation>
    </message>
    <message>
        <source>&amp;View</source>
        <translation>&amp;Ansicht</translation>
    </message>
    <message>
        <source>Simple Mode</source>
        <translation>Einfacher Modus</translation>
    </message>
    <message>
        <source>Expert Mode</source>
        <translation>Expertenmodus</translation>
    </message>
    <message>
        <source>&amp;Calibration</source>
        <translation>&amp;Kalibrierung</translation>
    </message>
    <message>
        <source>Batch Calibration…</source>
        <translation type="vanished">Batch-Kalibrierung…</translation>
    </message>
    <message>
        <source>Visual Whitepoint Matching…</source>
        <translation>Visueller Weißabgleich …</translation>
    </message>
    <message>
        <source>Measure Own Correction…</source>
        <translation>Eigene Korrektur messen…</translation>
    </message>
    <message>
        <source>Cancel Measurement</source>
        <translation>Messung abbrechen</translation>
    </message>
    <message>
        <source>&amp;Settings</source>
        <translation>&amp;Einstellungen</translation>
    </message>
    <message>
        <source>&amp;Help</source>
        <translation>&amp;Hilfe</translation>
    </message>
    <message>
        <source>Check Setup…</source>
        <translation>Einrichtung prüfen …</translation>
    </message>
    <message>
        <source>About KelvinCal</source>
        <translation>Über KelvinCal</translation>
    </message>
    <message>
        <source>About Qt</source>
        <translation>Über Qt</translation>
    </message>
    <message>
        <source>Displays</source>
        <translation>Monitore</translation>
    </message>
    <message>
        <source>Presets</source>
        <translation>Presets</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Profile</translation>
    </message>
    <message>
        <source>Looking for sensor…</source>
        <translation>Suche Sensor…</translation>
    </message>
    <message>
        <source>Active preset</source>
        <translation>Aktives Preset</translation>
    </message>
    <message>
        <source>Simple</source>
        <translation>Einfach</translation>
    </message>
    <message>
        <source>Expert</source>
        <translation>Experte</translation>
    </message>
    <message>
        <source>Calibrate Display</source>
        <translation>Monitor kalibrieren</translation>
    </message>
    <message>
        <source>A measurement is running; presets cannot be switched now.</source>
        <translation>Eine Messung läuft; Presets lassen sich gerade nicht umschalten.</translation>
    </message>
    <message>
        <source>Preset &apos;{name}&apos; not found.</source>
        <translation>Preset &apos;{name}&apos; nicht gefunden.</translation>
    </message>
    <message>
        <source>ArgyllCMS was not found. Install it (package &quot;argyllcms&quot;) to measure.</source>
        <translation>ArgyllCMS wurde nicht gefunden. Zum Messen bitte installieren (Paket „argyllcms“).</translation>
    </message>
    <message>
        <source>No measuring instrument found. Connect the sensor and press F5.</source>
        <translation>Kein Messgerät gefunden. Sensor anschließen und F5 drücken.</translation>
    </message>
    <message>
        <source>ArgyllCMS not found</source>
        <translation>ArgyllCMS nicht gefunden</translation>
    </message>
    <message>
        <source>{sensor} ready · Argyll {version}</source>
        <translation>{sensor} bereit · Argyll {version}</translation>
    </message>
    <message>
        <source>No sensor connected · Argyll {version}</source>
        <translation>Kein Sensor angeschlossen · Argyll {version}</translation>
    </message>
    <message>
        <source>{compositor} · {count} outputs</source>
        <translation>{compositor} · {count} Ausgänge</translation>
    </message>
    <message>
        <source>– none –</source>
        <translation>– keines –</translation>
    </message>
    <message>
        <source>Preset &apos;{name}&apos; activated.</source>
        <translation>Preset &apos;{name}&apos; aktiviert.</translation>
    </message>
    <message>
        <source>Preset &apos;{name}&apos; could not be applied</source>
        <translation>Preset &apos;{name}&apos; konnte nicht angewendet werden</translation>
    </message>
    <message>
        <source>Presets from Calibrations</source>
        <translation>Presets aus Kalibrierungen</translation>
    </message>
    <message>
        <source>No calibrated profiles with stored hardware settings were found for the connected displays. Profiles get them when they are saved after a calibration with a target (simple mode, batch).</source>
        <translation>Für die angeschlossenen Monitore wurden keine kalibrierten Profile mit gespeicherten Hardware-Einstellungen gefunden. Profile erhalten sie, wenn sie nach einer Kalibrierung mit Zielvorgabe gespeichert werden (einfacher Modus, Batch).</translation>
    </message>
    <message>
        <source>Duplicate Preset</source>
        <translation>Preset duplizieren</translation>
    </message>
    <message>
        <source>Name of the copy:</source>
        <translation>Name der Kopie:</translation>
    </message>
    <message>
        <source>{name} (copy)</source>
        <translation>{name} (Kopie)</translation>
    </message>
    <message>
        <source>Rename Preset</source>
        <translation>Preset umbenennen</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>Neuer Name:</translation>
    </message>
    <message>
        <source>Delete Preset</source>
        <translation>Preset löschen</translation>
    </message>
    <message>
        <source>Delete preset &apos;{name}&apos;?</source>
        <translation>Preset „{name}“ löschen?</translation>
    </message>
    <message>
        <source>Screen locking, dimming and suspend are inhibited during the run.</source>
        <translation>Bildschirmsperre, Abdunkeln und Ruhezustand sind während des Laufs unterdrückt.</translation>
    </message>
    <message>
        <source>Spectral correction: {name}</source>
        <translation>Spektralkorrektur: {name}</translation>
    </message>
    <message>
        <source>none (instrument default)</source>
        <translation>keine (Gerätestandard)</translation>
    </message>
    <message>
        <source>Visual whitepoint offset: {offset}</source>
        <translation>Visueller Weißpunkt-Offset: {offset}</translation>
    </message>
    <message>
        <source>⚠ The offset was matched with a different spectral correction ({name}) and may no longer fit. Repeat the visual whitepoint matching.</source>
        <translation>⚠ Der Offset wurde mit einer anderen Spektralkorrektur ({name}) abgeglichen und passt vermutlich nicht mehr. Visuellen Weißabgleich wiederholen.</translation>
    </message>
    <message>
        <source>none</source>
        <translation>keine</translation>
    </message>
    <message>
        <source>KelvinCal: finished</source>
        <translation>KelvinCal: fertig</translation>
    </message>
    <message>
        <source>Cancelled by user.</source>
        <translation>Vom Benutzer abgebrochen.</translation>
    </message>
    <message>
        <source>Calibration</source>
        <translation>Kalibrierung</translation>
    </message>
    <message>
        <source>The cancelled measurement did not stop; ended {count} ArgyllCMS process(es).</source>
        <translation>Die abgebrochene Messung hielt nicht an; {count} ArgyllCMS-Prozess(e) beendet.</translation>
    </message>
    <message>
        <source>Paused after the current measurement.</source>
        <translation>Pausiert nach der laufenden Messung.</translation>
    </message>
    <message>
        <source>Resumed.</source>
        <translation>Fortgesetzt.</translation>
    </message>
    <message>
        <source>Batch Calibration</source>
        <translation>Batch-Kalibrierung</translation>
    </message>
    <message>
        <source>This display has no DDC/CI. Contrast, whitepoint and luminance cannot be set in hardware.</source>
        <translation>Dieser Monitor hat kein DDC/CI. Kontrast, Weißpunkt und Helligkeit lassen sich nicht in der Hardware einstellen.</translation>
    </message>
    <message>
        <source>Batch · {count} targets</source>
        <translation>Batch · {count} Ziele</translation>
    </message>
    <message>
        <source>Phase 1a</source>
        <translation>Phase 1a</translation>
    </message>
    <message>
        <source>Phase 1b</source>
        <translation>Phase 1b</translation>
    </message>
    <message>
        <source>Software Calibration Error</source>
        <translation>Fehler bei der Software-Kalibrierung</translation>
    </message>
    <message>
        <source>Phase 1s</source>
        <translation>Phase 1s</translation>
    </message>
    <message>
        <source>Phase 2+3</source>
        <translation>Phase 2+3</translation>
    </message>
    <message>
        <source>All phases</source>
        <translation>Alle Phasen</translation>
    </message>
    <message>
        <source>Measure Own Correction</source>
        <translation>Eigene Korrektur messen</translation>
    </message>
    <message>
        <source>{spectrometer} measures white, red, green and blue on {connector} (about 2 minutes). From the spectra KelvinCal creates a correction (.ccss) that makes the colorimeter read this display correctly, and assigns it to the display.

The patch window guides you: first the spectrometer calibrates (put it on its calibration tile or cap it), then place it on the screen; confirm each step with Space.</source>
        <translation>{spectrometer} misst Weiß, Rot, Grün und Blau auf {connector} (etwa 2 Minuten). Aus den Spektren erzeugt KelvinCal eine Korrektur (.ccss), mit der das Colorimeter diesen Monitor richtig misst, und ordnet sie dem Monitor zu.

Das Messfenster führt durch die Schritte: Zuerst kalibriert sich das Spektralfotometer (auf die Kalibrierkachel stellen bzw. Deckel aufsetzen), dann auf den Bildschirm setzen; jeden Schritt mit der Leertaste bestätigen.</translation>
    </message>
    <message>
        <source>✓ Own correction saved: {path}</source>
        <translation>✓ Eigene Korrektur gespeichert: {path}</translation>
    </message>
    <message>
        <source>The correction {name} is now assigned to {connector}; all measurements of this display use it. Recalibrate the display so that whitepoint and profile are measured with it.</source>
        <translation>Die Korrektur {name} ist jetzt {connector} zugeordnet; alle Messungen dieses Monitors verwenden sie. Kalibriere den Monitor neu, damit Weißpunkt und Profil damit gemessen werden.</translation>
    </message>
    <message>
        <source>Own correction ({spectrometer})</source>
        <translation>Eigene Korrektur ({spectrometer})</translation>
    </message>
    <message>
        <source>Visual Whitepoint Offset</source>
        <translation>Visueller Weißpunkt-Offset</translation>
    </message>
    <message>
        <source>{connector} has a visual whitepoint offset ({offset}) that was matched with a different spectral correction. With the new correction the instrument reads white differently, so the offset probably no longer fits.

Remove the offset? Afterwards, recalibrate and repeat the visual matching if needed.</source>
        <translation>{connector} hat einen visuellen Weißpunkt-Offset ({offset}), der mit einer anderen Spektralkorrektur abgeglichen wurde. Mit der neuen Korrektur misst das Messgerät Weiß anders, der Offset passt deshalb vermutlich nicht mehr.

Offset entfernen? Danach neu kalibrieren und den visuellen Abgleich bei Bedarf wiederholen.</translation>
    </message>
    <message>
        <source>Visual whitepoint offset of {connector} removed.</source>
        <translation>Visueller Weißpunkt-Offset von {connector} entfernt.</translation>
    </message>
    <message>
        <source>Visual whitepoint offset for {connector}: {offset}</source>
        <translation>Visueller Weißpunkt-Offset für {connector}: {offset}</translation>
    </message>
    <message>
        <source>Patch Window</source>
        <translation>Patch-Fenster</translation>
    </message>
    <message>
        <source>Test patch window</source>
        <translation>Patch-Fenster testen</translation>
    </message>
    <message>
        <source>Space / Esc</source>
        <translation>Leertaste / Esc</translation>
    </message>
    <message>
        <source>Close</source>
        <translation>Schließen</translation>
    </message>
    <message>
        <source>✓ ICC profile saved: {saved_profile_path}</source>
        <translation>✓ ICC-Profil gespeichert: {saved_profile_path}</translation>
    </message>
    <message>
        <source>Preview DDC on {connector}: set {set} → read back {read}</source>
        <translation>Vorschau-DDC an {connector}: gesetzt {set} → gelesen {read}</translation>
    </message>
    <message>
        <source>The display did not take over all DDC values (set {set}, read {read}).</source>
        <translation>Der Monitor hat nicht alle DDC-Werte übernommen (gesetzt {set}, gelesen {read}).</translation>
    </message>
    <message>
        <source>KelvinCal: verification finished</source>
        <translation>KelvinCal: Verifikation fertig</translation>
    </message>
    <message>
        <source>{display}: mean ΔE00 {mean}, max {max}</source>
        <translation>{display}: ΔE00 Ø {mean}, max {max}</translation>
    </message>
    <message>
        <source>Preset &apos;{preset}&apos; updated for {connector}.</source>
        <translation>Preset „{preset}“ für {connector} aktualisiert.</translation>
    </message>
    <message>
        <source>Preset &apos;{name}&apos; is active – applying the updated values.</source>
        <translation>Preset &apos;{name}&apos; ist aktiv – die aktualisierten Werte werden angewendet.</translation>
    </message>
    <message>
        <source>ICC Profiles (*.icc *.icm)</source>
        <translation>ICC-Profile (*.icc *.icm)</translation>
    </message>
    <message>
        <source>Profile Inspector Error</source>
        <translation>Fehler beim Profil-Inspektor</translation>
    </message>
    <message>
        <source>colour profile {profile}</source>
        <translation>Farbprofil {profile}</translation>
    </message>
    <message>
        <source>, brightness/contrast/RGB {values}</source>
        <translation>, Helligkeit/Kontrast/RGB {values}</translation>
    </message>
    <message>
        <source>Interrupted Measurement</source>
        <translation>Unterbrochene Messung</translation>
    </message>
    <message>
        <source>&lt;p&gt;A measurement did not end cleanly (KelvinCal was closed or crashed). The display may still show uncalibrated colours or measurement settings.&lt;/p&gt;&lt;p&gt;Restore the state from before the measurement?&lt;/p&gt;</source>
        <translation>&lt;p&gt;Eine Messung wurde nicht sauber beendet (KelvinCal wurde geschlossen oder ist abgestürzt). Der Monitor zeigt eventuell noch unkalibrierte Farben oder Mess-Einstellungen.&lt;/p&gt;&lt;p&gt;Den Zustand von vor der Messung wiederherstellen?&lt;/p&gt;</translation>
    </message>
    <message>
        <source>Restore</source>
        <translation>Wiederherstellen</translation>
    </message>
    <message>
        <source>Discard</source>
        <translation>Verwerfen</translation>
    </message>
    <message>
        <source>State from before the interrupted measurement restored: {displays}</source>
        <translation>Zustand von vor der unterbrochenen Messung wiederhergestellt: {displays}</translation>
    </message>
    <message>
        <source>HDR was on for {displays}. Turn it on again in System Settings → Display &amp; Monitor.</source>
        <translation>HDR war für {displays} eingeschaltet. Bitte in den Systemeinstellungen → Anzeige und Monitor wieder einschalten.</translation>
    </message>
    <message>
        <source>Setup Check</source>
        <translation>Einrichtungsprüfung</translation>
    </message>
    <message>
        <source>&lt;h3&gt;KelvinCal {version}&lt;/h3&gt;&lt;p&gt;Display calibration for KDE Plasma on Wayland: DDC/CI hardware adjustment, ArgyllCMS profiling and presets for all displays.&lt;/p&gt;&lt;p&gt;&lt;a href=&quot;{url}&quot;&gt;{url}&lt;/a&gt;&lt;/p&gt;&lt;p&gt;© René Fritz · License: GPL-3.0-or-later · Uses ArgyllCMS (AGPL) as external tools.&lt;/p&gt;</source>
        <translation>&lt;h3&gt;KelvinCal {version}&lt;/h3&gt;&lt;p&gt;Monitorkalibrierung für KDE Plasma unter Wayland: Hardware-Einstellung über DDC/CI, Profilierung mit ArgyllCMS und Presets für alle Monitore.&lt;/p&gt;&lt;p&gt;&lt;a href=&quot;{url}&quot;&gt;{url}&lt;/a&gt;&lt;/p&gt;&lt;p&gt;© René Fritz · Lizenz: GPL-3.0-or-later · Nutzt ArgyllCMS (AGPL) als externe Programme.&lt;/p&gt;</translation>
    </message>
</context>
<context>
    <name>MonitorsPage</name>
    <message>
        <source>{source} (uncalibrated)</source>
        <translation>{source} (unkalibriert)</translation>
    </message>
    <message>
        <source>DDC/CI</source>
        <translation>DDC/CI</translation>
    </message>
    <message>
        <source>no values</source>
        <translation>keine Werte</translation>
    </message>
    <message>
        <source>Brightness</source>
        <translation>Helligkeit</translation>
    </message>
    <message>
        <source>Contrast</source>
        <translation>Kontrast</translation>
    </message>
    <message>
        <source>RGB gain</source>
        <translation>RGB-Gain</translation>
    </message>
    <message>
        <source>Drift</source>
        <translation>Drift</translation>
    </message>
    <message>
        <source>Live DDC values differ from the active preset.</source>
        <translation>Die aktuellen DDC-Werte weichen vom aktiven Preset ab.</translation>
    </message>
    <message>
        <source>Unknown model</source>
        <translation>Unbekanntes Modell</translation>
    </message>
    <message>
        <source>no DDC/CI</source>
        <translation>kein DDC/CI</translation>
    </message>
    <message>
        <source>ICC active</source>
        <translation>ICC aktiv</translation>
    </message>
    <message>
        <source>Show profile</source>
        <translation>Profil anzeigen</translation>
    </message>
    <message>
        <source>Show or hide DDC values and colour state</source>
        <translation>DDC-Werte und Farbzustand ein- oder ausblenden</translation>
    </message>
    <message>
        <source>DDC/CI live</source>
        <translation>DDC/CI live</translation>
    </message>
    <message>
        <source>Red</source>
        <translation>Rot</translation>
    </message>
    <message>
        <source>Green</source>
        <translation>Grün</translation>
    </message>
    <message>
        <source>Blue</source>
        <translation>Blau</translation>
    </message>
    <message>
        <source>Recommended for {target}</source>
        <translation>Empfehlung für „{target}“</translation>
    </message>
    <message>
        <source>Recommended for the selected purpose</source>
        <translation>Empfehlung für den gewählten Einsatzzweck</translation>
    </message>
    <message>
        <source>Notebooks &amp; displays without DDC</source>
        <translation>Notebooks &amp; Monitore ohne DDC</translation>
    </message>
    <message>
        <source>Phase 1s iterative greyscale &amp; whitepoint calibration · Phase 2+3 ICC profile with embedded calibration curves.</source>
        <translation>Phase 1s iterative Graustufen- &amp; Weißpunktkalibrierung · Phase 2+3 ICC-Profil mit eingebetteten Kalibrierkurven.</translation>
    </message>
    <message>
        <source>Characterise actual state</source>
        <translation>Ist-Zustand charakterisieren</translation>
    </message>
    <message>
        <source>Software + Profile</source>
        <translation>Software + Profil</translation>
    </message>
    <message>
        <source>Place the sensor once in the centre. Software calibration and profile ({patches} patches) then run automatically, approx. {minutes} minutes.</source>
        <translation>Messgerät einmal mittig auflegen. Software-Kalibrierung und Profilierung ({patches} Messfelder) laufen anschließend automatisch durch, ca. {minutes} Minuten.</translation>
    </message>
    <message>
        <source>No DDC/CI: contrast, whitepoint and luminance cannot be set in hardware.</source>
        <translation type="vanished">Kein DDC/CI: Kontrast, Weißpunkt und Helligkeit lassen sich nicht in der Hardware einstellen.</translation>
    </message>
    <message>
        <source>Colour source</source>
        <translation>Farbquelle</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Modus</translation>
    </message>
    <message>
        <source>on</source>
        <translation>an</translation>
    </message>
    <message>
        <source>off</source>
        <translation>aus</translation>
    </message>
    <message>
        <source>{patches} patches · approx. {minutes} min</source>
        <translation type="vanished">{patches} Felder · ca. {minutes} min</translation>
    </message>
    <message>
        <source>The full calibration needs DDC/CI.</source>
        <translation>Die Komplett-Kalibrierung braucht DDC/CI.</translation>
    </message>
    <message>
        <source>Select display</source>
        <translation>Monitor wählen</translation>
    </message>
    <message>
        <source>Detecting displays…</source>
        <translation>Erkenne Monitore…</translation>
    </message>
    <message>
        <source>Spectral correction: {name} (can be changed in expert mode)</source>
        <translation>Spektralkorrektur: {name} (im Expertenmodus änderbar)</translation>
    </message>
    <message>
        <source>Purpose</source>
        <translation>Einsatzzweck</translation>
    </message>
    <message>
        <source>Calibration</source>
        <translation type="vanished">Kalibrierung</translation>
    </message>
    <message>
        <source>Start Full Calibration</source>
        <translation>Komplett-Kalibrierung starten</translation>
    </message>
    <message>
        <source>No displays detected.</source>
        <translation>Keine Monitore erkannt.</translation>
    </message>
    <message>
        <source>No DDC/CI: contrast, whitepoint and luminance cannot be set in hardware. Software calibration (vcgt) or profiling only can be used.</source>
        <translation>Kein DDC/CI: Kontrast, Weißpunkt und Leuchtdichte lassen sich nicht in der Hardware einstellen. Software-Kalibrierung (vcgt) oder reines Profilieren sind möglich.</translation>
    </message>
    <message>
        <source>Recommendation: {preset}</source>
        <translation type="vanished">Empfehlung: {preset}</translation>
    </message>
    <message>
        <source>{patches} patches</source>
        <translation>{patches} Messfelder</translation>
    </message>
    <message>
        <source>approx. {minutes} min</source>
        <translation>ca. {minutes} Min.</translation>
    </message>
    <message>
        <source>patches · approx. {minutes} min</source>
        <translation>Messfelder · ca. {minutes} Min.</translation>
    </message>
    <message>
        <source>Observer: {observer}</source>
        <translation>Beobachter: {observer}</translation>
    </message>
    <message>
        <source>Workflow</source>
        <translation>Workflow</translation>
    </message>
    <message>
        <source>Hardware Calibration + Profile</source>
        <translation>Hardware-Kalibrierung + Profil</translation>
    </message>
    <message>
        <source>DDC/CI · Default for external monitors</source>
        <translation>DDC/CI · Standard für externe Monitore</translation>
    </message>
    <message>
        <source>Phase 1a contrast · Phase 1b whitepoint &amp; luminance via DDC/CI · Phase 2+3 ICC profile. Best greyscale accuracy without 8-bit banding.</source>
        <translation>Phase 1a Kontrast · Phase 1b Weißpunkt &amp; Leuchtdichte per DDC/CI · Phase 2+3 ICC-Profil. Beste Graustufenpräzision ohne 8-Bit-Banding.</translation>
    </message>
    <message>
        <source>Software Calibration + Profile</source>
        <translation>Software-Kalibrierung + Profil</translation>
    </message>
    <message>
        <source>vcgt curves in profile · Notebooks &amp; displays without DDC</source>
        <translation type="vanished">vcgt-Kurven im Profil · Notebooks &amp; Monitore ohne DDC</translation>
    </message>
    <message>
        <source>Phase 1s iterative greyscale &amp; whitepoint calibration (dispcal) · Phase 2+3 ICC profile with embedded vcgt curves applied by KWin.</source>
        <translation type="vanished">Phase 1s iterative Graustufen- &amp; Weißpunktkalibrierung (dispcal) · Phase 2+3 ICC-Profil mit eingebetteten vcgt-Kurven für KWin.</translation>
    </message>
    <message>
        <source>Profile Only</source>
        <translation>Nur profilieren</translation>
    </message>
    <message>
        <source>Characterise actual state · Keep OSD / preset</source>
        <translation type="vanished">Ist-Zustand charakterisieren · OSD / Werkspreset behalten</translation>
    </message>
    <message>
        <source>Skips Phase 1. Display hardware and curves stay untouched; Phase 2+3 measures and builds an ICC profile of the current state.</source>
        <translation>Überspringt Phase 1. Monitor-Hardware und Kurven bleiben unverändert; Phase 2+3 vermisst den aktuellen Zustand und erstellt ein ICC-Profil.</translation>
    </message>
    <message>
        <source>Patch count</source>
        <translation>Messfeldanzahl</translation>
    </message>
    <message>
        <source>Several Targets…</source>
        <translation>Mehrere Ziele…</translation>
    </message>
    <message>
        <source>Batch: calibrate several targets one after another with the sensor placed once</source>
        <translation>Batch: mehrere Ziele nacheinander kalibrieren, Messgerät nur einmal ansetzen</translation>
    </message>
    <message>
        <source>Not available: display has no DDC/CI.</source>
        <translation>Nicht verfügbar: Monitor unterstützt kein DDC/CI.</translation>
    </message>
    <message>
        <source>&lt;b&gt;Slow sensor detected ({sensor}).&lt;/b&gt; Integration times on dark patches are longer; &lt;i&gt;Fast (79)&lt;/i&gt; or &lt;i&gt;Standard (175)&lt;/i&gt; is often sufficient.</source>
        <translation>&lt;b&gt;Langsamer Sensor erkannt ({sensor}).&lt;/b&gt; Die Messzeiten bei dunklen Feldern sind höher; &lt;i&gt;Schnell (79)&lt;/i&gt; oder &lt;i&gt;Standard (175)&lt;/i&gt; reicht oft aus.</translation>
    </message>
    <message>
        <source>No display selected</source>
        <translation>Kein Monitor gewählt</translation>
    </message>
    <message>
        <source>&lt;b&gt;Software calibration (vcgt):&lt;/b&gt; First, a live measurement view helps you adjust display brightness (target: {luminance}) and – if available in the monitor menu – RGB gains. Afterwards, dispcal calibrates whitepoint and tone curve into the profile&apos;s &lt;i&gt;vcgt&lt;/i&gt; tag.</source>
        <translation type="vanished">&lt;b&gt;Software-Kalibrierung (vcgt):&lt;/b&gt; Zunächst hilft eine Live-Messansicht beim Einregeln der Monitorhelligkeit (Ziel: {luminance}) und – falls im Monitormenü vorhanden – der RGB-Regler. Danach kalibriert dispcal Weißpunkt und Tonwertkurve in den &lt;i&gt;vcgt&lt;/i&gt;-Tag des Profils.</translation>
    </message>
    <message>
        <source>Start Software Calibration</source>
        <translation>Software-Kalibrierung starten</translation>
    </message>
    <message>
        <source>&lt;b&gt;Profile only:&lt;/b&gt; Display hardware and curves remain unchanged. The selected target ({title}) is used as the reference for the profile inspector and ΔE00 verification.</source>
        <translation type="vanished">&lt;b&gt;Nur profilieren:&lt;/b&gt; Monitor-Hardware und Kurven bleiben unverändert. Das gewählte Ziel ({title}) dient als Referenz für den Profil-Inspektor und die ΔE00-Verifikation.</translation>
    </message>
    <message>
        <source>Measure Profile Only</source>
        <translation>Nur Profil messen</translation>
    </message>
    <message>
        <source>Hardware + Profile (DDC/CI)</source>
        <translation>Hardware + Profil (DDC/CI)</translation>
    </message>
    <message>
        <source>Software + Profile (vcgt)</source>
        <translation type="vanished">Software + Profil (vcgt)</translation>
    </message>
    <message>
        <source>Place the sensor once in the centre. Software calibration (dispcal) and profile ({patches} patches) then run automatically, approx. {minutes} minutes.</source>
        <translation type="vanished">Messgerät einmal mittig auflegen. Software-Kalibrierung (dispcal) und Profilierung ({patches} Messfelder) laufen anschließend automatisch durch, ca. {minutes} Minuten.</translation>
    </message>
    <message>
        <source>Place the sensor once in the centre. Patch measurement ({patches} patches) and profile computation run automatically, approx. {minutes} minutes.</source>
        <translation>Messgerät einmal mittig auflegen. Feldmessung ({patches} Messfelder) und Profilberechnung laufen automatisch durch, ca. {minutes} Minuten.</translation>
    </message>
    <message>
        <source>Place the sensor once in the centre. Contrast, whitepoint, luminance and profile ({patches} patches) then run automatically, approx. {minutes} minutes.</source>
        <translation>Messgerät einmal mittig auflegen. Kontrast, Weißpunkt, Leuchtdichte und Profil ({patches} Messfelder) laufen anschließend automatisch durch, ca. {minutes} Minuten.</translation>
    </message>
    <message>
        <source>Place the sensor once in the centre. Contrast, whitepoint, luminance and profile then run automatically, approx. {minutes} minutes.</source>
        <translation type="vanished">Sensor einmal mittig auflegen. Kontrast, Weißpunkt, Helligkeit und Profil laufen danach automatisch durch, ca. {minutes} Minuten.</translation>
    </message>
</context>
<context>
    <name>OutlierDialog</name>
    <message>
        <source>Patch {id}</source>
        <translation>Feld {id}</translation>
    </message>
    <message>
        <source>measurement order</source>
        <translation>Messreihenfolge</translation>
    </message>
    <message>
        <source>Check Measurements – KelvinCal</source>
        <translation>Messdaten prüfen – KelvinCal</translation>
    </message>
    <message>
        <source>{count} measurement(s) deviate strongly</source>
        <translation>{count} Messwert(e) weichen stark ab</translation>
    </message>
    <message>
        <source>Found after the patch measurement, before the profile is computed. Possible causes: a notification briefly covered the patch window, or the sensor slipped.</source>
        <translation>Erkannt nach der Patch-Messung, bevor das Profil berechnet wird. Mögliche Ursachen: eine Benachrichtigung lag kurz über dem Messfenster oder der Sensor ist verrutscht.</translation>
    </message>
    <message>
        <source>These patches still deviate after re-measuring. If they stay off, the display may really behave like this there – then compute the profile anyway.</source>
        <translation>Diese Felder weichen auch nach dem Nachmessen ab. Bleibt das so, verhält sich der Monitor dort vermutlich wirklich so – dann das Profil trotzdem berechnen.</translation>
    </message>
    <message>
        <source>ΔE00 to the expected course, all {n} patches</source>
        <translation>ΔE00 zum erwarteten Verlauf, alle {n} Felder</translation>
    </message>
    <message>
        <source>Patch</source>
        <translation>Feld</translation>
    </message>
    <message>
        <source>Target</source>
        <translation>Soll</translation>
    </message>
    <message>
        <source>Patches {a} and {b} were measured directly one after the other – typical of a notification.</source>
        <translation>Feld {a} und {b} wurden direkt nacheinander gemessen – typisch für eine Benachrichtigung.</translation>
    </message>
    <message>
        <source>Cancel Calibration</source>
        <translation>Kalibrierung abbrechen</translation>
    </message>
    <message>
        <source>Compute Profile Anyway</source>
        <translation>Trotzdem Profil berechnen</translation>
    </message>
    <message>
        <source>Re-measure Patches</source>
        <translation>Messung wiederholen</translation>
    </message>
    <message>
        <source>Shows these patches again on the display and measures them with the sensor in place.</source>
        <translation>Zeigt diese Felder erneut auf dem Monitor und misst sie mit dem aufgelegten Sensor nach.</translation>
    </message>
</context>
<context>
    <name>PatchWindow</name>
    <message>
        <source>No screen found for connector {connector} (available: {available}).</source>
        <translation>Kein Bildschirm für Anschluss {connector} gefunden (verfügbar: {available}).</translation>
    </message>
    <message>
        <source>Space</source>
        <translation>Leertaste</translation>
    </message>
    <message>
        <source>Start measurement</source>
        <translation>Messung starten</translation>
    </message>
    <message>
        <source>Esc</source>
        <translation>Esc</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Abbrechen</translation>
    </message>
    <message>
        <source>Continue calibration</source>
        <translation>Kalibrierung fortsetzen</translation>
    </message>
    <message>
        <source>Adjust Display (Live Measurement)</source>
        <translation>Monitor einregeln (Live-Messung)</translation>
    </message>
    <message>
        <source>Adjust brightness (and RGB gains in the monitor menu, if available) to the centre mark.</source>
        <translation>Helligkeit (und RGB-Regler im Monitormenü, falls vorhanden) auf die Mittelmarkierung einregeln.</translation>
    </message>
    <message>
        <source>measuring…</source>
        <translation>messe …</translation>
    </message>
    <message>
        <source>Whitepoint: {cct:.0f} K · Δu′v′ {duv:.4f} {mark}</source>
        <translation>Weißpunkt: {cct:.0f} K · Δu′v′ {duv:.4f} {mark}</translation>
    </message>
    <message>
        <source>Esc Cancel</source>
        <translation>Esc Abbrechen</translation>
    </message>
</context>
<context>
    <name>Pipeline</name>
    <message>
        <source>Generating {count} test patches with targen...</source>
        <translation>Erzeuge {count} Messfelder mit targen...</translation>
    </message>
    <message>
        <source>Starting measurement ({count} patches, -g {gray} -m {multi}) with dispread...</source>
        <translation>Starte Messung ({count} Messfelder, -g {gray} -m {multi}) mit dispread...</translation>
    </message>
    <message>
        <source>  Measuring patch {index}/{total} ({pct}%) – RGB{rgb}</source>
        <translation>  Messe Feld {index}/{total} ({pct} %) – RGB{rgb}</translation>
    </message>
    <message>
        <source>Computing 3D-LUT / Matrix ICC profile with colprof ({name})...</source>
        <translation>Berechne 3D-LUT-/Matrix-ICC-Profil mit colprof ({name})...</translation>
    </message>
    <message>
        <source>colprof fit is poor: average error {avg:.2f} (warning above {limit:.1f}). The profile was written, but consider a different profile type or more patches.</source>
        <translation>colprof-Anpassung ist schlecht: mittlerer Fehler {avg:.2f} (Warnung ab {limit:.1f}). Das Profil wurde geschrieben, aber ein anderer Profiltyp oder mehr Messfelder wären besser.</translation>
    </message>
    <message>
        <source>Measuring the spectra of white, red, green and blue...</source>
        <translation>Spektren von Weiß, Rot, Grün und Blau werden gemessen …</translation>
    </message>
    <message>
        <source>  Software calibration step {index}/{total} – RGB{rgb}</source>
        <translation>  Software-Kalibrierung Schritt {index}/{total} – RGB{rgb}</translation>
    </message>
</context>
<context>
    <name>PresetsFromProfiles</name>
    <message>
        <source>Presets from Calibrations</source>
        <translation>Presets aus Kalibrierungen</translation>
    </message>
    <message>
        <source>Create presets from calibrated profiles</source>
        <translation>Presets aus kalibrierten Profilen erstellen</translation>
    </message>
    <message>
        <source>One preset per target with the newest profile of every display and the hardware settings it was measured with. Displays without a profile for a target are not changed by that preset; an existing preset of the same name keeps its entries for them.</source>
        <translation>Ein Preset pro Ziel mit dem neuesten Profil jedes Monitors und den Hardware-Einstellungen, mit denen es gemessen wurde. Monitore ohne Profil für ein Ziel werden von diesem Preset nicht verändert; ein vorhandenes Preset gleichen Namens behält seine Einträge für sie.</translation>
    </message>
    <message>
        <source>Preset</source>
        <translation>Preset</translation>
    </message>
    <message>
        <source>Action</source>
        <translation>Aktion</translation>
    </message>
    <message>
        <source>Software / Profile only</source>
        <translation>Software / Nur Profil</translation>
    </message>
    <message>
        <source>update</source>
        <translation>aktualisieren</translation>
    </message>
    <message>
        <source>new</source>
        <translation>neu</translation>
    </message>
    <message>
        <source>Create / Update</source>
        <translation>Erstellen / Aktualisieren</translation>
    </message>
</context>
<context>
    <name>PresetsPage</name>
    <message>
        <source>Ctrl+1–9 activates the first nine presets.</source>
        <translation>Strg+1–9 aktiviert die ersten neun Presets.</translation>
    </message>
    <message>
        <source>Save Current State as Preset…</source>
        <translation>Aktuellen Zustand als Preset sichern…</translation>
    </message>
    <message>
        <source>Create from Calibrations…</source>
        <translation>Aus Kalibrierungen erstellen…</translation>
    </message>
    <message>
        <source>One preset per target from the newest calibrated profile of every display</source>
        <translation>Ein Preset pro Ziel aus dem neuesten kalibrierten Profil jedes Monitors</translation>
    </message>
    <message>
        <source>Duplicate</source>
        <translation>Duplizieren</translation>
    </message>
    <message>
        <source>Rename…</source>
        <translation>Umbenennen…</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>Löschen</translation>
    </message>
    <message>
        <source>Activate</source>
        <translation>Aktivieren</translation>
    </message>
    <message>
        <source>Recalibrate this display…</source>
        <translation>Diesen Monitor neu kalibrieren…</translation>
    </message>
    <message>
        <source>Displays are matched by EDID hash (connector as fallback). Values in brackets are the live values if they differ from the preset. “Recalibrate…” opens the calibration of that display; at the end “Also update in preset” is preselected.</source>
        <translation>Monitore werden über den EDID-Hash zugeordnet (Anschluss als Rückfall). Werte in Klammern sind die aktuellen Werte, wenn sie vom Preset abweichen. „Neu kalibrieren…“ öffnet die Kalibrierung dieses Monitors; am Ende ist „Zusätzlich im Preset aktualisieren“ vorausgewählt.</translation>
    </message>
    <message>
        <source>Recalibrate…</source>
        <translation>Neu kalibrieren…</translation>
    </message>
    <message>
        <source>Show Profile</source>
        <translation>Profil anzeigen</translation>
    </message>
    <message>
        <source>active</source>
        <translation>aktiv</translation>
    </message>
    <message>
        <source>{count} displays</source>
        <translation>{count} Monitore</translation>
    </message>
    <message>
        <source>No preset</source>
        <translation>Kein Preset</translation>
    </message>
    <message>
        <source>Save the current display state to switch back to it later with one click.</source>
        <translation>Sichere den aktuellen Monitorzustand, um später mit einem Klick dorthin zurückzuschalten.</translation>
    </message>
    <message>
        <source>Active · </source>
        <translation>Aktiv · </translation>
    </message>
    <message>
        <source>Active</source>
        <translation>Aktiv</translation>
    </message>
    <message>
        <source>&lt;b&gt;{connector} differs from the preset:&lt;/b&gt; {fields}.</source>
        <translation>&lt;b&gt;{connector} weicht vom Preset ab:&lt;/b&gt; {fields}.</translation>
    </message>
    <message>
        <source>Brightness</source>
        <translation>Helligkeit</translation>
    </message>
    <message>
        <source>Contrast</source>
        <translation>Kontrast</translation>
    </message>
    <message>
        <source>Gain red</source>
        <translation>Gain Rot</translation>
    </message>
    <message>
        <source>Gain green</source>
        <translation>Gain Grün</translation>
    </message>
    <message>
        <source>Gain blue</source>
        <translation>Gain Blau</translation>
    </message>
    <message>
        <source>ICC profile</source>
        <translation>ICC-Profil</translation>
    </message>
    <message>
        <source>(live {value})</source>
        <translation>(live {value})</translation>
    </message>
</context>
<context>
    <name>ProfileInspector</name>
    <message>
        <source>{channel} TRC reversal at {pct:.1f}% input (output drops by {drop:.2f}%).</source>
        <translation>{channel}-Kurvenknick (Rückläufigkeit) bei {pct:.1f}% Signalpegel (Ausgang fällt um {drop:.2f}% ab).</translation>
    </message>
    <message>
        <source>{channel} TRC slope discontinuity (&apos;kink&apos;) near {pct:.0f}% input.</source>
        <translation>{channel}-Tonwertkurve zeigt einen Steigungsknick nahe {pct:.0f}%.</translation>
    </message>
    <message>
        <source>Luminance reversal between {from_pct:.1f}% ({from_y:.2f} cd/m²) and {to_pct:.1f}% ({to_y:.2f} cd/m²). Possible measurement glitch.</source>
        <translation>Helligkeitsabfall (Knick) zwischen {from_pct:.1f}% ({from_y:.2f} cd/m²) und {to_pct:.1f}% ({to_y:.2f} cd/m²). Möglicher Messfehler.</translation>
    </message>
    <message>
        <source>Tone curve kink at {input_pct:.1f}% (local deviation spike of {spike:.1f}%).</source>
        <translation>Knick in der gemessenen Tonwertkurve bei {input_pct:.1f}% (lokaler Ausreißer von {spike:.1f}%).</translation>
    </message>
    <message>
        <source>Grayscale color shift spike at {input_pct:.1f}% (Δu&apos;v&apos; step = {duv_jump:.4f}).</source>
        <translation>Farbsprung in der Graubalance bei {input_pct:.1f}% (Δu&apos;v&apos;-Sprung = {duv_jump:.4f}).</translation>
    </message>
    <message>
        <source>Measured {ch} channel reversal between {p0:.1f}% and {p1:.1f}%.</source>
        <translation>Gemessener {ch}-Kanal-Knick (Rückläufigkeit) zwischen {p0:.1f}% und {p1:.1f}%.</translation>
    </message>
    <message>
        <source>Measured {ch} channel kink at {p_spike:.1f}% ({spike:.1f}% spike).</source>
        <translation>Gemessener {ch}-Kanal-Knick bei {p_spike:.1f}% ({spike:.1f}% Ausreißer).</translation>
    </message>
</context>
<context>
    <name>ProfilesPage</name>
    <message>
        <source>Description</source>
        <translation>Beschreibung</translation>
    </message>
    <message>
        <source>In use on</source>
        <translation>Aktiv auf</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Typ</translation>
    </message>
    <message>
        <source>Created</source>
        <translation>Erstellt</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Datei</translation>
    </message>
    <message>
        <source>Open in Inspector</source>
        <translation>Im Inspektor öffnen</translation>
    </message>
    <message>
        <source>Open Other File…</source>
        <translation>Andere Datei öffnen…</translation>
    </message>
    <message>
        <source>Show Folder</source>
        <translation>Ordner anzeigen</translation>
    </message>
</context>
<context>
    <name>RunningPage</name>
    <message>
        <source>Calibration running</source>
        <translation>Kalibrierung läuft</translation>
    </message>
    <message>
        <source>Continue Calibration</source>
        <translation>Kalibrierung fortsetzen</translation>
    </message>
    <message>
        <source>Pause</source>
        <translation>Pausieren</translation>
    </message>
    <message>
        <source>Cancel</source>
        <translation>Abbrechen</translation>
    </message>
    <message>
        <source>Back to Overview</source>
        <translation>Zurück zur Übersicht</translation>
    </message>
    <message>
        <source>Contrast</source>
        <translation>Kontrast</translation>
    </message>
    <message>
        <source>Whitepoint &amp; luminance</source>
        <translation>Weißpunkt &amp; Helligkeit</translation>
    </message>
    <message>
        <source>Patch measurement</source>
        <translation>Patch-Messung</translation>
    </message>
    <message>
        <source>Profile computation</source>
        <translation>Profilberechnung</translation>
    </message>
    <message>
        <source>Waiting for sensor placement…</source>
        <translation>Warte auf Sensor-Platzierung…</translation>
    </message>
    <message>
        <source>Last measured</source>
        <translation>Zuletzt gemessen</translation>
    </message>
    <message>
        <source>Do not move the sensor. The patch window shows only a dim progress line.</source>
        <translation>Sensor nicht bewegen. Das Patch-Fenster zeigt nur eine dezente Fortschrittszeile.</translation>
    </message>
    <message>
        <source>1a · Contrast binary search</source>
        <translation>1a · Binärsuche Kontrast</translation>
    </message>
    <message>
        <source>green: no clipping · red: clipping</source>
        <translation>grün: kein Clipping · rot: Clipping</translation>
    </message>
    <message>
        <source>1b · Control loop</source>
        <translation>1b · Regelschleife</translation>
    </message>
    <message>
        <source>Bright.</source>
        <translation>Hell.</translation>
    </message>
    <message>
        <source>&lt;b&gt;ColorGuard active.&lt;/b&gt; {connector} runs as uncalibrated sRGB during the measurement, HDR/WCG off. The previous state is restored after completion or cancellation.</source>
        <translation>&lt;b&gt;ColorGuard aktiv.&lt;/b&gt; {connector} läuft während der Messung als unkalibriertes sRGB, HDR/WCG aus. Der vorherige Zustand wird nach Abschluss oder Abbruch wiederhergestellt.</translation>
    </message>
    <message>
        <source>1s · Interactive display adjustment</source>
        <translation>1s · Interaktive Monitoreinstellung</translation>
    </message>
    <message>
        <source>skipped</source>
        <translation>übersprungen</translation>
    </message>
    <message>
        <source>[Space/Enter] start · [Esc] cancel in the patch window</source>
        <translation>[Leertaste/Enter] Start · [Esc] Abbrechen im Patch-Fenster</translation>
    </message>
    <message>
        <source>Calibration finished</source>
        <translation>Kalibrierung abgeschlossen</translation>
    </message>
    <message>
        <source>Calibration cancelled</source>
        <translation>Kalibrierung abgebrochen</translation>
    </message>
    <message>
        <source>Calibration failed</source>
        <translation>Kalibrierung fehlgeschlagen</translation>
    </message>
    <message>
        <source>All phases completed.</source>
        <translation>Alle Phasen abgeschlossen.</translation>
    </message>
    <message>
        <source>Cancelled. The previous display state was restored.</source>
        <translation>Abgebrochen. Der vorherige Monitorzustand wurde wiederhergestellt.</translation>
    </message>
    <message>
        <source>Resume</source>
        <translation>Fortsetzen</translation>
    </message>
    <message>
        <source>Phase 1s · Interactive display adjustment</source>
        <translation>Phase 1s · Interaktive Monitoreinstellung</translation>
    </message>
    <message>
        <source>Adjust brightness / RGB gains on the display.
[Space/Enter] or &apos;Continue Calibration&apos; to start dispcal.</source>
        <translation>Helligkeit / RGB-Regler am Monitor einregeln.
[Leertaste/Enter] oder „Kalibrierung fortsetzen“, um dispcal zu starten.</translation>
    </message>
    <message>
        <source>Luminance: {luminance}  ·  RGB: {r}/{g}/{b} %
CCT: {cct:.0f} K  ·  Δu′v′: {duv}</source>
        <translation>Leuchtdichte: {luminance}  ·  RGB: {r}/{g}/{b} %
CCT: {cct:.0f} K  ·  Δu′v′: {duv}</translation>
    </message>
    <message>
        <source>Phase 1s · Software calibration (dispcal)</source>
        <translation>Phase 1s · Software-Kalibrierung (dispcal)</translation>
    </message>
    <message>
        <source>Phase 3 · Profile computation (colprof)</source>
        <translation>Phase 3 · Profilberechnung (colprof)</translation>
    </message>
    <message>
        <source>approx. {minutes} min left</source>
        <translation>noch ca. {minutes} min</translation>
    </message>
    <message>
        <source>measurements</source>
        <translation>Messungen</translation>
    </message>
    <message>
        <source>Verification</source>
        <translation>Verifikation</translation>
    </message>
    <message>
        <source>Phase 2 · Patch measurement</source>
        <translation>Phase 2 · Patch-Messung</translation>
    </message>
    <message>
        <source>Patch {index} / {total}
Target RGB {r} {g} {b}</source>
        <translation>Feld {index} / {total}
Soll-RGB {r} {g} {b}</translation>
    </message>
    <message>
        <source>Batch {index} / {total} · {label}</source>
        <translation>Batch {index} / {total} · {label}</translation>
    </message>
    <message>
        <source>from target 1</source>
        <translation>aus Ziel 1</translation>
    </message>
</context>
<context>
    <name>SetupCheck</name>
    <message>
        <source>Install the package(s) {names} with your package manager.</source>
        <translation>Paket(e) {names} mit der Paketverwaltung installieren.</translation>
    </message>
    <message>
        <source>{display} has no DDC/CI connection (laptop panels, many docks and adapters have none), so KelvinCal cannot set its contrast, white point and luminance.</source>
        <translation>{display} hat keine DDC/CI-Verbindung (Laptop-Bildschirme, viele Docks und Adapter haben keine). KelvinCal kann Kontrast, Weißpunkt und Helligkeit daher nicht einstellen.</translation>
    </message>
    <message>
        <source>{display} does not answer over DDC/CI. Turn on “DDC/CI” in the display&apos;s on-screen menu, then press F5.</source>
        <translation>{display} antwortet nicht über DDC/CI. „DDC/CI“ im Bildschirmmenü des Monitors einschalten, dann F5 drücken.</translation>
    </message>
    <message>
        <source>Use Software calibration (vcgt) to adjust brightness and RGB gains by hand with live measurement and calibrate white point and tone curve into the profile, or measure a profile without hardware adjustment.</source>
        <translation>Nutzen Sie die Software-Kalibrierung (vcgt), um Helligkeit und RGB-Regler per Live-Messung von Hand einzuregeln und Weißpunkt sowie Tonwertkurve in das Profil zu kalibrieren, oder messen Sie ein reines Profil ohne Hardware-Eingriff.</translation>
    </message>
    <message>
        <source>ArgyllCMS is missing</source>
        <translation>ArgyllCMS fehlt</translation>
    </message>
    <message>
        <source>Needed for every measurement (missing: {tools}).</source>
        <translation>Wird für jede Messung gebraucht (fehlt: {tools}).</translation>
    </message>
    <message>
        <source>ArgyllCMS {version}</source>
        <translation>ArgyllCMS {version}</translation>
    </message>
    <message>
        <source>ddcutil is missing</source>
        <translation>ddcutil fehlt</translation>
    </message>
    <message>
        <source>Needed to set brightness, contrast and RGB gains of the displays (DDC/CI).</source>
        <translation>Wird gebraucht, um Helligkeit, Kontrast und RGB-Verstärkung der Monitore einzustellen (DDC/CI).</translation>
    </message>
    <message>
        <source>No I²C bus found for the displays</source>
        <translation>Kein I²C-Bus für die Monitore gefunden</translation>
    </message>
    <message>
        <source>Without the kernel module i2c-dev KelvinCal cannot reach the displays over DDC/CI (laptop panels have no DDC/CI).</source>
        <translation>Ohne das Kernelmodul i2c-dev erreicht KelvinCal die Monitore nicht über DDC/CI (Laptop-Bildschirme haben kein DDC/CI).</translation>
    </message>
    <message>
        <source>No access to the I²C bus of {displays}</source>
        <translation>Kein Zugriff auf den I²C-Bus von {displays}</translation>
    </message>
    <message>
        <source>KelvinCal needs read/write access to {node} for DDC/CI. Log out and in again after the fix.</source>
        <translation>KelvinCal braucht für DDC/CI Lese- und Schreibzugriff auf {node}. Nach der Korrektur ab- und wieder anmelden.</translation>
    </message>
    <message>
        <source>{display} does not answer over DDC/CI</source>
        <translation>{display} antwortet nicht über DDC/CI</translation>
    </message>
    <message>
        <source>Brightness, contrast and RGB gains cannot be set; profiling still works.</source>
        <translation>Helligkeit, Kontrast und RGB-Verstärkung lassen sich nicht einstellen; Profilieren funktioniert trotzdem.</translation>
    </message>
    <message>
        <source>Turn on “DDC/CI” in the display&apos;s on-screen menu, then press F5.</source>
        <translation>„DDC/CI“ im Bildschirmmenü des Monitors einschalten, dann F5 drücken.</translation>
    </message>
    <message>
        <source>DDC/CI works on {count} display(s)</source>
        <translation>DDC/CI funktioniert an {count} Monitor(en)</translation>
    </message>
    <message>
        <source>Measuring instrument: {name}</source>
        <translation>Messgerät: {name}</translation>
    </message>
    <message>
        <source>No access to {name}</source>
        <translation>Kein Zugriff auf {name}</translation>
    </message>
    <message>
        <source>The instrument is connected, but {node} may only be used by root. A udev rule for colour instruments grants access (colord: 69-cd-sensors.rules). Unplug and reconnect the instrument afterwards.</source>
        <translation>Das Messgerät ist angeschlossen, aber {node} darf nur root benutzen. Eine udev-Regel für Farbmessgeräte gibt den Zugriff frei (colord: 69-cd-sensors.rules). Danach das Gerät ab- und wieder anstecken.</translation>
    </message>
    <message>
        <source>{name} is not recognised by ArgyllCMS</source>
        <translation>{name} wird von ArgyllCMS nicht erkannt</translation>
    </message>
    <message>
        <source>Reconnect it; if it stays unrecognised, ArgyllCMS may be too old for this instrument.</source>
        <translation>Gerät neu anstecken; bleibt es unerkannt, ist ArgyllCMS für dieses Gerät eventuell zu alt.</translation>
    </message>
    <message>
        <source>No measuring instrument connected</source>
        <translation>Kein Messgerät angeschlossen</translation>
    </message>
    <message>
        <source>Needed for calibrating and verifying; switching presets works without one.</source>
        <translation>Wird zum Kalibrieren und Verifizieren gebraucht; Presets umschalten geht auch ohne.</translation>
    </message>
    <message>
        <source>Not running under KDE Plasma (KWin)</source>
        <translation>Läuft nicht unter KDE Plasma (KWin)</translation>
    </message>
    <message>
        <source>KelvinCal activates ICC profiles through KWin; with {name} profiles are only measured and saved.</source>
        <translation>KelvinCal aktiviert ICC-Profile über KWin; mit {name} werden Profile nur gemessen und gespeichert.</translation>
    </message>
    <message>
        <source>kscreen-doctor is missing</source>
        <translation>kscreen-doctor fehlt</translation>
    </message>
    <message>
        <source>Needed to switch ICC profiles and colour modes in KWin.</source>
        <translation>Wird gebraucht, um ICC-Profile und Farbmodi in KWin umzuschalten.</translation>
    </message>
    <message>
        <source>Desktop entry installed</source>
        <translation>Desktop-Eintrag installiert</translation>
    </message>
    <message>
        <source>Desktop entry is missing</source>
        <translation>Desktop-Eintrag fehlt</translation>
    </message>
    <message>
        <source>Without it Plasma shows no icon or name for KelvinCal, and notifications and the desktop portal do not work.</source>
        <translation>Ohne ihn zeigt Plasma kein Symbol und keinen Namen für KelvinCal, und Benachrichtigungen sowie das Desktop-Portal funktionieren nicht.</translation>
    </message>
    <message>
        <source>Reinstall the KelvinCal package.</source>
        <translation>KelvinCal-Paket neu installieren.</translation>
    </message>
    <message>
        <source>Panel widget installed</source>
        <translation>Kontrollleisten-Widget installiert</translation>
    </message>
    <message>
        <source>Panel widget not installed (optional)</source>
        <translation>Kontrollleisten-Widget nicht installiert (optional)</translation>
    </message>
    <message>
        <source>Switches presets from the panel.</source>
        <translation>Schaltet Presets direkt aus der Kontrollleiste um.</translation>
    </message>
    <message>
        <source>Install the package with the KelvinCal plasmoid.</source>
        <translation>Paket mit dem KelvinCal-Plasmoid installieren.</translation>
    </message>
    <message>
        <source>Interrupted measurement on {displays}</source>
        <translation>Unterbrochene Messung an {displays}</translation>
    </message>
    <message>
        <source>The display may still show uncalibrated colours or measurement settings.</source>
        <translation>Der Monitor zeigt eventuell noch unkalibrierte Farben oder Mess-Einstellungen.</translation>
    </message>
    <message>
        <source>Check Setup</source>
        <translation>Einrichtung prüfen</translation>
    </message>
    <message>
        <source>Check at start and show problems</source>
        <translation>Beim Start prüfen und Probleme anzeigen</translation>
    </message>
    <message>
        <source>Check Again</source>
        <translation>Erneut prüfen</translation>
    </message>
    <message>
        <source>Some things KelvinCal needs are missing or not accessible. The commands below fix them; run them in a terminal.</source>
        <translation>Einiges, was KelvinCal braucht, fehlt oder ist nicht zugänglich. Die Befehle unten beheben das; einfach in einem Terminal ausführen.</translation>
    </message>
    <message>
        <source>KelvinCal works, but not every feature is available.</source>
        <translation>KelvinCal funktioniert, aber nicht alle Funktionen sind verfügbar.</translation>
    </message>
    <message>
        <source>Everything KelvinCal needs is in place.</source>
        <translation>Alles, was KelvinCal braucht, ist vorhanden.</translation>
    </message>
    <message>
        <source>Copy command</source>
        <translation>Befehl kopieren</translation>
    </message>
</context>
<context>
    <name>Targets</name>
    <message>
        <source>Fast</source>
        <translation>Schnell</translation>
    </message>
    <message>
        <source>Gray ramp + primaries + 3×3×3 grid · quick check &amp; slow sensors</source>
        <translation>Grautreppe + Primärfarben + 3×3×3-Gitter · Schnelltest &amp; langsame Sensoren</translation>
    </message>
    <message>
        <source>Standard</source>
        <translation>Standard</translation>
    </message>
    <message>
        <source>Balanced grid + spread patches · recommended for most displays</source>
        <translation>Ausgewogenes Gitter + Streufelder · empfohlen für die meisten Monitore</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Hoch</translation>
    </message>
    <message>
        <source>Dense grid for LUT profiles · photography, softproof &amp; video</source>
        <translation>Dichtes Gitter für LUT-Profile · Fotografie, Softproof &amp; Video</translation>
    </message>
    <message>
        <source>Custom</source>
        <translation>Frei</translation>
    </message>
    <message>
        <source>Free patch count (50–2000)</source>
        <translation>Freie Messfeldanzahl (50–2000)</translation>
    </message>
    <message>
        <source>sRGB curve</source>
        <translation>sRGB-Kurve</translation>
    </message>
    <message>
        <source>L* curve</source>
        <translation>L*-Kurve</translation>
    </message>
    <message>
        <source>Photography &amp; Prepress</source>
        <translation>Fotografie &amp; Druckvorstufe</translation>
    </message>
    <message>
        <source>Office, Web &amp; Everyday</source>
        <translation>Büro, Web &amp; Alltag</translation>
    </message>
    <message>
        <source>sRGB</source>
        <translation>sRGB</translation>
    </message>
    <message>
        <source>Softproof</source>
        <translation>Softproof</translation>
    </message>
    <message>
        <source>Video / Rec.709</source>
        <translation>Video / Rec.709</translation>
    </message>
    <message>
        <source>Evening / Dark Room</source>
        <translation>Abend / Dunkelraum</translation>
    </message>
    <message>
        <source>Custom Luminance</source>
        <translation>Eigene Helligkeit</translation>
    </message>
</context>
<context>
    <name>Theme</name>
    <message>
        <source>Color Scheme</source>
        <translation>Farbschema</translation>
    </message>
    <message>
        <source>Default (System)</source>
        <translation>Standard (System)</translation>
    </message>
</context>
<context>
    <name>Verification</name>
    <message>
        <source>Dark skin</source>
        <translation>Dunkle Haut</translation>
    </message>
    <message>
        <source>Light skin</source>
        <translation>Helle Haut</translation>
    </message>
    <message>
        <source>Blue sky</source>
        <translation>Blauer Himmel</translation>
    </message>
    <message>
        <source>Foliage</source>
        <translation>Blattgrün</translation>
    </message>
    <message>
        <source>Blue flower</source>
        <translation>Blaue Blüte</translation>
    </message>
    <message>
        <source>Bluish green</source>
        <translation>Blaugrün</translation>
    </message>
    <message>
        <source>Orange</source>
        <translation>Orange</translation>
    </message>
    <message>
        <source>Purplish blue</source>
        <translation>Violettblau</translation>
    </message>
    <message>
        <source>Moderate red</source>
        <translation>Mittelrot</translation>
    </message>
    <message>
        <source>Purple</source>
        <translation>Purpur</translation>
    </message>
    <message>
        <source>Yellow green</source>
        <translation>Gelbgrün</translation>
    </message>
    <message>
        <source>Orange yellow</source>
        <translation>Orangegelb</translation>
    </message>
    <message>
        <source>Blue</source>
        <translation>Blau</translation>
    </message>
    <message>
        <source>Green</source>
        <translation>Grün</translation>
    </message>
    <message>
        <source>Red</source>
        <translation>Rot</translation>
    </message>
    <message>
        <source>Yellow</source>
        <translation>Gelb</translation>
    </message>
    <message>
        <source>Magenta</source>
        <translation>Magenta</translation>
    </message>
    <message>
        <source>Cyan</source>
        <translation>Cyan</translation>
    </message>
    <message>
        <source>White 9.5</source>
        <translation>Weiß 9,5</translation>
    </message>
    <message>
        <source>Neutral 8</source>
        <translation>Neutral 8</translation>
    </message>
    <message>
        <source>Neutral 6.5</source>
        <translation>Neutral 6,5</translation>
    </message>
    <message>
        <source>Neutral 5</source>
        <translation>Neutral 5</translation>
    </message>
    <message>
        <source>Neutral 3.5</source>
        <translation>Neutral 3,5</translation>
    </message>
    <message>
        <source>Black 2</source>
        <translation>Schwarz 2</translation>
    </message>
    <message>
        <source>Red 100 %</source>
        <translation>Rot 100 %</translation>
    </message>
    <message>
        <source>Green 100 %</source>
        <translation>Grün 100 %</translation>
    </message>
    <message>
        <source>Blue 100 %</source>
        <translation>Blau 100 %</translation>
    </message>
    <message>
        <source>Cyan 100 %</source>
        <translation>Cyan 100 %</translation>
    </message>
    <message>
        <source>Magenta 100 %</source>
        <translation>Magenta 100 %</translation>
    </message>
    <message>
        <source>Yellow 100 %</source>
        <translation>Gelb 100 %</translation>
    </message>
    <message>
        <source>Gamma 2.2 (KWin)</source>
        <translation>Gamma 2,2 (KWin)</translation>
    </message>
    <message>
        <source>IEC 61966-2-1 sRGB</source>
        <translation>IEC 61966-2-1 sRGB</translation>
    </message>
    <message>
        <source>Gray {level} %</source>
        <translation>Grau {level} %</translation>
    </message>
    <message>
        <source>brightness</source>
        <translation>Helligkeit</translation>
    </message>
    <message>
        <source>contrast</source>
        <translation>Kontrast</translation>
    </message>
    <message>
        <source>red gain</source>
        <translation>Gain Rot</translation>
    </message>
    <message>
        <source>green gain</source>
        <translation>Gain Grün</translation>
    </message>
    <message>
        <source>blue gain</source>
        <translation>Gain Blau</translation>
    </message>
    <message>
        <source>{field} {live} instead of {profile}</source>
        <translation>{field} {live} statt {profile}</translation>
    </message>
    <message>
        <source>The display settings (DDC) differ from those the profile was measured with: {diffs}. Apply the preset again or switch the preview to this profile.</source>
        <translation>Die Monitoreinstellungen (DDC) weichen von denen ab, mit denen das Profil gemessen wurde: {diffs}. Preset erneut anwenden oder die Vorschau auf dieses Profil schalten.</translation>
    </message>
    <message>
        <source>White measures {live} cd/m², the profile was made at {profile} cd/m² – the brightness was changed (e.g. by the KWin brightness slider).</source>
        <translation>Weiß misst {live} cd/m², das Profil entstand bei {profile} cd/m² – die Helligkeit wurde verändert (z. B. über den KWin-Helligkeitsregler).</translation>
    </message>
    <message>
        <source>White has moved away from the profile&apos;s white (Δu′v′ {value}) – RGB gains or the display&apos;s colour mode were changed.</source>
        <translation>Weiß weicht vom Weiß des Profils ab (Δu′v′ {value}) – RGB-Gains oder der Farbmodus des Monitors wurden verändert.</translation>
    </message>
    <message>
        <source>No changed display setting found. Check that the profile is active in KWin, that the sensor lay flat and did not move, and that the display had warmed up (about 30 min).</source>
        <translation>Keine veränderte Monitoreinstellung gefunden. Prüfen, ob das Profil in KWin aktiv ist, ob das Messgerät plan auflag und nicht verrutscht ist und ob der Monitor warmgelaufen war (ca. 30 min).</translation>
    </message>
    <message>
        <source>KelvinCal verification report</source>
        <translation>KelvinCal-Verifikationsbericht</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>Monitor</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>Profil</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Datum</translation>
    </message>
    <message>
        <source>Mean ΔE00</source>
        <translation>ΔE00 Ø</translation>
    </message>
    <message>
        <source>Max ΔE00</source>
        <translation>ΔE00 max</translation>
    </message>
    <message>
        <source>Gray balance (max Δa*b*)</source>
        <translation>Graubalance (max. Δa*b*)</translation>
    </message>
    <message>
        <source>Whitepoint Δu′v′</source>
        <translation>Weißpunkt Δu′v′</translation>
    </message>
    <message>
        <source>White / black</source>
        <translation>Weiß / Schwarz</translation>
    </message>
    <message>
        <source>Patch</source>
        <translation>Feld</translation>
    </message>
    <message>
        <source>sRGB (8 bit)</source>
        <translation>sRGB (8 Bit)</translation>
    </message>
    <message>
        <source>Lab expected</source>
        <translation>Lab Soll</translation>
    </message>
    <message>
        <source>Lab measured</source>
        <translation>Lab Ist</translation>
    </message>
    <message>
        <source>Target whitepoint</source>
        <translation>Ziel-Weißpunkt</translation>
    </message>
    <message>
        <source>visual offset</source>
        <translation>visueller Offset</translation>
    </message>
    <message>
        <source>Spectral correction</source>
        <translation>Spektralkorrektur</translation>
    </message>
    <message>
        <source>Measurement mode</source>
        <translation>Messmodus</translation>
    </message>
    <message>
        <source>Observer</source>
        <translation>Beobachter</translation>
    </message>
    <message>
        <source>Reference curve</source>
        <translation>Referenzkurve</translation>
    </message>
    <message>
        <source>BPC</source>
        <translation>Schwarzpunktkompensation (BPC)</translation>
    </message>
    <message>
        <source>none</source>
        <translation>keine</translation>
    </message>
    <message>
        <source>Patches shown as sRGB with the profile active in the compositor; ΔE00 relative to the measured white. Green: recommended, orange: nominal tolerance.</source>
        <translation>Felder als sRGB angezeigt, Profil im Compositor aktiv; ΔE00 relativ zum gemessenen Weiß. Grün: empfohlen, Orange: nominale Toleranz.</translation>
    </message>
    <message>
        <source>White</source>
        <translation>Weiß</translation>
    </message>
    <message>
        <source>Black</source>
        <translation>Schwarz</translation>
    </message>
</context>
<context>
    <name>VisualWhite</name>
    <message>
        <source>Visual Whitepoint Matching</source>
        <translation>Visueller Weißabgleich</translation>
    </message>
    <message>
        <source>Visual matching needs a second display to compare with.</source>
        <translation>Für den visuellen Abgleich wird ein zweiter Monitor zum Vergleich benötigt.</translation>
    </message>
    <message>
        <source>Workflow: Hardware + Profile (DDC/CI)</source>
        <translation>Workflow: Hardware + Profil (DDC/CI)</translation>
    </message>
    <message>
        <source>Workflow: Software + Profile (vcgt)</source>
        <translation>Workflow: Software + Profil (vcgt)</translation>
    </message>
    <message>
        <source>Workflow: Profile Only</source>
        <translation>Workflow: Nur profilieren</translation>
    </message>
    <message>
        <source>Spectral correction: {name}</source>
        <translation>Spektralkorrektur: {name}</translation>
    </message>
    <message>
        <source>none (instrument default)</source>
        <translation>keine (Gerätestandard)</translation>
    </message>
    <message>
        <source>observer {observer}</source>
        <translation>Beobachter {observer}</translation>
    </message>
    <message>
        <source>measurement mode {mode}</source>
        <translation>Messmodus {mode}</translation>
    </message>
    <message>
        <source>visual whitepoint offset {offset}</source>
        <translation>visueller Weißpunkt-Offset {offset}</translation>
    </message>
    <message>
        <source>Match the white of {display} by eye</source>
        <translation>Weiß von {display} nach Augenmaß angleichen</translation>
    </message>
    <message>
        <source>Compare with:</source>
        <translation>Vergleichen mit:</translation>
    </message>
    <message>
        <source>Greener</source>
        <translation>Grüner</translation>
    </message>
    <message>
        <source>Warmer</source>
        <translation>Wärmer</translation>
    </message>
    <message>
        <source>Cooler</source>
        <translation>Kühler</translation>
    </message>
    <message>
        <source>Magenta</source>
        <translation>Magenta</translation>
    </message>
    <message>
        <source>Back to Start</source>
        <translation>Zurück zum Start</translation>
    </message>
    <message>
        <source>Remove Stored Offset</source>
        <translation>Gespeicherten Offset entfernen</translation>
    </message>
    <message>
        <source>Measure &amp;&amp; Save…</source>
        <translation>Messen &amp;&amp; speichern …</translation>
    </message>
    <message>
        <source>Measures white with the matched and with the original settings (sensor on this display) and stores the difference as whitepoint offset for its calibrations.</source>
        <translation>Misst Weiß mit den angeglichenen und den ursprünglichen Einstellungen (Messgerät auf diesem Monitor) und speichert den Unterschied als Weißpunkt-Offset für seine Kalibrierungen.</translation>
    </message>
    <message>
        <source>The RGB gains of this display cannot be read via DDC/CI.</source>
        <translation>Die RGB-Gains dieses Monitors lassen sich nicht per DDC/CI lesen.</translation>
    </message>
    <message>
        <source>the other display</source>
        <translation>der andere Monitor</translation>
    </message>
    <message>
        <source>Put the same neutral content on both displays (white areas, a black &amp; white photo) and look at them straight on. Move the white of this display with the arrow keys until it looks like {reference}: one step changes one RGB gain. For the measurement the sensor has to be on this display.</source>
        <translation>Auf beiden Monitoren denselben neutralen Inhalt zeigen (weiße Flächen, ein Schwarzweißfoto) und frontal betrachten. Das Weiß dieses Monitors mit den Pfeiltasten verschieben, bis es wie {reference} aussieht – ein Schritt ändert einen RGB-Gain. Für die Messung muss das Messgerät auf diesem Monitor liegen.</translation>
    </message>
    <message>
        <source>R/G/B {now} · Start {start}</source>
        <translation>R/G/B {now} · Start {start}</translation>
    </message>
    <message>
        <source>Reading DDC…</source>
        <translation>DDC wird gelesen …</translation>
    </message>
    <message>
        <source>Stored offset for this display: {offset}</source>
        <translation>Gespeicherter Offset für diesen Monitor: {offset}</translation>
    </message>
    <message>
        <source>No offset stored for this display yet.</source>
        <translation>Für diesen Monitor ist noch kein Offset gespeichert.</translation>
    </message>
    <message>
        <source>White moved from xy {start} to {final}.

Stored whitepoint offset for this display: {offset}. Calibrations of this display now aim at the shifted white. Recalibrate it so that luminance and profile match the new white.</source>
        <translation>Weiß wurde von xy {start} nach {final} verschoben.

Gespeicherter Weißpunkt-Offset für diesen Monitor: {offset}. Kalibrierungen dieses Monitors zielen jetzt auf das verschobene Weiß. Bitte neu kalibrieren, damit Leuchtdichte und Profil zum neuen Weiß passen.</translation>
    </message>
</context>
</TS>
