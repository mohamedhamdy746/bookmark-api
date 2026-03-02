import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BookmarksController } from './controllers/bookmarks.controller';
import { Bookmark, BookmarkSchema } from './schemas/bookmark.schema';
import { BookmarksService } from './services/bookmarks.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: Bookmark.name, schema: BookmarkSchema }])],
  controllers: [BookmarksController],
  providers: [BookmarksService],
})
export class BookmarksModule {}
