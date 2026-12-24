from django.db.models import Q
from django.shortcuts import get_object_or_404, redirect, render

from .forms import ContactForm
from .models import Contact


def contact_list(request):
    q = request.GET.get('q', '')
    contacts = Contact.objects.order_by('name')
    if q:
        contacts = contacts.filter(Q(name__icontains=q) | Q(phone__icontains=q))
    return render(request, 'contacts/contact_list.html', {'contacts': contacts, 'q': q})


def contact_form(request, id=None):
    contact = None
    if id:
        contact = get_object_or_404(Contact, id=id)

    if request.method == 'POST':
        form = ContactForm(request.POST, instance=contact)
        if form.is_valid():
            form.save()
            return redirect('contact_list')
    else:
        form = ContactForm(instance=contact)
    return render(request, 'contacts/contact_form.html', {'form': form})


def contact_delete(request, id):
    contact = get_object_or_404(Contact, id=id)
    if request.method == 'POST':
        contact.delete()
        return redirect('contact_list')
    return render(request, 'contacts/contact_delete.html', {'contact': contact})
