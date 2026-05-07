Package.describe({
  name: 'smardo:synced-cron',
  version: '3.0.2',
  summary: 'Define and run scheduled jobs across multiple servers (Meteor 3 async fork)',
  git: 'https://github.com/smardo/smardo-synced-cron',
});

Npm.depends({
  later: '1.2.0',
});

Package.onUse(function(api) {
  api.versionsFrom(['2.16', '3.0']);
  api.use(['meteor', 'underscore', 'check', 'mongo', 'logging'], 'server');
  api.addFiles('synced-cron-server.js', 'server');
  api.export('SyncedCron', 'server');
});
