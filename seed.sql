INSERT INTO vehicles (plate_number, model_name, vehicle_type, capacity_kg) VALUES
('TN-19-AQ-5555', 'Tata 407', 'Truck', 2500.00),
('TN-07-BW-1234', 'Mahindra Bolero', 'Van', 1200.00),
('KA-01-MG-9988', 'Ashok Leyland Dost', 'Truck', 1500.00),
('DL-04-CR-4567', 'Force Traveller', 'Van', 2000.00),
('MH-12-GP-2022', 'Hero Electric', 'Bike', 150.00);

INSERT INTO customers (customer_name, email, phone_number, address) VALUES
('Shourya Garg', 'shourya@example.com', '9876543210', 'SRM University, KTR'),
('Easha Tripathi', 'easha@test.com', '9123456789', 'Adyar, Chennai'),
('Amit Sharma', 'amit.s@mail.com', '8877665544', 'Indiranagar, Bangalore'),
('Priya Nair', 'priya@service.com', '7766554433', 'Powai, Mumbai'),
('Vikram Singh', 'vikram.v@domain.com', '9900112233', 'Connaught Place, Delhi');

INSERT INTO drivers (driver_name, license_no, vehicle_id) VALUES
('Rahul Kumar', 'DL-123456789', 1),
('Suresh Raina', 'TN-987654321', 2),
('Abdul Khan', 'KA-456123789', 3),
('Manpreet Singh', 'PB-112233445', 4),
('John Doe', 'MH-556677889', 5);

INSERT INTO shipments (tracking_number, customer_id, driver_id, source_location, destination_location, current_status) VALUES
('SHIP-SRM-001', 1, 1, 'Kattankulathur', 'Chennai Central', 'In-Transit'),
('SHIP-ADY-002', 2, 2, 'Adyar', 'Tambaram', 'Pending'),
('SHIP-BLR-003', 3, 3, 'Bangalore', 'Mysore', 'Delivered'),
('SHIP-MUM-004', 4, 4, 'Mumbai', 'Pune', 'In-Transit'),
('SHIP-DEL-005', 5, 5, 'Delhi', 'Gurgaon', 'Pending');

INSERT INTO tracking_updates (shipment_id, latitude, longitude) VALUES
(1, 12.8231, 80.0444), 
(1, 12.8500, 80.0600), 
(4, 19.0760, 72.8777),
(3, 12.9716, 77.5946),
(1, 12.9000, 80.1000);

INSERT INTO vehicles (plate_number, model_name, vehicle_type, capacity_kg) VALUES
('TN-19-AQ-0001', 'Tata Ace', 'Van', 750.00), ('TN-19-AQ-0002', 'Ashok Leyland Dost', 'Van', 1250.00),
('KA-01-MG-1001', 'Tata 407', 'Truck', 2500.00), ('KA-01-MG-1002', 'Eicher Pro 2050', 'Truck', 3500.00),
('MH-12-GP-2001', 'BharatBenz 1217', 'Truck', 8000.00), ('MH-12-GP-2002', 'Hero Electric', 'Bike', 150.00),
('DL-04-CR-3001', 'Mahindra Blazo', 'Truck', 15000.00), ('DL-04-CR-3002', 'Force Traveller', 'Van', 2000.00),
('TS-09-EQ-4001', 'Piaggio Ape', 'Van', 500.00), ('TS-09-EQ-4002', 'TVS King', 'Bike', 100.00),
('WB-02-AD-5001', 'Mahindra Bolero Pickup', 'Van', 1500.00), ('WB-02-AD-5002', 'Tata Prima', 'Truck', 20000.00),
('GJ-01-BZ-6001', 'TVS iQube', 'Bike', 120.00), ('GJ-01-BZ-6002', 'Scania G410', 'Truck', 25000.00),
('HR-55-CK-7001', 'Ashok Leyland Partner', 'Van', 3000.00), ('HR-55-CK-7002', 'Tata Ultra', 'Truck', 7000.00),
('UP-32-DK-8001', 'Bajaj Maxima', 'Van', 600.00), ('UP-32-DK-8002', 'Mahindra Supro', 'Van', 1000.00),
('KL-07-BL-9001', 'Hero Splendor', 'Bike', 110.00), ('KL-07-BL-9002', 'Volvo FM', 'Truck', 30000.00);

