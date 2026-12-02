<?php

declare(strict_types=1);

error_reporting(E_ALL & ~E_DEPRECATED);

if ($argc < 4) {
    fwrite(STDERR, "usage: register-runner.php <register.php> <server-b64> <body-file>\n");
    exit(2);
}

$registerPath = $argv[1];
$server = json_decode(base64_decode($argv[2], true), true);
if (!is_array($server)) {
    fwrite(STDERR, "bad server payload\n");
    exit(2);
}

foreach ($server as $key => $value) {
    $_SERVER[$key] = $value;
}

$body = file_get_contents($argv[3]);
if ($body === false) {
    $body = '';
}

stream_wrapper_unregister('php');
stream_wrapper_register('php', Imp06PhpStreamWrapper::class);
Imp06PhpStreamWrapper::$stdin = $body;

ob_start();
register_shutdown_function(static function (): void {
    $bodyOut = (string) ob_get_contents();
    ob_end_clean();
    $status = http_response_code();
    if (!is_int($status) || $status < 100) {
        $status = 200;
    }
    echo "HTTP_STATUS:{$status}\n";
    echo $bodyOut;
});

try {
    require $registerPath;
} catch (Throwable $e) {
    ob_end_clean();
    fwrite(STDERR, $e->getMessage());
    exit(1);
}

final class Imp06PhpStreamWrapper
{
    public static string $stdin = '';

    public $context;

    /** @var resource */
    private $handle;

    /** @return resource|false */
    public function stream_open(string $path, string $mode, int $options, ?string &$opened_path)
    {
        if ($path === 'php://input') {
            $this->handle = fopen('data://text/plain;base64,' . base64_encode(self::$stdin), 'r');
            if ($this->handle === false) {
                return false;
            }

            return true;
        }

        if ($path === 'php://memory' || $path === 'php://temp') {
            $this->handle = fopen('data://text/plain,', 'r+');
            if ($this->handle === false) {
                return false;
            }

            return true;
        }

        return false;
    }

    /**
     * @param array<int, mixed> $count
     */
    public function stream_read(int $count)
    {
        return fread($this->handle, $count);
    }

    public function stream_eof(): bool
    {
        return feof($this->handle);
    }

    public function stream_stat()
    {
        return fstat($this->handle);
    }
}