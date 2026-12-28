import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureHttp } from './config/configure-http.js';
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    configureHttp(app);
    app.enableShutdownHooks();
    await app.listen(app.get(ConfigService).getOrThrow('PORT'));
}
await bootstrap();
//# sourceMappingURL=main.js.map