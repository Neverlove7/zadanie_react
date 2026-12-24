from django.urls import path

from . import views

urlpatterns = [
    path('', views.contact_list, name='contact_list'),
    path('add/', views.contact_form, name='contact_add'),
    path('edit/<int:id>/', views.contact_form, name='contact_edit'),
    path('delete/<int:id>/', views.contact_delete, name='contact_delete'),
]
