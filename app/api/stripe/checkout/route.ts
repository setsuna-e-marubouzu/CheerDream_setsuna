import { NextRequest, NextResponse } from 'next/server';
import { createCheckoutSession } from '@/lib/stripe';
import { getProductById, createOrder } from '@/lib/airtable';

/**
 * POST /api/stripe/checkout
 * Create a Stripe Checkout Session for a product
 * 
 * Request body:
 * {
 *   productId: string,
 *   customerEmail: string
 * }
 */
export async function POST(request: NextRequest) {
  try {
    const { productId, customerEmail } = await request.json();

    // Validate input
    if (!productId || !customerEmail) {
      return NextResponse.json(
        { error: 'Missing required fields: productId, customerEmail' },
        { status: 400 }
      );
    }

    // Fetch product details
    const product = await getProductById(productId);
    
    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    // Create Stripe checkout session
    const sessionId = await createCheckoutSession(
      productId,
      product.name,
      Math.round(product.price * 100), // Convert to smallest currency unit
      customerEmail
    );

    // Create pending order in Airtable
    const expiresAt = Math.floor(Date.now() / 1000) + 24 * 3600; // 24 hours
    
    const order = await createOrder({
      customerId: customerEmail, // Using email as customer ID for now
      customerEmail,
      productId,
      productName: product.name,
      amount: product.price,
      stripePaymentIntentId: '', // Will be updated after payment
      status: 'pending',
      expiresAt,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      sessionId,
      orderId: order.id,
    });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
