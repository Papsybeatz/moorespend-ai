insert into grants (id, name, total_amount, restricted_categories, start_date, end_date) values
  ('f3c7d9f8-7ee1-4f2d-b799-badfe9a5e4a8', 'Community Health Access', 120000, ARRAY['travel','events','marketing','consulting'], '2026-01-01', '2026-12-31'),
  ('2db74e31-3f85-4ec1-90d1-4c4313d2d4c8', 'Education Equity Grant', 95000, ARRAY['software','equipment'], '2026-02-01', '2026-11-30'),
  ('893d57f0-cf6d-46de-9fbe-459b71e89eb9', 'General Operating Fund', 180000, ARRAY[], '2026-01-15', '2026-12-15')
on conflict (id) do nothing;

insert into expenses (id, vendor, amount, category, date, grant_id, compliance_flag, compliance_reason, payment_method)
values
  ('1b1c33c0-5a48-4cf8-bab2-d11b54e9d2aa', 'Delta Air Lines', 860.32, 'travel', '2026-05-02', 'f3c7d9f8-7ee1-4f2d-b799-badfe9a5e4a8', false, 'Travel is a restricted category for Community Health Access.', 'Corporate Card'),
  ('66676c7f-91ad-4edf-9ad8-c83e2fa84137', 'Google Workspace', 124.50, 'software', '2026-05-04', '2db74e31-3f85-4ec1-90d1-4c4313d2d4c8', true, 'Software is not restricted under Education Equity Grant.', 'ACH'),
  ('db47a4dd-74ae-4571-a76d-ccf8704d812f', 'City Hall Catering', 980.00, 'events', '2026-05-08', 'f3c7d9f8-7ee1-4f2d-b799-badfe9a5e4a8', false, 'Event expenses are restricted and require approval.', 'Wire'),
  ('96e25ff3-fa37-47d3-9e58-d1e1944d317b', 'Staples', 440.00, 'office supplies', '2026-05-11', '893d57f0-cf6d-46de-9fbe-459b71e89eb9', true, 'General operating budget allows office supplies.', 'Corporate Card'),
  ('91df40d7-c18d-487a-b6d0-67d92d396f5d', 'OpenAI', 396.75, 'software', '2026-05-14', '893d57f0-cf6d-46de-9fbe-459b71e89eb9', true, 'General operating funds support technology subscriptions.', 'ACH'),
  ('8d63a58d-f8d9-4f57-a1af-7ff23ec6ec76', 'Local Radio Network', 1520.00, 'marketing', '2026-05-18', 'f3c7d9f8-7ee1-4f2d-b799-badfe9a5e4a8', false, 'Marketing spend is explicitly blocked under this grant.', 'Corporate Card'),
  ('9235c8ae-b5ad-4d53-b0cf-cf48d3317a3d', 'Lumen', 280.00, 'utilities', '2026-05-20', '893d57f0-cf6d-46de-9fbe-459b71e89eb9', true, 'Utilities are allowable under general operations.', 'ACH'),
  ('236d4c7d-c905-42a4-9c21-d1c9cd0b2ec0', 'Vera Labs', 740.00, 'equipment', '2026-05-22', '2db74e31-3f85-4ec1-90d1-4c4313d2d4c8', false, 'Equipment purchases are restricted under this grant.', 'Invoice'),
  ('ad3f3d8a-18d0-4cf0-bd34-272ab9192c0d', 'CivicWorks Consulting', 2100.00, 'consulting', '2026-05-24', 'f3c7d9f8-7ee1-4f2d-b799-badfe9a5e4a8', false, 'Consulting is restricted and requires deliverable approval.', 'Wire'),
  ('5d229dc8-3f1d-43e8-9ad0-3d94f75bc53f', 'Fresh Bites Catering', 1345.60, 'meals', '2026-05-27', null, true, 'No active grant restriction applies to this unsponsored expense.', 'Corporate Card')
on conflict (id) do nothing;

insert into insight_summaries (id, grant_id, summary, risk_level, burn_rate, updated_at)
values
  ('ece0c3c5-4e83-40e9-871f-2f1a5850c9dd', 'f3c7d9f8-7ee1-4f2d-b799-badfe9a5e4a8', 'Grant 1 is trending 18% above plan due to event and consulting costs. Compliance risk remains elevated until discretionary spend is curtailed.', 'high', 0.82, '2026-05-28T10:00:00Z'),
  ('6b931c8c-21d7-4f44-b31a-c1fcfebbaeb8', '2db74e31-3f85-4ec1-90d1-4c4313d2d4c8', 'Grant 2 remains within budget with a healthy utilization profile. Software spend is compliant and no major anomalies detected.', 'low', 0.54, '2026-05-28T10:30:00Z'),
  ('6527ede9-1386-4e20-a9fa-d11d3694c72d', '893d57f0-cf6d-46de-9fbe-459b71e89eb9', 'Operating fund is pacing well, but monitor marketing carryover requests that may cross into restricted program allocations.', 'medium', 0.61, '2026-05-28T11:00:00Z')
on conflict (id) do nothing;
