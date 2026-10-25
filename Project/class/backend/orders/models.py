from django.db import models


# Create your models here.
class Orders(models.Model):
    objects = models.Manager()
    customer_id = models.CharField(max_length=255)
    order_date = models.DateField()
    order_id = models.IntegerField(primary_key=True)

    def __str__(self):
        return f"{self.order_id} - {self.customer_id}: {self.order_date}"

    class Meta: 
        db_table = "orders"