INSERT INTO customers (customer_name, email, phone_number, address) VALUES
('Aravind Swamy', 'aravind@gmail.com', '9840012345', 'Chennai'), ('Priya Mani', 'priya@yahoo.com', '9840054321', 'Bangalore'),
('Rajesh Kumar', 'rajesh@outlook.com', '9123456780', 'Hyderabad'), ('Sneha Kapoor', 'sneha@mail.com', '9988776655', 'Mumbai'),
('Vikram Singh', 'vikram@domain.com', '8877665544', 'Delhi'), ('Anjali Rao', 'anjali@test.com', '7766554433', 'Kolkata'),
('Karthik Raja', 'karthik@service.com', '9000112233', 'Pune'), ('Meera Nair', 'meera@web.com', '9111223344', 'Kochi'),
('Suresh Raina', 'suresh@cricket.com', '9222334455', 'Ahmedabad'), ('Deepa Jha', 'deepa@edu.in', '9333445566', 'Patna'),
('Amit Shah', 'amit@gov.in', '9444556677', 'Lucknow'), ('Pooja Hegde', 'pooja@star.com', '9555667788', 'Jaipur'),
('Rohan Mehra', 'rohan@biz.com', '9666778899', 'Indore'), ('Simran Gill', 'simran@travel.ca', '9777889900', 'Chandigarh'),
('Rahul Bose', 'rahul@ngo.org', '9888990011', 'Bhopal'), ('Nisha Gupta', 'nisha@retail.com', '9999001122', 'Surat'),
('Arjun Das', 'arjun@tech.com', '9100112233', 'Visakhapatnam'), ('Divya V', 'divya@corp.net', '9200112233', 'Coimbatore'),
('Manish G', 'manish@logistics.in', '9300112233', 'Madurai'), ('Ishaan K', 'ishaan@student.in', '9400112233', 'Kattankulathur');

INSERT INTO drivers (driver_name, license_no, vehicle_id) VALUES
('Ramesh D', 'TN01-2023001', 1), ('Somu K', 'KA02-2023002', 2), ('Abdul M', 'MH03-2023003', 3), ('Gopal V', 'DL04-2023004', 4),
('Siva R', 'TS05-2023005', 5), ('Murugan P', 'WB06-2023006', 6), ('Anwar S', 'GJ07-2023007', 7), ('John B', 'HR08-2023008', 8),
('Peter F', 'UP09-2023009', 9), ('Kumar S', 'KL10-2023010', 10), ('Mahesh L', 'TN11-2023011', 11), ('Babu G', 'KA12-2023012', 12),
('Arun T', 'MH13-2023013', 13), ('Selvam Q', 'DL14-2023014', 14), ('Mani W', 'TS15-2023015', 15), ('Kannan E', 'WB16-2023016', 16),
('Velu R', 'GJ17-2023017', 17), ('Giri Y', 'HR18-2023018', 18), ('Dinesh U', 'UP19-2023019', 19), ('Prabhu I', 'KL20-2023020', 20);

INSERT INTO shipments (tracking_number, customer_id, driver_id, source_location, destination_location, current_status) VALUES
('SHIP-001', 1, 1, 'Chennai', 'Bangalore', 'In-Transit'), ('SHIP-002', 2, 2, 'Bangalore', 'Hyderabad', 'Pending'),
('SHIP-003', 3, 3, 'Hyderabad', 'Mumbai', 'Delivered'), ('SHIP-004', 4, 4, 'Mumbai', 'Delhi', 'In-Transit'),
('SHIP-005', 5, 5, 'Delhi', 'Kolkata', 'Pending'), ('SHIP-006', 6, 6, 'Kolkata', 'Chennai', 'Delivered'),
('SHIP-007', 7, 7, 'Pune', 'Bangalore', 'In-Transit'), ('SHIP-008', 8, 8, 'Kochi', 'Mumbai', 'Pending'),
('SHIP-009', 9, 9, 'Ahmedabad', 'Delhi', 'Delivered'), ('SHIP-010', 10, 10, 'Patna', 'Kolkata', 'In-Transit'),
('SHIP-011', 11, 11, 'Lucknow', 'Chennai', 'Pending'), ('SHIP-012', 12, 12, 'Jaipur', 'Hyderabad', 'Delivered'),
('SHIP-013', 13, 13, 'Indore', 'Mumbai', 'In-Transit'), ('SHIP-014', 14, 14, 'Chandigarh', 'Delhi', 'Pending'),
('SHIP-015', 15, 15, 'Bhopal', 'Kolkata', 'Delivered'), ('SHIP-016', 16, 16, 'Surat', 'Chennai', 'In-Transit'),
('SHIP-017', 17, 17, 'Visakhapatnam', 'Bangalore', 'Pending'), ('SHIP-018', 18, 18, 'Coimbatore', 'Mumbai', 'Delivered'),
('SHIP-019', 19, 19, 'Madurai', 'Delhi', 'In-Transit'), ('SHIP-020', 20, 20, 'Kattankulathur', 'Kolkata', 'Pending');

