-- Run ONCE on an existing database to add the Company column to the Leads table.
-- Until you run it, the site keeps working: the company is saved inside the lead's message instead.

-- MySQL / MariaDB:
ALTER TABLE `leads` ADD COLUMN `company` VARCHAR(190) NOT NULL DEFAULT '' AFTER `phone`;

-- PostgreSQL (use this one instead of the line above):
-- ALTER TABLE leads ADD COLUMN IF NOT EXISTS company VARCHAR(190) NOT NULL DEFAULT '';
