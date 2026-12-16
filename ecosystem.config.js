module.exports = {
  apps: [
    {
      name: "panacea-medcare-dental-au",
      cwd: "/root/panacea-medcare-dental-au",
      script: "npm",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 7002
      },
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "800M",
      error_file: "/root/.pm2/logs/panacea-medcare-dental-au-error.log",
      out_file: "/root/.pm2/logs/panacea-medcare-dental-au-out.log",
      log_date_format: "DD/MM/YYYY HH:mm:ss"
    }
  ]
};