INSERT INTO tracking_updates (shipment_id, latitude, longitude) VALUES
(1, 13.0827, 80.2707), (1, 12.9716, 77.5946), (2, 17.3850, 78.4867), (4, 19.0760, 72.8777),
(4, 28.6139, 77.2090), (7, 18.5204, 73.8567), (7, 12.9716, 77.5946), (10, 25.5941, 85.1376),
(10, 22.5726, 88.3639), (13, 22.7196, 75.8577), (13, 19.0760, 72.8777), (16, 21.1702, 72.8311),
(16, 13.0827, 80.2707), (19, 9.9252, 78.1198), (19, 28.6139, 77.2090), (1, 12.8231, 80.0444),
(4, 19.2183, 72.9781), (7, 13.1144, 77.6389), (10, 22.6256, 88.4322), (13, 18.9220, 72.8347);

INSERT INTO vehicle_maintenance (vehicle_id, service_date, service_type, cost, notes) VALUES
(1, '2026-01-10', 'Oil Change', 2500.00, 'Regular maintenance'), (2, '2026-01-12', 'Tyre Rotation', 1500.00, 'Front tyres replaced'),
(3, '2026-01-15', 'Brake Inspection', 3000.00, 'Brake pads worn out'), (4, '2026-01-20', 'Engine Tuning', 5500.00, 'Post-long trip service'),
(5, '2026-01-22', 'Oil Change', 2800.00, 'Standard service'), (6, '2026-01-25', 'Battery Check', 800.00, 'Electric bike inspection'),
(7, '2026-01-28', 'Wheel Alignment', 1200.00, 'Alignment corrected'), (8, '2026-02-01', 'Suspension Check', 4500.00, 'Rough road usage'),
(9, '2026-02-05', 'Oil Change', 2600.00, 'Regular interval'), (10, '2026-02-10', 'Clutch Repair', 7000.00, 'Hard shifting reported'),
(11, '2026-02-12', 'Brake Fluid Flush', 1200.00, 'Routine'), (12, '2026-02-15', 'Tyre Replacement', 12000.00, 'Rear 4 tyres replaced'),
(13, '2026-02-18', 'Electrical Check', 1500.00, 'Headlight wiring fixed'), (14, '2026-02-20', 'Oil Change', 2500.00, 'Regular'),
(15, '2026-02-22', 'AC Service', 3500.00, 'Coolant topped up'), (16, '2026-02-25', 'Transmission Fluid', 4000.00, 'Standard'),
(17, '2026-03-01', 'Brake Inspection', 2200.00, 'Cleaned'), (18, '2026-03-05', 'Oil Change', 2700.00, 'Regular'),
(19, '2026-03-08', 'Coolant Flush', 1800.00, 'Routine'), (20, '2026-03-12', 'Heavy Duty Service', 15000.00, 'Annual overhaul');

INSERT INTO driver_attendance (driver_id, status) VALUES
(1, 'On-Duty'), (2, 'On-Duty'), (3, 'Leave'), (4, 'On-Duty'), (5, 'On-Duty'),
(6, 'Off-Duty'), (7, 'On-Duty'), (8, 'On-Duty'), (9, 'On-Duty'), (10, 'On-Duty'),
(11, 'Leave'), (12, 'On-Duty'), (13, 'On-Duty'), (14, 'Off-Duty'), (15, 'On-Duty'),
(16, 'On-Duty'), (17, 'On-Duty'), (18, 'On-Duty'), (19, 'Leave'), (20, 'On-Duty');

