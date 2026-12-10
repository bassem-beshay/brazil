from django.contrib import admin
from .models import (
    Category, Tour, TourImage, TourPackage, TourDepartureDate, TourLandPrice, TourAirfare,
    Hotel, HotelImage, Room, Vehicle, Review, Wishlist,
)

class TourImageInline(admin.TabularInline):
    model = TourImage
    extra = 2

class TourPackageInline(admin.TabularInline):
    model = TourPackage
    extra = 1


class TourDepartureDateInline(admin.TabularInline):
    model = TourDepartureDate
    extra = 1
    fields = ('start_date', 'surcharge_percent', 'is_active', 'display_order')
    ordering = ('start_date', 'display_order')


class TourLandPriceInline(admin.StackedInline):
    model = TourLandPrice
    extra = 0


class TourAirfareInline(admin.StackedInline):
    model = TourAirfare
    extra = 0

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'icon')
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Tour)
class TourAdmin(admin.ModelAdmin):
    list_display = (
        'name', 'category', 'city', 'base_price', 'includes_flight', 'is_multi_destination',
        'is_vip', 'featured', 'is_active', 'display_order',
    )
    list_filter = (
        'category', 'city', 'difficulty', 'includes_flight', 'is_multi_destination',
        'is_vip', 'featured', 'is_active',
    )
    search_fields = ('name', 'description')
    prepopulated_fields = {'slug': ('name',)}
    inlines = [
        TourImageInline,
        TourPackageInline,
        TourDepartureDateInline,
        TourLandPriceInline,
        TourAirfareInline,
    ]

@admin.register(TourPackage)
class TourPackageAdmin(admin.ModelAdmin):
    list_display = ('title', 'tour', 'start_date', 'end_date', 'price_per_person', 'available_spots', 'status')
    list_filter = ('status', 'start_date', 'tour')


@admin.register(TourDepartureDate)
class TourDepartureDateAdmin(admin.ModelAdmin):
    list_display = ('tour', 'start_date', 'surcharge_percent', 'is_active', 'display_order')
    list_filter = ('is_active', 'start_date', 'tour')
    search_fields = ('tour__name',)

class HotelImageInline(admin.TabularInline):
    model = HotelImage
    extra = 2

class RoomInline(admin.TabularInline):
    model = Room
    extra = 2

@admin.register(Hotel)
class HotelAdmin(admin.ModelAdmin):
    list_display = ('name', 'city', 'star_rating', 'featured')
    list_filter = ('city', 'star_rating', 'featured')
    prepopulated_fields = {'slug': ('name',)}
    inlines = [HotelImageInline, RoomInline]

@admin.register(Room)
class RoomAdmin(admin.ModelAdmin):
    list_display = ('name', 'hotel', 'price_per_night', 'capacity', 'quantity_available')
    list_filter = ('hotel', 'capacity')

@admin.register(Vehicle)
class VehicleAdmin(admin.ModelAdmin):
    list_display = ('name', 'type', 'price_per_day', 'capacity')
    list_filter = ('type', 'capacity')

@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ('user', 'rating', 'approved', 'tour', 'hotel', 'created_at')
    list_filter = ('rating', 'approved', 'created_at')
    actions = ['approve_reviews']

    def approve_reviews(self, request, queryset):
        queryset.update(approved=True)

@admin.register(Wishlist)
class WishlistAdmin(admin.ModelAdmin):
    list_display = ('user', 'tour', 'created_at')
