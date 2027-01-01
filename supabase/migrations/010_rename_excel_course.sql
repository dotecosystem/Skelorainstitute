-- 010: rename the Excel crash course (only matters if courses were imported into the Admin app). Safe to re-run.
update public.content_items
set data = data || jsonb_build_object('name', 'Advanced Excel, Power Query & Power BI', 'enquiryCourse', 'Advanced Excel, Power Query & Power BI',
  'software', jsonb_build_array('Microsoft Excel', 'Power Query', 'Power BI'))
where collection = 'programmes' and data->>'slug' = 'advanced-excel-power-bi';
