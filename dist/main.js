import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureHttp } from './config/configure-http.js';
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    configureHttp(app);
    app.enableCors({
        origin: [
            'http://localhost:3005',
            'https://sprint-pilot.meetraj.online',
            'https://www.sprint-pilot.meetraj.online',
        ],
        allowedHeaders: ['Content-Type', 'Authorization', 'X-Workspace-Id'],
        exposedHeaders: ['X-Request-Id'],
    });
    app.enableShutdownHooks();
    await app.listen(app.get(ConfigService).getOrThrow('PORT'));
}
await bootstrap();
//# sourceMappingURL=main.js.map