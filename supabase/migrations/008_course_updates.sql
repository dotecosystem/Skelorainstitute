-- 008: course changes for sites whose courses are already managed in the Admin app (the database wins over defaults.js).
-- Safe to run more than once. Does nothing if no courses are in the database.
update public.content_items
set data = data || jsonb_build_object('name', 'Professional Diploma in Office Administration & HR Management', 'slug', 'professional-diploma-in-office-administration-hr-management')
where collection = 'programmes' and data->>'slug' = 'professional-diploma-in-office-administration-management';

insert into public.content_items (collection, data, sort_order, published)
select 'programmes', jsonb_build_object(
    'slug', 'certified-logistics-operations-professional', 'name', 'Certified Logistics Operations Professional',
    'kind', 'diploma', 'area', 'logistics', 'duration', '6 Months', 'eligibility', 'Any Logistics Degree / Diploma Holders',
    'enquiryCourse', 'Logistics & Supply Chain Management'),
  (select max(sort_order) + 1 from public.content_items where collection = 'programmes'), true
where exists (select 1 from public.content_items where collection = 'programmes')
  and not exists (select 1 from public.content_items where collection = 'programmes' and data->>'slug' = 'certified-logistics-operations-professional');
