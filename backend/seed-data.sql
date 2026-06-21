-- Seed Script for Campus Lost and Found Database
-- Updated to match actual table schemas

-- Insert test users
INSERT INTO users (name, email, roll_no, password, role, verified, created_at) VALUES
('Nikhil Kumar', 'nikhil@mlrit.ac.in', 'R30001001', '$2a$10$dXJ3SW6G7P50eS3Q5rife2hxAb8ryVxUqIjjstF7.eS8GT3/K/DRm', 'STUDENT', 1, NOW()),
('Phani Reddy', 'phani@mlrit.ac.in', 'R30001002', '$2a$10$dXJ3SW6G7P50eS3Q5rife2hxAb8ryVxUqIjjstF7.eS8GT3/K/DRm', 'STUDENT', 1, NOW()),
('Aravind Singh', 'aravind@mlrit.ac.in', 'R30001003', '$2a$10$dXJ3SW6G7P50eS3Q5rife2hxAb8ryVxUqIjjstF7.eS8GT3/K/DRm', 'STUDENT', 1, NOW()),
('Navaroj Patel', 'navaroj@mlrit.ac.in', 'R30001004', '$2a$10$dXJ3SW6G7P50eS3Q5rife2hxAb8ryVxUqIjjstF7.eS8GT3/K/DRm', 'STUDENT', 1, NOW()),
('Karthik Rao', 'karthik@mlrit.ac.in', 'R30001005', '$2a$10$dXJ3SW6G7P50eS3Q5rife2hxAb8ryVxUqIjjstF7.eS8GT3/K/DRm', 'STUDENT', 1, NOW()),
('Mahesh Kumar', 'mahesh@mlrit.ac.in', 'R30001006', '$2a$10$dXJ3SW6G7P50eS3Q5rife2hxAb8ryVxUqIjjstF7.eS8GT3/K/DRm', 'STUDENT', 1, NOW()),
('Shiv Kumar', 'shiv@mlrit.ac.in', 'R30001007', '$2a$10$dXJ3SW6G7P50eS3Q5rife2hxAb8ryVxUqIjjstF7.eS8GT3/K/DRm', 'STUDENT', 1, NOW());

-- Insert lost items
INSERT INTO items (title, description, category, status, type, location, date_reported, user_id, created_at, phone_no) VALUES
('Apple AirPods Pro', 'White AirPods Pro with charging case, found near the library', 'ELECTRONICS', 'OPEN', 'LOST', 'Library Main Hall', DATE_SUB(NOW(), INTERVAL 5 DAY), 1, NOW(), '9876543210'),
('Black Wallet', 'Leather wallet with ID and cash, lost in the canteen', 'OTHERS', 'OPEN', 'LOST', 'Canteen Area', DATE_SUB(NOW(), INTERVAL 3 DAY), 2, NOW(), '9876543211'),
('Samsung Galaxy Watch', 'Black smartwatch, lost near the gym', 'ELECTRONICS', 'OPEN', 'LOST', 'Sports Complex', DATE_SUB(NOW(), INTERVAL 7 DAY), 3, NOW(), '9876543212'),
('Blue Jacket', 'Nike blue winter jacket left in classroom', 'CLOTHING', 'OPEN', 'LOST', 'Building A - Room 204', DATE_SUB(NOW(), INTERVAL 2 DAY), 4, NOW(), '9876543213'),
('Mathematics Notebook', 'Red notebook with class notes', 'DOCUMENTS', 'OPEN', 'LOST', 'Main Corridor Floor 2', DATE_SUB(NOW(), INTERVAL 4 DAY), 5, NOW(), '9876543214'),
('Car Keys', 'Black key chain with 2 keys and MLRIT tag', 'OTHERS', 'OPEN', 'LOST', 'Parking Lot B', DATE_SUB(NOW(), INTERVAL 1 DAY), 6, NOW(), '9876543215'),
('HP Laptop Charger', 'Black HP 65W laptop charger', 'ELECTRONICS', 'OPEN', 'LOST', 'Study Room 3', DATE_SUB(NOW(), INTERVAL 6 DAY), 7, NOW(), '9876543216');