INSERT INTO invoices (shipment_id, amount, tax_amount, payment_status, due_date) VALUES
(1, 5000.00, 900.00, 'Paid', '2026-04-01'), (2, 4500.00, 810.00, 'Unpaid', '2026-04-05'),
(3, 12000.00, 2160.00, 'Paid', '2026-03-20'), (4, 8000.00, 1440.00, 'Unpaid', '2026-04-10'),
(5, 15000.00, 2700.00, 'Unpaid', '2026-04-12'), (6, 3000.00, 540.00, 'Paid', '2026-03-25'),
(7, 6500.00, 1170.00, 'Paid', '2026-04-02'), (8, 9000.00, 1620.00, 'Unpaid', '2026-04-15'),
(9, 2000.00, 360.00, 'Paid', '2026-03-15'), (10, 11000.00, 1980.00, 'Unpaid', '2026-04-18'),
(11, 4000.00, 720.00, 'Paid', '2026-04-20'), (12, 7500.00, 1350.00, 'Paid', '2026-03-28'),
(13, 8800.00, 1584.00, 'Unpaid', '2026-04-22'), (14, 5200.00, 936.00, 'Unpaid', '2026-04-25'),
(15, 6100.00, 1098.00, 'Paid', '2026-03-30'), (16, 9400.00, 1692.00, 'Unpaid', '2026-04-28'),
(17, 3300.00, 594.00, 'Unpaid', '2026-05-01'), (18, 12500.00, 2250.00, 'Paid', '2026-03-22'),
(19, 4700.00, 846.00, 'Unpaid', '2026-05-05'), (20, 14000.00, 2520.00, 'Unpaid', '2026-05-10');

INSERT INTO fuel_logs (vehicle_id, liters_filled, total_cost, odometer_reading) VALUES
(1, 50.0, 5000.0, 12000), (2, 40.0, 4000.0, 15000), (3, 100.0, 10000.0, 45000), (4, 80.0, 8000.0, 32000),
(5, 150.0, 15000.0, 55000), (6, 5.0, 500.0, 2500), (7, 120.0, 12000.0, 38000), (8, 60.0, 6000.0, 21000),
(9, 30.0, 3000.0, 18000), (10, 10.0, 1000.0, 5000), (11, 45.0, 4500.0, 11000), (12, 200.0, 20000.0, 85000),
(13, 12.0, 1200.0, 6200), (14, 180.0, 18000.0, 72000), (15, 70.0, 7000.0, 24000), (16, 90.0, 9000.0, 41000),
(17, 25.0, 2500.0, 9500), (18, 55.0, 5500.0, 13500), (19, 8.0, 800.0, 3100), (20, 250.0, 25000.0, 98000);

INSERT INTO warehouses (warehouse_name, location_address, capacity_sqft, contact_number) VALUES
('Chennai Hub', 'Kattankulathur, TN', 50000, '044-123456'), ('Bangalore Central', 'Whitefield, KA', 75000, '080-123456'),
('Mumbai West', 'Andheri, MH', 100000, '022-123456'), ('Delhi North', 'Rohini, DL', 80000, '011-123456'),
('Kolkata East', 'Salt Lake, WB', 60000, '033-123456'), ('Hyderabad South', 'HITEC City, TS', 70000, '040-123456'),
('Pune Logistics', 'Hinjewadi, MH', 55000, '020-123456'), ('Ahmedabad Depot', 'Sanand, GJ', 45000, '079-123456'),
('Kochi Port', 'Willingdon Island, KL', 40000, '0484-12345'), ('Jaipur Hub', 'Sanganer, RJ', 35000, '0141-12345'),
('Lucknow Yard', 'Gomti Nagar, UP', 30000, '0522-12345'), ('Indore Hub', 'Dewas Naka, MP', 32000, '0731-12345'),
('Surat Yard', 'Hazira, GJ', 38000, '0261-12345'), ('Chandigarh Hub', 'Sector 26, CH', 25000, '0172-12345'),
('Bhopal Depot', 'Mandideep, MP', 28000, '0755-12345'), ('Vizag Port', 'Gajuwaka, AP', 50000, '0891-12345'),
('Patna Hub', 'Fatuha, BR', 22000, '0612-12345'), ('Guwahati East', 'Dispur, AS', 20000, '0361-12345'),
('Nagpur Central', 'Butibori, MH', 45000, '0712-12345'), ('Madurai South', 'Mattuthavani, TN', 24000, '0452-12345');

