import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/user/user.module';
import { DatabaseModule } from './database/database.module';
// import { PrismaService } from './prisma/prisma.service'; // Removed, used via PrismaModule
import { AuthModule } from './modules/auth/auth.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { WarehouseModule } from './modules/warehouse/warehouse.module';
import { RedisModule } from './config/redis.module';
import { AddressModule } from './modules/address/address.module';
import { ScheduleModule } from '@nestjs/schedule';
import { TagsModule } from './modules/tags/tags.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { ProviderModule } from './modules/provider/provider.module';
import { ProductsModule } from './modules/products/products.module';
import { ShopModule } from './modules/shop/shop.module';
import { PrismaModule } from './prisma/prisma.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { EmployerModule } from './modules/employer/employer.module';

import { ProductSearchModule } from './modules/product-search/product-search.module';
import { CommentsModule } from './modules/comments/comments.module';
import { VariantModule } from './modules/variant/variant.module';
import { AttributeModule } from './modules/attribute/attribute.module';
import { CartModule } from './modules/cart/cart.module';
import { FollowShopModule } from './modules/follow-shop/follow-shop.module';
import { VoucherModule } from './modules/voucher/voucher.module';
import { WishlistModule } from './modules/wishlist/wishlist.module';
<<<<<<< HEAD
import { NotificationModule } from './modules/notification/notification.module';
=======
>>>>>>> c3e22d258e7e0386723b9ea269b29e56c79fae23

@Module({
  imports: [
    RedisModule,
    UserModule,
    DatabaseModule,
    AuthModule,
    InventoryModule,
    WarehouseModule,
    AddressModule,
    ScheduleModule.forRoot(),
    TagsModule,
    CategoriesModule,
    ProviderModule,
    ProductsModule,
    ShopModule,
    PrismaModule,
    CloudinaryModule,
    EmployerModule,
    ProductSearchModule,
    CommentsModule,
    VariantModule,
    AttributeModule,
    CartModule,
    FollowShopModule,
    VoucherModule,
    WishlistModule,
<<<<<<< HEAD
    NotificationModule,
=======
>>>>>>> c3e22d258e7e0386723b9ea269b29e56c79fae23
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
