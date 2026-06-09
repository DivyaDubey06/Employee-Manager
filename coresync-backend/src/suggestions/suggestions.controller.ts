// CoreSync AI - Suggestions & Cybercrime Reports Controller
import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';

@Controller('suggestions')
export class SuggestionsController {
  
  // List of mock records for reference
  private reports = [
    {
      id: 'r-001',
      title: 'Dark Mode Contrast Issue',
      description: 'The charts in dark mode have low contrast for sage green lines.',
      type: 'UI_ISSUE',
      status: 'OPEN',
      reporterName: 'John Doe',
      createdAt: new Date().toISOString()
    },
    {
      id: 'r-002',
      title: 'Suspicious IP Login Attempt Blocked',
      description: 'Multiple failed logins detected from outside corporate range.',
      type: 'CYBERCRIME_ALERT',
      status: 'UNDER_INVESTIGATION',
      reporterName: 'SYSTEM',
      createdAt: new Date().toISOString()
    }
  ];

  @Post()
  async submitReport(@Body() dto: { title: string; description: string; type: string; reporterId: string; reporterName: string }) {
    const newReport = {
      id: `r-0${this.reports.length + 1}`,
      title: dto.title,
      description: dto.description,
      type: dto.type,
      status: dto.type === 'CYBERCRIME_ALERT' || dto.type === 'SECURITY_INCIDENT' ? 'UNDER_INVESTIGATION' : 'OPEN',
      reporterName: dto.reporterName || 'Anonymous',
      createdAt: new Date().toISOString()
    };
    this.reports.push(newReport);
    return { success: true, data: newReport };
  }

  @Get()
  async getReports() {
    return this.reports;
  }
}
