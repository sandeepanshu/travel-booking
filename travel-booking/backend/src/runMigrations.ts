import { AppDataSource } from './data-source';

async function run(){
  await AppDataSource.initialize();
  console.log('Connected — run your SQL migrations (we provide SQL files in infra/mysql)');
  await AppDataSource.destroy();
}

run().catch(e => { console.error(e); process.exit(1); });
