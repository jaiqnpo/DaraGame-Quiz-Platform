module.exports = {
  apps: [{
    name: 'daragame-quiz-server',
    script: './server/index.js',
    cwd: '/var/www/daragame-quiz',
    instances: 1,
    exec_mode: 'fork',
    env: {
      NODE_ENV: 'production',
      PORT: 5000
    },
    error_file: '/var/log/pm2/daragame-quiz-error.log',
    out_file: '/var/log/pm2/daragame-quiz-out.log',
    log_file: '/var/log/pm2/daragame-quiz-combined.log',
    time: true,
    watch: false,
    max_memory_restart: '1G',
    node_args: '--max-old-space-size=1024'
  }]
};