from django.http.response import JsonResponse
from django.template import loader
from .models import Orders

var = {
  'name': 'kupre'
}

def orders(request):
    all_orders = list(Orders.objects.values())

    return JsonResponse(all_orders, safe=False)