-- Insert found items
INSERT INTO items (title, description, category, status, type, location, date_reported, user_id, created_at, phone_no) VALUES
('Apple AirPods', 'White AirPods (not Pro) found in the cafeteria', 'ELECTRONICS', 'OPEN', 'FOUND', 'Cafeteria', DATE_SUB(NOW(), INTERVAL 4 DAY), 1, NOW(), '9876543220'),
('Brown Wallet', 'Leather brown wallet with some cash', 'OTHERS', 'OPEN', 'FOUND', 'Sports Complex Gate', DATE_SUB(NOW(), INTERVAL 5 DAY), 2, NOW(), '9876543221'),
('Red Scarf', 'Woolen red scarf found in the library reading section', 'CLOTHING', 'OPEN', 'FOUND', 'Library Reading Area', DATE_SUB(NOW(), INTERVAL 2 DAY), 3, NOW(), '9876543222'),
('Samsung Phone Charger', 'White Samsung 25W charger found in the classroom', 'ELECTRONICS', 'OPEN', 'FOUND', 'Building B - Room 101', DATE_SUB(NOW(), INTERVAL 3 DAY), 4, NOW(), '9876543223'),
('Physics Textbook', 'Physics textbook found near the science block', 'DOCUMENTS', 'OPEN', 'FOUND', 'Science Block Entrance', DATE_SUB(NOW(), INTERVAL 6 DAY), 5, NOW(), '9876543224'),
('Silver Chain', 'Silver chain bracelet found in the hostel lobby', 'OTHERS', 'OPEN', 'FOUND', 'Hostel Main Lobby', DATE_SUB(NOW(), INTERVAL 1 DAY), 6, NOW(), '9876543225'),
('Black Umbrella', 'Black umbrella with wooden handle', 'OTHERS', 'OPEN', 'FOUND', 'Main Gate Area', DATE_SUB(NOW(), INTERVAL 7 DAY), 7, NOW(), '9876543226');

-- Insert matches between lost and found items
INSERT INTO matches (lost_item_id, found_item_id, match_score, status, created_at) VALUES
(1, 8, 85, 'POSSIBLE', NOW()),
(2, 9, 75, 'POSSIBLE', NOW()),
(4, 10, 90, 'REVIEWED', DATE_SUB(NOW(), INTERVAL 2 DAY)),
(5, 12, 95, 'REVIEWED', DATE_SUB(NOW(), INTERVAL 4 DAY));

-- Insert messages between users
INSERT INTO messages (sender_id, recipient_id, content, sent_at, is_read) VALUES
(1, 2, 'Hi Phani, I found an AirPods near the library. Is it yours?', DATE_SUB(NOW(), INTERVAL 2 DAY), 1),
(2, 1, 'Yes! That sounds like mine. Can we arrange a meet up?', DATE_SUB(NOW(), INTERVAL 2 DAY), 1),
(1, 2, 'Sure, I will be at the library at 3 PM tomorrow', DATE_SUB(NOW(), INTERVAL 1 DAY), 1),
(3, 4, 'Found your blue jacket in the classroom. It has your name tag!', DATE_SUB(NOW(), INTERVAL 1 DAY), 1),
(4, 3, 'Thank you so much! Can you bring it to the canteen?', DATE_SUB(NOW(), INTERVAL 1 DAY), 1),
(5, 6, 'I have a red notebook that might be yours. When did you lose it?', DATE_SUB(NOW(), INTERVAL 1 DAY), 0),
(6, 5, 'Yes! I lost it last week. Can we meet at the corridor near room 204?', DATE_SUB(NOW(), INTERVAL 1 DAY), 1),
(7, 1, 'Hey, I found a wallet in the parking lot. Do you know the owner?', NOW(), 0),
(1, 7, 'Check with the admin office. They usually have a lost and found registry.', NOW(), 0);

-- Display summary
SELECT '======== DUMMY DATA LOADED SUCCESSFULLY ========' AS Status;
SELECT CONCAT('Total Users: ', COUNT(*)) FROM users;
SELECT CONCAT('Total Items: ', COUNT(*)) FROM items;
SELECT CONCAT('Total Matches: ', COUNT(*)) FROM matches;
SELECT CONCAT('Total Messages: ', COUNT(*)) FROM messages;
