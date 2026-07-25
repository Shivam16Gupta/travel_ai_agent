import { Module } from '@nestjs/common';
import { ConfigurationModule } from './config/configuration.module';
import { PrismaModule } from './database/prisma.module';
import { HealthModule } from './health/health.module';
import { JobsModule } from './jobs/jobs.module';
import { AuthModule } from './modules/auth/auth.module';
import { SearchModule } from './modules/search/search.module';
import { BookingModule } from './modules/booking/booking.module';
import { PaymentModule } from './modules/payment/payment.module';
import { ItineraryModule } from './modules/itinerary/itinerary.module';
import { EmergencyModule } from './modules/emergency/emergency.module';
import { PlacesModule } from './modules/places/places.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { AiModule } from './modules/ai/ai.module';
import { RetrievalModule } from './modules/retrieval/retrieval.module';
import { ProviderAdaptersModule } from './modules/provider-adapters/provider-adapters.module';
import { McpBridgeModule } from './modules/protocol-adapters/mcp-bridge/mcp-bridge.module';

@Module({
  imports: [
    ConfigurationModule,
    PrismaModule,
    JobsModule,
    HealthModule,
    AuthModule,
    SearchModule,
    BookingModule,
    PaymentModule,
    ItineraryModule,
    EmergencyModule,
    PlacesModule,
    NotificationsModule,
    AiModule,
    RetrievalModule,
    ProviderAdaptersModule,
    McpBridgeModule,
  ],
})
export class AppModule {}
