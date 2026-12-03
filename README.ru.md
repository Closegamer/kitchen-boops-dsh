<p align="center"><img src="assets/logo.png" width="140" alt="Kitchen Boops"></p>

<h1 align="center">Kitchen Boops для DeepSeek Harness</h1>

<p align="center">
  <b>Три гудка, когда ответ готов.</b><br>
  Плагин DeepSeek Harness: играет три коротких звука, когда агент заканчивает ответ, чтобы результат было слышно из другой комнаты.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e?style=flat-square" alt="Лицензия: MIT"></a>
  <img src="https://img.shields.io/badge/DeepSeek%20Harness-0.2.x-4D6BFE?style=flat-square" alt="DeepSeek Harness 0.2.x">
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-06b6d4?style=flat-square" alt="Windows, macOS, Linux">
  <img src="https://img.shields.io/badge/telemetry-none-ef4444?style=flat-square" alt="Без телеметрии">
</p>

<p align="center">
  <a href="README.md">English</a> | <b>Русский</b>
</p>

Это плагин DeepSeek Harness, а не skill. Он слушает события завершения сессии, и вручную ничего вызывать не нужно.

## Описание

1. Играет три коротких нисходящих гудка, когда агент заканчивает ответ.
2. Генерирует звук локально в виде небольшого WAV. Без сети, аккаунта и телеметрии.
3. Работает на Windows, macOS и Linux.
4. Пользователю не нужны Node, npm и сборка. Плагин загружает DeepSeek Harness.

Автор: Александр Григорьев (Closegamer)

## Требования

- DeepSeek Harness со стандартным профилем desktop или web.
- Звуковое устройство вывода на машине, где работает DeepSeek Harness.
- Сеть нужна только для первой установки из GitHub.

## Установка

### Через страницу Plugins (рекомендуется)

1. Откройте DeepSeek Harness.
2. Откройте **Plugins** в боковой панели.
3. Нажмите **Add plugin** или **Install**.
4. Вставьте адрес репозитория:

```text
https://github.com/Closegamer/kitchen-boops-dsh
```

5. Нажмите **Install**. Менеджер плагинов добавит пакет в профиль и включит bundle.
6. Начните новый чат и задайте вопрос. Когда ответ будет готов, прозвучат три гудка.

При включённой горячей перезагрузке плагин загрузится сразу. Иначе перезапустите DeepSeek Harness.

### Ручная установка в профиль (для продвинутых)

1. Добавьте пакет в профиль:

```powershell
dsh plugin --profile desktop add github:Closegamer/kitchen-boops-dsh
```

2. Добавьте `kitchen-boops-dsh` в `dsh.profile.bundles` в `%USERPROFILE%\.dsh\profiles\desktop\package.json`:

```json
{
  "dsh": {
    "profile": {
      "bundles": [
        "@deepseek-ai/dsh-base",
        "@deepseek-ai/dsh-web-app",
        "kitchen-boops-dsh"
      ]
    }
  }
}
```

3. Перезапустите DeepSeek Harness.

## Настройка

Bundle задаёт значения по умолчанию. Чтобы их изменить, переопределите строку `kitchen-boops` в `cordis.patch.yml` профиля:

```yaml
- id: kitchen-boops
  config:
    count: 3
    frequency: 500
    durationMs: 180
    gapMs: 110
    debounceMs: 3000
```

| Параметр | По умолчанию | Диапазон | Значение |
| --- | --- | --- | --- |
| `count` | 3 | 1-10 | Количество гудков на ответ |
| `frequency` | 500 | 100-3000 | Тон в Гц, только Windows |
| `durationMs` | 180 | 60-2000 | Длина одного гудка |
| `gapMs` | 110 | 0-2000 | Тишина между гудками |
| `debounceMs` | 3000 | 0-60000 | Минимальное время между наборами |
| `enabled` | true | boolean | Выключить звук, не удаляя плагин |

## Проверка

Задайте агенту вопрос и подождите. Когда ответ будет готов, прозвучат три гудка.

## Как это устроено

1. Плагин слушает событие `session/event`.
2. Когда ход завершается готовым ответом, плагин создаёт короткий WAV с тремя нисходящими гудками и проигрывает его в отдельном процессе.
3. Debounce не даёт звукам наслаиваться от субагентов и быстрых повторов.

Звук работает по принципу best effort. Ошибки никогда не ломают сессию.

## Платформы

1. Windows: `System.Media.SoundPlayer`, звук через устройство по умолчанию.
2. macOS: `afplay`.
3. Linux: `paplay` или `aplay`. Установите один из них для надёжного звука.

## Ограничения

1. Выключенный звук, низкая громкость или отключённое устройство вывода означают отсутствие гудка.
2. Звук играет в конце всего хода, а не после каждого промежуточного шага инструмента.
3. Удалённая сессия или SSH может не передавать звук на локальную машину.
4. На Windows первый гудок может появиться на долю секунды позже, потому что сначала запускается PowerShell.
5. Плагин не может знать, действительно ли вы на кухне.

## Удаление

Откройте **Plugins**, откройте плагин и нажмите **Remove**. При ручной установке уберите имя пакета из `dsh.profile.bundles` и выполните:

```powershell
dsh plugin --profile desktop remove kitchen-boops-dsh
```

## Лицензия

MIT. См. [LICENSE](LICENSE).

---

writtenBy('Closegamer', 2026)
