from django.shortcuts import render
from django.http import HttpResponse
from django.http import HttpResponse
from rest_framework.viewsets import ModelViewSet
from .models import *
from .serializers import *
from .permissions import *
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.decorators import APIView
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.contrib.auth import authenticate
from rest_framework.generics import DestroyAPIView


class UserViews(ModelViewSet):
    queryset=Users.objects.all()
    serializer_class=UserSerial
    permission_classes=[IsAdmin]

class YoutubeViews(ModelViewSet):
    queryset=Youtube_Link.objects.all()
    serializer_class=Youtube_linkSerial
    permission_classes=[IsAdminOrReadOnly]

class VoluenteerExperienceViews(ModelViewSet):
    queryset=VolenteersExperience.objects.all()
    serializer_class=VolunteerExperienceSerial
    # permission_classes=[IsAdminOrReadOnly]

class NewsView(ModelViewSet):
    queryset=News.objects.all()
    serializer_class=NewsSerial
    permission_classes=[IsAdminOrReadOnly]
    


class GurukulamActivityViews(ModelViewSet):
    queryset=GurukulamActivities.objects.all()
    serializer_class=GurukulamActSerial
    permission_classes=[IsAdminOrReadOnly]

class GurukulamGalleryViews(ModelViewSet):
    queryset=GurukulamGallery.objects.all().order_by('-id')
    serializer_class=GurukulamGallerySerial
    permission_classes=[IsAdminOrReadOnly]

class AdrishyaGalleryViews(ModelViewSet):
    queryset=AdrishyaGalleryImages.objects.all().order_by('-id')
    serializer_class=AdrishyaGallerySerial
    permission_classes=[IsAdminOrReadOnly]


class TeamViews(ModelViewSet):
    queryset=Team.objects.all()
    serializer_class=TeamSerial
    permission_classes=[IsAdminOrReadOnly]


class SteeringBoardTeamViews(ModelViewSet):
    queryset=SteeringTeam.objects.all()
    serializer_class=SteeringBoardTeamSerial
    permission_classes=[IsAdminOrReadOnly]

class AdrishyaActView(ModelViewSet):
    queryset=AdrishtyActivities.objects.all()
    serializer_class=ActivitiesesAdrishyaSerial
    permission_classes=[IsAdminOrReadOnly]

class AdrishyaActimageViews(ModelViewSet):
    queryset=AdrishyaActImages.objects.all()
    serializer_class=AdrishyaActImagesSerial
    permission_classes=[IsAdminOrReadOnly]

class HomeActViews(ModelViewSet):
    queryset=HomepageActivites.objects.all()
    serializer_class=homeActSerial
    permission_classes=[IsAdminOrReadOnly]

class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserSerial(request.user)
        return Response(serializer.data)

class homebgViews(ModelViewSet):
    queryset=Homebg.objects.all()
    serializer_class=homebgserial
    permission_classes=[IsAdminOrReadOnly]
    
class ourmodelbgViews(ModelViewSet):
    queryset=ourmodelbg.objects.all()
    serializer_class=Ourmodelbgserial
    permission_classes=[IsAdminOrReadOnly]

class ActivitybgViews(ModelViewSet):
    queryset=activitiesbg.objects.all()
    serializer_class=Activitybgserial
    permission_classes=[IsAdminOrReadOnly]

class GallerybgViews(ModelViewSet):
    queryset=GalleryBg.objects.all()
    serializer_class=Galleybgserial
    permission_classes=[IsAdminOrReadOnly]

class SupportbgViews(ModelViewSet):
    queryset=SupportBg.objects.all()
    serializer_class=Supportbgserial
    permission_classes=[IsAdminOrReadOnly]

class AboutbgViews(ModelViewSet):
    queryset=AboutBg.objects.all()
    serializer_class=Aboutbgserial
    permission_classes=[IsAdminOrReadOnly]

class ContactbgViews(ModelViewSet):
    queryset=ContactBg.objects.all()
    serializer_class=Contactbgserial
    permission_classes=[IsAdminOrReadOnly]
    

class VolunteersPostViews(ModelViewSet):
    queryset=Volunteers.objects.all()
    serializer_class=VolunteersPostSerial
    permission_classes=[isvisitor]

class adrishyaVolunteersViews(ModelViewSet):
    queryset=AdrishyaVolunteers.objects.all()
    serializer_class=AdrishyaVolunteersPostSerial
    permission_classes=[isvisitor]

class MessagesViews(ModelViewSet):
    queryset=Messages.objects.all()
    serializer_class=ContactMessagesSerial
    permission_classes=[isvisitor]

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def change_password(request):
    user = request.user
    old_password = request.data.get('old_password')
    new_password = request.data.get('new_password')

    # 1️⃣ Check old password
    if not user.check_password(old_password):
        return Response({'error': 'Old password is incorrect.'}, status=status.HTTP_400_BAD_REQUEST)

    # 2️⃣ Validate new password (optional)
    if len(new_password) < 8:
        return Response({'error': 'New password must be at least 8 characters long.'}, status=status.HTTP_400_BAD_REQUEST)

    # 3️⃣ Set new password
    user.set_password(new_password)
    user.save()

    return Response({'message': 'Password updated successfully.'}, status=status.HTTP_200_OK)


class ImageHandleView(DestroyAPIView):
    queryset=MultiImageSection.objects.all()
    serializer_class=ImageSerial