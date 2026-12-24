from django.db import models


class Contact(models.Model):
    name = models.CharField('Имя', max_length=100)
    phone = models.CharField('Телефон', max_length=20)
    email = models.EmailField('Email', blank=True)
    note = models.TextField('Заметка', blank=True)

    def __str__(self):
        return self.name
