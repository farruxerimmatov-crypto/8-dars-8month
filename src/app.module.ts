import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { User } from './user/entities/user.entity';

@Module({
  imports: [ConfigModule.forRoot({envFilePath: ".env", isGlobal: true}),
    TypeOrmModule.forRoot({
   username: "postgres",
   host: "localhost",
   port: 5432,
   type: "postgres",
   password: String(process.env.DB_PASSWORD),
   database: String(process.env.DB_NAME),
   entities: [User],
   synchronize: true
  }),
    UserModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}