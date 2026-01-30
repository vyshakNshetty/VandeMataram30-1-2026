from rest_framework import serializers
from .models import *

class UserSerial(serializers.ModelSerializer):
    class Meta:
        model=Users
        fields=['id','email','password','role']
        extra_kwargs={'password':{'write_only':True}}
    
    def create(self, validated_data):
        request = self.context.get('request')
        if not request or not hasattr(request, 'user'):
            raise serializers.ValidationError('Invalid request context.')

        current_user = request.user
        password = validated_data.pop('password')
        new_user_role = validated_data['role']

    # Role limits
        if new_user_role == 'admin' and Users.objects.filter(role='admin').count() >= 3:
            raise serializers.ValidationError('User limit exceeded. You cannot create more than 3 admin users.')
        if new_user_role == 'staff' and Users.objects.filter(role='staff').count() >= 3:
            raise serializers.ValidationError('User limit exceeded. You cannot create more than 3 staff users.')

    # Permission check
        if current_user.role != 'admin':
            raise serializers.ValidationError('You are not allowed to do that.')

    # User creation
        user = Users(**validated_data)
        user.set_password(password)
        user.save()
        return user


class Youtube_linkSerial(serializers.ModelSerializer):
    class Meta:
        model=Youtube_Link
        fields='__all__'

class VolunteerExperienceSerial(serializers.ModelSerializer):
    class Meta:
        model=VolenteersExperience
        fields='__all__'
        

class GurukulamActSerial(serializers.ModelSerializer):
    class Meta:
        model=GurukulamActivities
        fields='__all__'

class AdrishyaGallerySerial(serializers.ModelSerializer):
    class Meta:
        model=AdrishyaGalleryImages
        fields=['id','image','date','des']
    
class GurukulamGallerySerial(serializers.ModelSerializer):
    class Meta:
        model=GurukulamGallery
        fields=['id','date','images','des']

class SteeringBoardTeamSerial(serializers.ModelSerializer):
    class Meta:
        model=SteeringTeam
        fields='__all__'
        
class TeamSerial(serializers.ModelSerializer):
    class Meta:
        model=Team
        fields='__all__'

class AdrishyaActImagesSerial(serializers.ModelSerializer):
    class Meta:
        model=AdrishyaActImages
        fields=['adrishya','images']

class ActivitiesesAdrishyaSerial(serializers.ModelSerializer):
    image=serializers.SerializerMethodField(read_only=True)
    class Meta:
        model=AdrishtyActivities
        fields=['id','title','des','image']
    
    def get_image(self,obj):
        if obj.adrishyaactivities_images:
            serializers_data=AdrishyaActImagesSerial(obj.adrishyaactivities_images.all(),many=True,context=self.context).data
            images=[item['images'] for item in serializers_data]
            return images
        return []

class homeActSerial(serializers.ModelSerializer):
    class Meta:
        model=HomepageActivites
        fields='__all__'

class Ourmodelbgserial(serializers.ModelSerializer):
    class Meta:
        model=ourmodelbg
        fields='__all__'
class Activitybgserial(serializers.ModelSerializer):
    class Meta:
        model=activitiesbg
        fields='__all__'
class Galleybgserial(serializers.ModelSerializer):
    class Meta:
        model=GalleryBg
        fields='__all__'
class Supportbgserial(serializers.ModelSerializer):
    class Meta:
        model=SupportBg
        fields='__all__'
class Aboutbgserial(serializers.ModelSerializer):
    class Meta:
        model=AboutBg
        fields='__all__'
class Contactbgserial(serializers.ModelSerializer):
    class Meta:
        model=ContactBg
        fields='__all__'
class homebgserial(serializers.ModelSerializer):
    class Meta:
        model=Homebg
        fields='__all__'

class VolunteersPostSerial(serializers.ModelSerializer):
    class Meta:
        model=Volunteers
        fields='__all__'


class AdrishyaVolunteersPostSerial(serializers.ModelSerializer):
    class Meta:
        model=AdrishyaVolunteers
        fields='__all__'


class ContactMessagesSerial(serializers.ModelSerializer):
    class Meta:
        model=Messages
        fields='__all__'
        
class ImageSerial(serializers.ModelSerializer):
    class Meta:
        model = MultiImageSection
        fields = ['id','images']


class NewsSerial(serializers.ModelSerializer):
    image_section = ImageSerial(read_only=True, many=True)

    uploading_images = serializers.ListField(
        child=serializers.ImageField(),
        allow_empty=True,
        write_only=True,
        required=False
    )

    class Meta:
        model = News
        fields = [
            'id',
            'news_name',
            'description',
            'date',
            'hyperlink',
            'image_section',
            'uploading_images'
        ]

    # 🔒 limit images to 5 (for create + update)
    def validate_uploading_images(self, images):
        if len(images) > 5:
            raise serializers.ValidationError({'error':"You can upload maximum 5 images only."})
        return images

    def create(self, validated_data):
        images = validated_data.pop('uploading_images', [])
        news = News.objects.create(**validated_data)

        for image in images:
            MultiImageSection.objects.create(news=news, images=image)

        return news

    def update(self, instance, validated_data):
        images = validated_data.pop('uploading_images', [])

        # update normal fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        # count existing images
        existing_count = instance.image_section.count()
        new_count = len(images)

        if existing_count + new_count > 5:
            raise serializers.ValidationError(
                f"Already {existing_count} images exist. You can upload only {5 - existing_count} more."
            )

        # add new images
        for image in images:
            MultiImageSection.objects.create(news=instance, images=image)

        return instance

        