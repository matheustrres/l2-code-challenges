import { Module } from '@nestjs/common';
import { PackagingModule } from './packaging/packaging.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    PackagingModule,
    AuthModule,
  ],
})
export class AppModule {}