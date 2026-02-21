import razorpay
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.conf import settings
from django.shortcuts import get_object_or_404

from bookings.models import Booking


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_order(request):
    """Create Razorpay order. Never trust frontend for amount."""
    booking_id = request.data.get('booking_id')
    if not booking_id:
        return Response({'error': 'booking_id required'}, status=status.HTTP_400_BAD_REQUEST)

    booking = get_object_or_404(Booking, id=booking_id, user=request.user)
    if booking.payment_status == 'PAID':
        return Response({'error': 'Already paid'}, status=status.HTTP_400_BAD_REQUEST)

    amount_paise = int(float(booking.total_amount) * 100)
    if not settings.RAZORPAY_KEY_ID or not settings.RAZORPAY_KEY_SECRET:
        return Response({'error': 'Razorpay not configured'}, status=status.HTTP_503_SERVICE_UNAVAILABLE)

    client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
    data = {
        'amount': amount_paise,
        'currency': 'INR',
        'receipt': f'booking_{booking.id}',
    }
    order = client.order.create(data=data)
    booking.razorpay_order_id = order['id']
    booking.save(update_fields=['razorpay_order_id'])

    return Response({
        'order_id': order['id'],
        'amount': order['amount'],
        'currency': order['currency'],
        'key_id': settings.RAZORPAY_KEY_ID,
    })


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def verify_payment(request):
    """Verify Razorpay signature and update booking. Never trust frontend."""
    razorpay_order_id = request.data.get('razorpay_order_id')
    razorpay_payment_id = request.data.get('razorpay_payment_id')
    razorpay_signature = request.data.get('razorpay_signature')

    if not all([razorpay_order_id, razorpay_payment_id, razorpay_signature]):
        return Response({'error': 'Missing payment params'}, status=status.HTTP_400_BAD_REQUEST)

    booking = get_object_or_404(Booking, razorpay_order_id=razorpay_order_id, user=request.user)
    if booking.payment_status == 'PAID':
        return Response({'message': 'Already verified', 'booking_id': booking.id})

    client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
    try:
        client.utility.verify_payment_signature({
            'razorpay_order_id': razorpay_order_id,
            'razorpay_payment_id': razorpay_payment_id,
            'razorpay_signature': razorpay_signature,
        })
    except razorpay.errors.SignatureVerificationError:
        return Response({'error': 'Invalid signature'}, status=status.HTTP_400_BAD_REQUEST)

    booking.razorpay_payment_id = razorpay_payment_id
    booking.payment_status = Booking.PaymentStatus.PAID
    booking.status = Booking.Status.CONFIRMED
    booking.save(update_fields=['razorpay_payment_id', 'payment_status', 'status'])

    return Response({'message': 'Payment verified', 'booking_id': booking.id})
