 # urls.py (project-level or app-level as needed)

from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from rest_framework.routers import DefaultRouter
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

# Import your views
from .views import (
    UserViews, HomeActViews, NewsView, GurukulamActivityViews,
    GurukulamGalleryViews, AdrishyaGalleryViews, TeamViews, SteeringBoardTeamViews,
    AdrishyaActView, AdrishyaActimageViews, homebgViews, ourmodelbgViews,
    ActivitybgViews, GallerybgViews, SupportbgViews, AboutbgViews, ContactbgViews,
    VolunteersPostViews, adrishyaVolunteersViews, MessagesViews, MeView,YoutubeViews,change_password,VoluenteerExperienceViews,ImageHandleView
)

class NoRootDefaultRouter(DefaultRouter):
    def get_api_root_view(self, api_urls=None):
        @api_view(['GET'])
        def api_root(request, *args, **kwargs):
            return Response({"detail": "Not found."}, status=status.HTTP_404_NOT_FOUND)
        return api_root


router = NoRootDefaultRouter()
router.root_view_name = None  

# ✅ Register all your API endpoints
router.register(r'users', UserViews)
router.register(r'u_link',YoutubeViews)
router.register(r'home/act', HomeActViews)
router.register(r'news', NewsView)
router.register(r'volunteer_experience',VoluenteerExperienceViews)
router.register(r'gukulam_activities', GurukulamActivityViews)
router.register(r'gallery/gurukulam', GurukulamGalleryViews)
router.register(r'gallery/adrishya', AdrishyaGalleryViews)
router.register(r'team', TeamViews)
router.register(r'steeringboard-team', SteeringBoardTeamViews)
router.register(r'adrishya/activities', AdrishyaActView)
router.register(r'adrishya/image', AdrishyaActimageViews)
router.register(r'home_bg', homebgViews)
router.register(r'ourmodel_bg', ourmodelbgViews)
router.register(r'activities_bg', ActivitybgViews)
router.register(r'gallery_bg', GallerybgViews)
router.register(r'supportus_bg', SupportbgViews)
router.register(r'about_bg', AboutbgViews)
router.register(r'contact_bg', ContactbgViews)
router.register(r'Volunteers_msg', VolunteersPostViews)
router.register(r'adrishya_Volunteers_msg', adrishyaVolunteersViews)
router.register(r'messages', MessagesViews)

urlpatterns = [
    path('', include(router.urls)),
    path('admin/login/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('me/', MeView.as_view(), name='me'),
    path('change-password/', change_password, name='change-password'),
    path('news/image/<int:pk>/delete/',ImageHandleView.as_view())
]

