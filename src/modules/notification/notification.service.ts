
import { PrismaService } from './../../prisma/prisma.service';
import { Injectable, Controller, BadRequestException, NotFoundException } from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import { NotificationType, Prisma } from '@prisma/client';
import { GetNotificationsDto } from './dto/get-notification.dto';

@Injectable()
export class NotificationService {
  constructor(
    private readonly PrismaService: PrismaService
  ){}

  private generateNotificationTitle(type:NotificationType) : string {
    switch (type) {
      case NotificationType.ORDER_CREATED:
        return 'Thông báo đơn hàng mới';
      case NotificationType.SYSTEM:
        return 'Thông báo tin nhắn hệ thống';
      case NotificationType.SYSTEM:
        return 'Thông báo hệ thống';
      case NotificationType.FOLLOW_SHOP:
        return "Thông báo người theo dõi mới"
      case NotificationType.PAYMENT_SUCCESS:
        return "Thông báo thanh toán thành công"
      case NotificationType.SHOP_ADD_PRODUCT:
        return "Thông báo cửa hàng thêm sản phẩm mới"
      case NotificationType.WISHLIST_ADDED:
        return "Thông báo đã lưu sản phẩm yêu thích"
      default:
        return 'Thông báo mới';
    }

  }
  async createNotification(createNotificationDto: CreateNotificationDto) {
      const {
        userId,
        title,
        message,
        type,
        data,
      } = createNotificationDto;


      // Check for existing notification with the same message and type for the user within the last 5 minutes
      const fiveMinutesAgo = new Date(
        Date.now() - 5 * 60 * 1000,
      );


      // Tìm thông báo đã tồn tại với cùng userId, message, type và được tạo trong vòng 5 phút qua
      const existingNotification =
        await this.PrismaService.notification.findFirst({
          where: {
            userId,
            message,
            type,

            createdAt: {
              gte: fiveMinutesAgo,
            },
          },
        });

      // idempotent-safe
      if (existingNotification) {
        return existingNotification;
      }

      const notificationTitle =
        title ??
        this.generateNotificationTitle(type);

      return this.PrismaService.notification.create({
        data: {
          userId,
          title: notificationTitle,
          message,
          type,
          data,
        },
      });
    }

  async getNotificationsByUserId(
    userId: number,
    query: GetNotificationsDto,
  ) {

    // pagination
    const page = Math.max(query.page ?? 1, 1);

    const limit = Math.min(
      Math.max(query.limit ?? 10, 1),
      50,
    );

    const skip = (page - 1) * limit;

    // build where condition
    const where =
      this.buildNotificationWhereCondition(
        userId,
        query,
      );

    // query parallel
    const [notifications, total] =
      await Promise.all([

        this.PrismaService.notification.findMany({
          where,

          skip,
          take: limit,

          orderBy: {
            createdAt: 'desc',
          },

          select: {
            id: true,
            title: true,
            message: true,
            type: true,
            readAt: true,
            createdAt: true,

            user: {
              select: {
                id: true,
                name: true,
                avatar_url: true,
              },
            },
          },
        }),

        this.PrismaService.notification.count({
          where,
        }),
      ]);

    return {
      notifications:
        notifications.map((notify) =>
          this.mapNotificationResponse(notify),
        ),

      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1,
      },
    };
  }

  private buildNotificationWhereCondition(
    userId: number,
    query: GetNotificationsDto,
  ) {

    const where: Prisma.NotificationWhereInput = {
      userId,
    };

    // unread only
    if (query.unreadOnly) {
      where.readAt = null;
    }

    // type filter
    if (query.type) {
      where.type = query.type;
    }

    // keyword search
    if (query.keyword) {

      where.OR = [
        {
          title: {
            contains: query.keyword,
            mode: 'insensitive',
          },
        },

        {
          message: {
            contains: query.keyword,
            mode: 'insensitive',
          },
        },
      ];
    }

    return where;
  }

  private mapNotificationResponse(notify: any) {

    return {
      id: notify.id,

      title: notify.title,

      message: notify.message,

      type: notify.type,

      readAt: notify.readAt,

      createdAt:
        notify.createdAt.toISOString(),

      user: {
        id: notify.user.id,
        name: notify.user.name,
        avatarUrl: notify.user.avatar_url,
      },
    };
  }

  async findOne(id: string,userId:number) {
    //check if userId and id are provided
    if(userId == null) throw new BadRequestException('User ID is required');
    if(!id) throw new BadRequestException('Notification ID is required');

    //check if notification exists and belongs to the user
    const notifcation = await this.PrismaService.notification.findFirst({
      where: {
        id: id,
        userId,
      },
      select: {
        id: true,
        title: true,
        message: true,
        type: true,
        readAt: true,
        createdAt: true,
      }
    })
    if(!notifcation) throw new NotFoundException('Notification not found');

    // Mark as read if not already read
    if(!notifcation.readAt){
      await this.PrismaService.notification.update({
        where: {
          id: notifcation.id,
        },
        data: {
          readAt: new Date(),
        }
      })
      notifcation.readAt = new Date();
    }
    return notifcation;
  }

  update(id: number, updateNotificationDto: UpdateNotificationDto) {
    return `This action updates a #${id} notification`;
  }

  remove(id: number) {
    return `This action removes a #${id} notification`;
  }
}
