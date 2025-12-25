from django.shortcuts import render

from game.models import Score

# Create your views here.
def index(request):
    score,created=Score.objects.get_or_create(id=1)
    return render(request,'game/index.html', {'score': score})