from django.db import models
from django.contrib.auth.models import AbstractUser
# Create your models here.
USER_ROLES= (
    ('admin','ADMIN'),
    ('teacher','TEACHER'),
    ('student','STUDENT')
)
class User(AbstractUser):
    role = models.CharField(max_length=80,choices=USER_ROLES)
    mobile_no = models.CharField(max_length=12)