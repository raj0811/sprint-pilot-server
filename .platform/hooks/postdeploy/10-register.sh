#!/bin/bash
set -euo pipefail
token=$(curl -fsS -X PUT -H 'X-aws-ec2-metadata-token-ttl-seconds: 60' http://169.254.169.254/latest/api/token)
metadata() { curl -fsS -H "X-aws-ec2-metadata-token: $token" "http://169.254.169.254/latest/meta-data/$1"; }
ip=$(metadata local-ipv4)
region=$(metadata placement/region)
service=$(/opt/elasticbeanstalk/bin/get-config environment -k DISCOVERY_SERVICE)
curl -fsS --retry 15 --retry-all-errors --retry-delay 3 http://127.0.0.1/api/v1/health >/dev/null
aws servicediscovery register-instance --region "$region" --service-id "$service" --instance-id primary --attributes "AWS_INSTANCE_IPV4=$ip,AWS_INSTANCE_PORT=80"
