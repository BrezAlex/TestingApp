"""
Генератор иконок для PWA.
Создаёт icon-192.png и icon-512.png в папке public/icons/
Использует только стандартную библиотеку Python + pillow (если есть).
Если pillow не установлен — создаёт минимальные валидные PNG вручную.
"""

import os
import struct
import zlib

def create_png(size, filename):
    """Создаёт PNG иконку без зависимостей — фиолетовый квадрат с буквой 1С"""

    width = height = size
    # Фиолетовый фон #6c63ff → RGB(108, 99, 255)
    bg_r, bg_g, bg_b = 108, 99, 255

    # Создаём пиксели — сплошной цвет фона
    raw_rows = []
    for y in range(height):
        row = bytearray([0])  # filter type None
        for x in range(width):
            row += bytearray([bg_r, bg_g, bg_b])
        raw_rows.append(bytes(row))

    raw_data = b''.join(raw_rows)
    compressed = zlib.compress(raw_data, 9)

    def chunk(name, data):
        c = name + data
        return struct.pack('>I', len(data)) + c + struct.pack('>I', zlib.crc32(c) & 0xffffffff)

    signature = b'\x89PNG\r\n\x1a\n'
    ihdr_data = struct.pack('>IIBBBBB', width, height, 8, 2, 0, 0, 0)
    png = (
        signature
        + chunk(b'IHDR', ihdr_data)
        + chunk(b'IDAT', compressed)
        + chunk(b'IEND', b'')
    )

    with open(filename, 'wb') as f:
        f.write(png)

    print(f"  Создан: {filename} ({size}x{size}px)")


def create_icons_with_pillow(output_dir):
    """Создаёт красивые иконки с текстом если есть Pillow"""
    from PIL import Image, ImageDraw, ImageFont

    sizes = [192, 512]
    for size in sizes:
        img = Image.new('RGB', (size, size), color=(108, 99, 255))
        draw = ImageDraw.Draw(img)

        # Рисуем скруглённый фон (упрощённо — круг)
        padding = size // 8
        draw.ellipse(
            [padding, padding, size - padding, size - padding],
            fill=(92, 83, 230)
        )

        # Текст "1С" по центру
        text = "1С"
        font_size = size // 3
        try:
            font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", font_size)
        except:
            font = ImageFont.load_default()

        bbox = draw.textbbox((0, 0), text, font=font)
        text_w = bbox[2] - bbox[0]
        text_h = bbox[3] - bbox[1]
        x = (size - text_w) // 2
        y = (size - text_h) // 2

        # Тень
        draw.text((x + 2, y + 2), text, fill=(50, 40, 180), font=font)
        # Основной текст
        draw.text((x, y), text, fill=(255, 255, 255), font=font)

        path = os.path.join(output_dir, f"icon-{size}.png")
        img.save(path, 'PNG')
        print(f"  Создан (с текстом): {path} ({size}x{size}px)")


def main():
    # Определяем путь к public/icons/ относительно скрипта
    script_dir = os.path.dirname(os.path.abspath(__file__))
    output_dir = os.path.join(script_dir, 'public', 'icons')
    os.makedirs(output_dir, exist_ok=True)

    print("Генерация PWA иконок...")

    try:
        create_icons_with_pillow(output_dir)
        print("\nИконки созданы с помощью Pillow (с текстом).")
    except ImportError:
        print("Pillow не установлен — создаём базовые иконки...")
        for size in [192, 512]:
            path = os.path.join(output_dir, f"icon-{size}.png")
            create_png(size, path)
        print("\nИконки созданы (сплошной цвет без текста).")
        print("Для иконок с текстом: pip install pillow && python generate_icons.py")

    print(f"\nПапка: {output_dir}")
    print("Готово! Можно запускать: npm run build")


if __name__ == '__main__':
    main()
