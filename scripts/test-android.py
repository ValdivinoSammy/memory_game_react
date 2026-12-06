import re
import subprocess
import time
import xml.etree.ElementTree as ET


def adb(*args):
    return subprocess.check_output(["adb", *args], text=True, timeout=30)


def encontrar(predicado):
    for _ in range(12):
        try:
            adb("shell", "uiautomator", "dump", "/sdcard/memoria.xml")
            tela = ET.fromstring(adb("shell", "cat", "/sdcard/memoria.xml"))
            for item in tela.iter("node"):
                rotulo = " ".join((item.get("text", ""), item.get("content-desc", ""))).strip()
                if predicado(rotulo.lower()):
                    return item
        except (subprocess.CalledProcessError, ET.ParseError):
            pass
        time.sleep(1)
    raise RuntimeError("Não encontrei o controle na tela do jogo.")


adb("install", "Jogo-da-Memoria-Android.apk")
adb("shell", "cmd", "connectivity", "airplane-mode", "enable")
adb("shell", "svc", "wifi", "disable")
adb("shell", "svc", "data", "disable")
assert adb("shell", "settings", "get", "global", "airplane_mode_on").strip() == "1"
adb("shell", "am", "start", "-W", "-n",
    "io.github.valdivinosammy.memorygame.teste/io.github.valdivinosammy.memorygame.MainActivity")

botao = encontrar(lambda rotulo: re.fullmatch(r"20(?:\s+cartas)?", rotulo))
x1, y1, x2, y2 = map(int, re.findall(r"\d+", botao.get("bounds", "")))
adb("shell", "input", "tap", str((x1 + x2) // 2), str((y1 + y2) // 2))
encontrar(lambda rotulo: "20 cartas" in rotulo and "normal" in rotulo)
encontrar(lambda rotulo: "frente da carta" in rotulo or "verso da carta" in rotulo)
print("APK instalado e tabuleiro de 20 cartas aberto em modo avião.")
