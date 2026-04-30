import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';

@Controller('notification')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  // @Post()
  // create(@Body() createNotificationDto: CreateNotificationDto) {
  //   return this.notificationService.createNotification(createNotificationDto);
  // }

  @Get()
  findAll() {
    return this.notificationService.getNotificationsByUserId(1, { page: 1, limit: 10 });
  }

  @Get(':id')
  findOne(@Param('id') id: string,userId:number) {
    return this.notificationService.findOne(id,userId);
  }

  // @Patch(':id')
  // update(@Param('id') id: string,userId:number,@Body() updateNotificationDto: UpdateNotificationDto) {
  //   return this.notificationService.update(id,userId,updateNotificationDto);
  // }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.notificationService.remove(+id);
  }
}
