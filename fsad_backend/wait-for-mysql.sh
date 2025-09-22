#!/bin/sh
# wait-for-mysql.sh

set -e

host="$1"
shift
cmd="$@"

echo "Waiting for MySQL at $host..."

# Loop until MySQL is ready, with a timeout
TIMEOUT=60
until mysql -h "$host" -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" -e 'select 1' &> /dev/null || [ $TIMEOUT -eq 0 ]; do
  echo "MySQL is unavailable or not ready - sleeping"
  sleep 3
  TIMEOUT=$((TIMEOUT-3))
done

if [ $TIMEOUT -eq 0 ]; then
  echo "MySQL did not become ready within the timeout period."
  exit 1
fi

sleep 5 # Add a small delay to ensure MySQL is fully initialized

echo "MySQL is up - starting backend"
exec $cmd