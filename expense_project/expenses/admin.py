from django.contrib import admin
from .models import Expense

# Register your models here.
@admin.register(Expense)
class ExpenseAdmin(admin.ModelAdmin):
    list_display = ("id", "date", "time", "cost", "item_description", "created_at")
    search_fields = ("item_description",)
    list_filter = ("date",)
    ordering = ("-date", "-time", "-id")
