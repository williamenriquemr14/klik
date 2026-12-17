-- Local/test fixture only. Never include in production migrations.
-- Run only against a disposable local DB with all outbound integrations disabled.
-- Explicit session opt-ins are required; they do not disable integrations themselves.
-- Requires schema validation (including text phone fields and store ID insertion).
DO $$
DECLARE
    target_store_id UUID;
    sample_prod_id UUID;
    cust_test_001_id UUID;
    cust_test_002_id UUID;
    cust_test_003_id UUID;
    cust_test_004_id UUID;
    cust_test_005_id UUID;
    order_test_001_id UUID;
    order_test_002_id UUID;
    order_test_003_old_id UUID;
    order_test_003_mid_id UUID;
    order_test_004_id UUID;
    order_test_005_id UUID;
BEGIN
    -- Explicit opt-in; this is not proof of environment isolation.
    IF current_setting('klik.allow_test_seed', true) IS DISTINCT FROM 'on'
       OR current_setting('klik.external_services_mocked', true) IS DISTINCT FROM 'on' THEN
        RAISE EXCEPTION 'Test seed requires explicit local-only and mock-service opt-in';
    END IF;
    IF inet_server_addr() IS NOT NULL AND inet_server_addr() NOT IN ('127.0.0.1'::inet, '::1'::inet) THEN
        RAISE EXCEPTION 'Run through a local database socket or loopback connection';
    END IF;
    PERFORM pg_advisory_xact_lock(804004);
    -- A fixed fixture ID distinguishes this store from existing stores.
    SELECT id INTO target_store_id FROM public.stores
      WHERE id = '00000000-0000-4000-8000-000000004004'::uuid
        AND slug = 'klik-test-fixture-004' AND whatsapp = 'TEST-STORE-PHONE';
    IF target_store_id IS NOT NULL THEN
        RAISE NOTICE 'Fixture already exists; no changes made';
        RETURN;
    END IF;
    IF EXISTS (SELECT 1 FROM public.stores WHERE slug = 'klik-test-fixture-004'
        OR id = '00000000-0000-4000-8000-000000004004'::uuid) THEN
        RAISE EXCEPTION 'Fixture identity collision';
    END IF;
    INSERT INTO public.stores (id, name, slug, whatsapp, plan, city)
    VALUES ('00000000-0000-4000-8000-000000004004', 'Demo Store', 'klik-test-fixture-004', 'TEST-STORE-PHONE', 'starter', 'Demo City')
    RETURNING id INTO target_store_id;

    -- 2. Obtener o crear un producto de muestra
    SELECT id INTO sample_prod_id FROM public.products WHERE store_id = target_store_id LIMIT 1;
    IF sample_prod_id IS NULL THEN
        INSERT INTO public.products (store_id, name, slug, price, category, brand, active)
        VALUES (target_store_id, 'Polo Oversize Algodón Pima', 'polo-oversize-algodon-pima', 69.00, 'Ropa', 'Klik', true)
        RETURNING id INTO sample_prod_id;
    END IF;

    -- ==========================================================================
    -- CLIENTE 1: Test Customer 001 (Pedido pendiente de confirmación >24h)
    -- ==========================================================================
    INSERT INTO public.customers (store_id, name, phone, address, total_orders, total_spent, last_order_at, created_at)
    VALUES (
        target_store_id,
        'Test Customer 001',
        'TEST-PHONE-001',
        'TEST-ADDRESS-001',
        1,
        138.00,
        now() - INTERVAL '28 hours',
        now() - INTERVAL '28 hours'
    )
    RETURNING id INTO cust_test_001_id;

    INSERT INTO public.orders (store_id, customer_id, status, total, customer_name, customer_phone, customer_address, customer_reference, created_at, updated_at)
    VALUES (
        target_store_id,
        cust_test_001_id,
        'new',
        138.00,
        'Test Customer 001',
        'TEST-PHONE-001',
        'TEST-ADDRESS-001',
        'TEST-REFERENCE-001',
        now() - INTERVAL '28 hours',
        now() - INTERVAL '28 hours'
    )
    RETURNING id INTO order_test_001_id;

    INSERT INTO public.order_items (order_id, product_id, product_name, unit_price, quantity, variant_data, subtotal)
    VALUES (
        order_test_001_id,
        sample_prod_id,
        'Polo Oversize Algodón Pima',
        69.00,
        2,
        '{"Talla": "M", "Color": "Arena"}'::jsonb,
        138.00
    );

    INSERT INTO public.follow_ups (store_id, customer_id, order_id, type, status, scheduled_at, created_at)