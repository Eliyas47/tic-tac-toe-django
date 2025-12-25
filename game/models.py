from django.db import models

# Create your models here.

class Score(models.Model):
    player_x = models.IntegerField(default=0)
    player_o = models.IntegerField(default=0)
    draws = models.IntegerField(default=0)

    def __str__(self):
        return "Scoreboard"
