from logging import log
from rest_framework import viewsets, filters
from .models import Expense
from .serializers import ExpenseSerializer

# Create your views here.

class ExpenseViewSet(viewsets.ModelViewSet):
    queryset = Expense.objects.all().order_by('-date', '-time')
    serializer_class = ExpenseSerializer

    # basic search & ordering
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["item_description"]
    ordering_fields = ["date", "time", "cost", "created_at"]

    def get_queryset(self):
        #log.info("get_queryset")
        qs = super().get_queryset()
        date = self.request.query_params.get("date")
        date_from = self.request.query_params.get("date_from")
        date_to = self.request.query_params.get("date_to")

        if date:
            qs = qs.filter(date=date)
        if date_from:
            qs = qs.filter(date__gte=date_from)
        if date_to:
            qs = qs.filter(date__lte=date_to)
        
        return qs