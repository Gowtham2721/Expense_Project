from django.db import models
from django.core.validators import MinValueValidator
from decimal import Decimal

# Create your models here.

class Expense(models.Model):
    date = models.DateField()
    time = models.TimeField()
    cost = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal("0.00"))],
        help_text="Please Type in the amount, e.g. 199.99",
    )
    item_description = models.CharField(
        max_length=500
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-date", "-time", "-id"]

    def __str__(self):
        return f"{self.date} {self.time} - {self.item_description} ({self.cost})"

