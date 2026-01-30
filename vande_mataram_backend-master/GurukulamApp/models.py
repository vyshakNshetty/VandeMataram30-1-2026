from django.db import models
from django.core.exceptions import ValidationError
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django_resized import ResizedImageField


class UserManager(BaseUserManager):
    def create_user(self, email, password=None, role='staff'):
        if not email:
            raise ValueError("Users must have an email")
        email = self.normalize_email(email)
        user = self.model(email=email, role=role)
        user.set_password(password)
        user.save()
        return user

    def create_superuser(self, email, password):
        return self.create_user(email, password, role='admin')


class Users(AbstractBaseUser, PermissionsMixin):
    ROLE_CHOICES = (('admin', 'Admin'), ('staff', 'Staff'))
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=10, choices=ROLE_CHOICES)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=True)
    objects = UserManager()
    USERNAME_FIELD = 'email'

    def __str__(self):
        return f"{self.email} ({self.role})"
    
class Youtube_Link(models.Model):
    video_link=models.CharField(max_length=255)
    title=models.CharField(max_length=60)
    def save(self, *args, **kwargs):
        if not self.pk and Youtube_Link.objects.exists():
            raise ValidationError("Only one Homebg instance allowed.")
        return super(Youtube_Link, self).save(*args, **kwargs)


class News(models.Model):
    news_name = models.CharField(max_length=60)
    description = models.TextField()
    date = models.DateField()
    hyperlink=models.CharField(max_length=150,null=True,blank=True)

    def __str__(self):
        return self.news_name

class MultiImageSection(models.Model):
    news=models.ForeignKey(News,on_delete=models.CASCADE,related_name='image_section')
    images=ResizedImageField(
        upload_to='news',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
    
    )
    
    def __str__(self):
        return self.news.news_name

class GurukulamActivities(models.Model):
    title = models.CharField(max_length=60)
    image = ResizedImageField(
        upload_to='gurukulam_activities',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
    
    )
    des = models.TextField()

    def __str__(self):
        return self.title


class GurukulamGallery(models.Model):
    images = ResizedImageField(
        upload_to="images_gurukulam_gallery",
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
    
    )
    date = models.DateField()
    des=models.CharField(max_length=70,null=True,blank=True)
    def __str__(self):
        return f"Gurukulam Gallery Image {self.pk}"


class AdrishyaGalleryImages(models.Model):
    image = ResizedImageField(
        upload_to='AdrishyaGallery',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
    )
    date = models.DateField()
    des=models.CharField(max_length=70,null=True,blank=True)

    def __str__(self):
        return f"Adrishya Gallery Image {self.pk}"


class Team(models.Model):
    name = models.CharField(max_length=80)
    designation = models.TextField()
    des = models.TextField()
    image = ResizedImageField(
        upload_to='team_images',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
    )

    def __str__(self):
        return self.name


class SteeringTeam(models.Model):
    name = models.CharField(max_length=70)
    image = ResizedImageField(
        upload_to='steeringBoardTeam',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
    )
    designation=models.CharField(max_length=60)

    def __str__(self):
        return self.name


class AdrishtyActivities(models.Model):
    title = models.CharField(max_length=60)
    des = models.TextField()

    def __str__(self):
        return self.title


class AdrishyaActImages(models.Model):
    adrishya = models.ForeignKey(
        AdrishtyActivities, on_delete=models.CASCADE, related_name='adrishyaactivities_images'
    )
    images = ResizedImageField(
        upload_to='adrishya/activities',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
         
    )

    def __str__(self):
        return self.adrishya.title


class HomepageActivites(models.Model):
    tittle = models.CharField(max_length=70)
    des = models.TextField()
    image = ResizedImageField(
        upload_to='activites_image',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
         
    )

    def __str__(self):
        return self.tittle


class Homebg(models.Model):
    bg = ResizedImageField(
        upload_to='bg-images',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
         
    )

    def save(self, *args, **kwargs):
        if not self.pk and Homebg.objects.exists():
            raise ValidationError("Only one Homebg instance allowed.")
        return super(Homebg, self).save(*args, **kwargs)

    def __str__(self):
        return "Homepage Background"


class ourmodelbg(models.Model):
    bg = ResizedImageField(
        upload_to='bg-images',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
         
    )

    def save(self, *args, **kwargs):
        if not self.pk and ourmodelbg.objects.exists():
            raise ValidationError("Only one Homebg instance allowed.")
        return super(ourmodelbg, self).save(*args, **kwargs)

    def __str__(self):
        return "ourmodel Background"


class activitiesbg(models.Model):
    bg = ResizedImageField(
        upload_to='bg-images',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
         
    )

    def save(self, *args, **kwargs):
        if not self.pk and activitiesbg.objects.exists():
            raise ValidationError("Only one Homebg instance allowed.")
        return super(activitiesbg, self).save(*args, **kwargs)

    def __str__(self):
        return "activitiesbg Background"


class GalleryBg(models.Model):
    bg = ResizedImageField(
        upload_to='bg-images',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
         
    )

    def save(self, *args, **kwargs):
        if not self.pk and GalleryBg.objects.exists():
            raise ValidationError("Only one Homebg instance allowed.")
        return super(GalleryBg, self).save(*args, **kwargs)

    def __str__(self):
        return "GalleryBg Background"


class SupportBg(models.Model):
    bg = ResizedImageField(
        upload_to='bg-images',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
         
    )

    def save(self, *args, **kwargs):
        if not self.pk and SupportBg.objects.exists():
            raise ValidationError("Only one Homebg instance allowed.")
        return super(SupportBg, self).save(*args, **kwargs)

    def __str__(self):
        return "SupportBg Background"


class AboutBg(models.Model):
    bg = ResizedImageField(
        upload_to='bg-images',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
         
    )

    def save(self, *args, **kwargs):
        if not self.pk and AboutBg.objects.exists():
            raise ValidationError("Only one Homebg instance allowed.")
        return super(AboutBg, self).save(*args, **kwargs)

    def __str__(self):
        return "AboutBg Background"


class ContactBg(models.Model):
    bg = ResizedImageField(
        upload_to='bg-images',
        size=[1600, 1600],
        quality=75,
        force_format='JPEG',
         
    )

    def save(self, *args, **kwargs):
        if not self.pk and ContactBg.objects.exists():
            raise ValidationError("Only one Homebg instance allowed.")
        return super(ContactBg, self).save(*args, **kwargs)

    def __str__(self):
        return "ContactBg Background"


class Volunteers(models.Model):
    email = models.EmailField()
    name = models.CharField(max_length=200)
    des = models.TextField()
    date = models.DateTimeField(auto_now_add=True)
    phone_number=models.CharField(max_length=15,blank=True,null=True)

    def __str__(self):
        return self.name


class AdrishyaVolunteers(models.Model):
    email = models.EmailField()
    name = models.CharField(max_length=200)
    des = models.TextField()
    how_you_contribute = models.TextField()
    date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Messages(models.Model):
    name = models.CharField(max_length=70)
    email = models.EmailField()
    subject = models.TextField()
    message = models.TextField()
    date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.subject


class VolenteersExperience(models.Model):
    name=models.CharField(max_length=100)
    role = models.CharField(max_length=150,blank=True,null=True)
    experience=models.TextField()
    city=models.TextField()
    years_of_experience=models.CharField(max_length= 50)

    def __str__(self):
        return self.name