INSERT INTO warehouse_inventory (warehouse_id, shipment_id, entry_timestamp, exit_timestamp) VALUES
(1, 1, '2026-03-10 10:00:00', '2026-03-10 14:00:00'), (2, 2, '2026-03-11 11:30:00', NULL), 
(3, 3, '2026-03-12 09:15:00', '2026-03-12 12:45:00'), (4, 4, '2026-03-13 14:45:00', NULL), 
(5, 5, '2026-03-14 08:00:00', '2026-03-14 18:30:00'), (6, 6, '2026-03-15 16:20:00', '2026-03-16 09:00:00'), 
(7, 7, '2026-03-16 10:10:00', NULL), (8, 8, '2026-03-10 12:00:00', '2026-03-10 15:30:00'), 
(9, 9, '2026-03-11 13:40:00', '2026-03-12 08:00:00'), (10, 10, '2026-03-12 15:55:00', NULL), 
(1, 11, '2026-03-13 17:05:00', '2026-03-14 06:00:00'), (2, 12, '2026-03-14 07:30:00', '2026-03-14 10:45:00'), 
(3, 13, '2026-03-15 09:00:00', NULL), (4, 14, '2026-03-16 11:15:00', NULL), 
(5, 15, '2026-03-10 14:25:00', '2026-03-10 20:00:00'), (6, 16, '2026-03-11 10:50:00', '2026-03-11 13:15:00'), 
(7, 17, '2026-03-12 13:10:00', NULL), (8, 18, '2026-03-13 12:40:00', '2026-03-13 16:20:00'), 
(9, 19, '2026-03-14 15:30:00', NULL), (10, 20, '2026-03-15 18:00:00', '2026-03-16 07:30:00');

INSERT INTO incident_reports (shipment_id, incident_type, severity_level, description) VALUES
(1, 'Traffic Delay', 'Low', 'Heavy traffic on GST road'), (4, 'Weather Delay', 'Medium', 'Heavy rain in Mumbai'),
(7, 'Vehicle Breakdown', 'High', 'Tyre puncture near Lonavala'), (10, 'Route Diversion', 'Low', 'Construction on highway'),
(13, 'Traffic Delay', 'Low', 'Accident blocking one lane'), (16, 'Weather Delay', 'Medium', 'Foggy conditions'),
(19, 'Mechanical Issue', 'Medium', 'Engine overheating issue'), (2, 'Minor Delay', 'Low', 'Checkpost queue'),
(5, 'Route Issue', 'Low', 'Google Maps error'), (8, 'Personnel Issue', 'Low', 'Driver taking break');


INSERT INTO customer_feedback (shipment_id, rating, comments) VALUES
(3, 5, 'Very fast delivery!'), (6, 4, 'Good condition but late.'), (9, 5, 'Highly recommended.'), (12, 5, 'Professional driver.'),
(15, 4, 'Package was a bit dusty.'), (18, 3, 'Took too long to arrive.'), (1, 5, 'Excellent tracking info.'), (4, 4, 'Polite staff.'),
(7, 5, 'Perfect!'), (10, 2, 'Delayed significantly.'), (13, 5, 'Great service.'), (16, 4, 'Safe handling.'),
(19, 5, 'On time.'), (2, 5, 'Very reliable.'), (5, 3, 'Average experience.'), (8, 4, 'Satisfied.'),
(11, 5, 'Top notch.'), (14, 5, 'Quick response.'), (17, 4, 'Good work.'), (20, 5, 'Amazing tech!');

INSERT INTO user_roles (email, password_hash, role_name) VALUES
('shourya@example.com', 'hash123', 'Admin'), ('easha@test.com', 'hash456', 'Dispatcher'),
('rahul@driver.com', 'hash789', 'Driver'), ('suresh@driver.com', 'hash101', 'Driver'),
('amit@user.com', 'hash202', 'Customer'), ('priya@user.com', 'hash303', 'Customer'),
('vikram@user.com', 'hash404', 'Customer'), ('anjali@user.com', 'hash505', 'Customer'),
('karthik@user.com', 'hash606', 'Customer'), ('meera@user.com', 'hash707', 'Customer'),
('abdul@driver.com', 'hash808', 'Driver'), ('manpreet@driver.com', 'hash909', 'Driver'),
('john@driver.com', 'hash000', 'Driver'), ('nisha@user.com', 'hash111', 'Customer'),
('arjun@user.com', 'hash222', 'Customer'), ('divya@user.com', 'hash333', 'Customer'),
('manish@user.com', 'hash444', 'Customer'), ('ishaan@user.com', 'hash555', 'Customer'),
('admin2@logistics.com', 'hash666', 'Admin'), ('guest@logistics.com', 'hash777', 'Customer');