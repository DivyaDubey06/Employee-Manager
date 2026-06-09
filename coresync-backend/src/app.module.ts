// NestJS App Module
import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { EmployeesModule } from './employees/employees.module';
import { ProjectsModule } from './projects/projects.module';
import { AttendanceModule } from './attendance/attendance.module';
import { PerformanceModule } from './performance/performance.module';
import { ChatModule } from './chat/chat.module';
import { SuggestionsModule } from './suggestions/suggestions.module';

@Module({
  imports: [
    AuthModule,
    EmployeesModule,
    ProjectsModule,
    AttendanceModule,
    PerformanceModule,
    ChatModule,
    SuggestionsModule,
  ],
})
export class AppModule {}
