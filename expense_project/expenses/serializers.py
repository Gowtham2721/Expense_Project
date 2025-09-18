from rest_framework import serializers
from .models import Expense
from decimal import Decimal

class ExpenseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Expense
        fields = ("id", "date", "time", "cost", "item_description", "created_at", "updated_at")
    
    def validate_cost(self, value):
        if value < Decimal("0.00"):
            raise serializers.ValidationError("Cost must be zero or positive.")
        return value
