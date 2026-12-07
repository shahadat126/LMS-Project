from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import CustomTokenObtainPairSerializer
from rest_framework import status

from users.models import User
from .serializers import UserSerializer,AdminUserSerializer


@extend_schema(
    methods=['GET'],
    responses=UserSerializer(many=True)
)
@extend_schema(
    methods=['POST'],
    request=UserSerializer,
    responses=UserSerializer
)
@api_view(['GET', 'POST'])
def user_list_create(request):

    if request.method == 'GET':

        if not request.user.is_authenticated:
            return Response(
                {'detail': 'Authentication required'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        if request.user.role == 'admin':
            users = User.objects.all()
        else:
            users = User.objects.filter(id=request.user.id)

        serializer = UserSerializer(users, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':

        serializer = UserSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer
    

@api_view(['GET', 'PATCH', 'DELETE'])
@permission_classes([IsAuthenticated])
def admin_user_detail(request, pk):

    if request.user.role != 'admin':
        return Response(
            {'detail': 'Only admin can manage users.'},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        user = User.objects.get(pk=pk)
    except User.DoesNotExist:
        return Response(
            {'detail': 'User not found.'},
            status=status.HTTP_404_NOT_FOUND
        )

    # GET: User details
    if request.method == 'GET':
        serializer = AdminUserSerializer(user)
        return Response(serializer.data)

    # PATCH: Update user
    elif request.method == 'PATCH':

        if user.id == request.user.id:
            return Response(
                {'detail': 'You cannot modify your own account here.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if user.role == 'admin':
            return Response(
                {'detail': 'Admin account cannot be modified here.'},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = AdminUserSerializer(
            user,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    # DELETE: Delete user
    elif request.method == 'DELETE':

        if user.id == request.user.id:
            return Response(
                {'detail': 'You cannot delete your own account.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if user.role == 'admin':
            return Response(
                {'detail': 'Admin account cannot be deleted here.'},
                status=status.HTTP_403_FORBIDDEN
            )

        user.delete()

        return Response(
            {'message': 'User deleted successfully.'},
            status=status.HTTP_200_OK
        )
