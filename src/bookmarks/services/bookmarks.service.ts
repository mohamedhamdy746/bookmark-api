import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';
import { CreateDto } from '../dto/bookmark.dto';
import { UpdateDto } from '../dto/bookmark.dto';
import { Bookmark } from '../schemas/bookmark.schema';

@Injectable()
export class BookmarksService {
  constructor(
    @InjectModel(Bookmark.name) private readonly bookmarkModel: Model<Bookmark>,
  ) {}

  async create(createBookmarkDto: CreateDto) {
    const bookmark = new this.bookmarkModel(createBookmarkDto);
    return bookmark.save();
  }

  async findAll() {
    return this.bookmarkModel.find().exec();
  }

  async findOne(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid ID');
    }
    const bookmark = await this.bookmarkModel.findById(id).exec();
    if (!bookmark) {
      throw new NotFoundException('Bookmark not found');
    }
    return bookmark;
  }

  async update(id: string, updateBookmarkDto: UpdateDto) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid ID');
    }
    const bookmark = await this.bookmarkModel
      .findByIdAndUpdate(id, updateBookmarkDto, {
        new: true,
        runValidators: true,
      })
      .exec();
    if (!bookmark) {
      throw new NotFoundException('Bookmark not found');
    }
    return bookmark;
  }

  async remove(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid ID');
    }
    const bookmark = await this.bookmarkModel.findByIdAndDelete(id).exec();
    if (!bookmark) {
      throw new NotFoundException('Bookmark not found');
    }
    return bookmark;
  }
}
