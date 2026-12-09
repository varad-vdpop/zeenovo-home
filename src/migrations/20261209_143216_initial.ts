import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_extras" AS ENUM('flags', 'timer', 'badge');
  CREATE TYPE "public"."enum_pages_blocks_hero_backdrop" AS ENUM('lines');
  CREATE TYPE "public"."enum_pages_blocks_hero_tint" AS ENUM('sky');
  CREATE TYPE "public"."enum_pages_blocks_cards_items_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum_pages_blocks_features_rows_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum_pages_blocks_features_variant" AS ENUM('workflow', 'followup');
  CREATE TYPE "public"."enum_pages_blocks_features_ui" AS ENUM('sites', 'followup', 'appointments', 'physician', 'recall', 'assureFilters', 'staffCompetency', 'clinicalFax', 'sopUpdate', 'medsImport', 'patientProfile', 'networkPrivacy', 'rxQueue', 'injectionSeries', 'serviceDetail', 'magistralRelease', 'central', 'enterpriseOverview', 'voicePhone');
  CREATE TYPE "public"."enum_pages_blocks_wave_items_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum_pages_blocks_steps_items_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum_pages_blocks_callout_tone" AS ENUM('aqua', 'lavender', 'mint', 'peach');
  CREATE TYPE "public"."enum_pages_blocks_pricing_addons_visual" AS ENUM('magistral', 'portal', 'enterprise');
  CREATE TYPE "public"."enum_pages_blocks_form_input_kind" AS ENUM('text', 'email', 'tel');
  CREATE TYPE "public"."enum_pages_blocks_form_contacts_icon" AS ENUM('mail', 'clock', 'help');
  CREATE TYPE "public"."enum_pages_blocks_evidence_items_product" AS ENUM('Assure', 'Clinical', 'Magistral');
  CREATE TYPE "public"."enum_pages_blocks_compare_items_icon" AS ENUM('screening', 'shield', 'treatment', 'profile', 'followup', 'clock', 'flag', 'pregnant', 'diagnosis', 'filter', 'trend', 'calendar', 'intake', 'waitlist', 'group', 'rxNew', 'rxRefill', 'rxRepeat', 'rxTransfer', 'docAuto', 'docEfax', 'docStorage', 'docAudit', 'mic', 'sync', 'email', 'pin');
  CREATE TYPE "public"."enum_pages_blocks_feature_index_groups_screen" AS ENUM('masterFormula', 'formulaEngine', 'riskAssessment', 'batchRecord', 'inventory', 'recalls', 'logs', 'pricing', 'enterpriseOverview', 'enterprisePrograms', 'enterpriseNetwork', 'enterpriseCommunication');
  CREATE TYPE "public"."enum_pages_blocks_home_values_items_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum_pages_blocks_home_roles_roles_items_icon" AS ENUM('screening', 'shield', 'treatment', 'profile', 'followup', 'clock', 'flag', 'pregnant', 'diagnosis', 'filter', 'trend', 'calendar', 'intake', 'waitlist', 'group', 'rxNew', 'rxRefill', 'rxRepeat', 'rxTransfer', 'docAuto', 'docEfax', 'docStorage', 'docAudit', 'mic', 'sync', 'email', 'pin');
  CREATE TYPE "public"."enum_pages_blocks_clinical_services_services_icon" AS ENUM('minorAilments', 'vaccination', 'injection', 'prescription', 'review', 'testing');
  CREATE TYPE "public"."enum_pages_blocks_clinical_services_services_tone" AS ENUM('purple', 'lavender', 'peach', 'aqua');
  CREATE TYPE "public"."enum_pages_blocks_clinical_minor_ailments_conditions_icon" AS ENUM('acne', 'contact', 'dandruff', 'diaper', 'eczema', 'infection', 'ringworm', 'skin');
  CREATE TYPE "public"."enum_clinical_more_vaccinations_vaccines_icon" AS ENUM('covid', 'syringe');
  CREATE TYPE "public"."enum_clinical_more_prescriptions_requests_icon" AS ENUM('screening', 'shield', 'treatment', 'profile', 'followup', 'clock', 'flag', 'pregnant', 'diagnosis', 'filter', 'trend', 'calendar', 'intake', 'waitlist', 'group', 'rxNew', 'rxRefill', 'rxRepeat', 'rxTransfer', 'docAuto', 'docEfax', 'docStorage', 'docAudit', 'mic', 'sync', 'email', 'pin');
  CREATE TYPE "public"."enum_clinical_more_appointments_features_icon" AS ENUM('screening', 'shield', 'treatment', 'profile', 'followup', 'clock', 'flag', 'pregnant', 'diagnosis', 'filter', 'trend', 'calendar', 'intake', 'waitlist', 'group', 'rxNew', 'rxRefill', 'rxRepeat', 'rxTransfer', 'docAuto', 'docEfax', 'docStorage', 'docAudit', 'mic', 'sync', 'email', 'pin');
  CREATE TYPE "public"."enum_pages_blocks_clinical_workflow_rows_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum_clinical_after_patients_chips_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum_clinical_after_documentation_chips_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum_pages_blocks_clinical_followup_rows_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum_pages_blocks_clinical_connected_steps_icon" AS ENUM('booking', 'intake', 'assessment', 'documentation', 'communication', 'followup');
  CREATE TYPE "public"."enum_pages_blocks_minor_ailments_capabilities_cards_icon" AS ENUM('intake', 'safety', 'treatment', 'record');
  CREATE TYPE "public"."enum_minor_conditions_groups_conditions_icon" AS ENUM('acne', 'contact', 'diaper', 'dandruff', 'infection', 'eczema', 'ringworm', 'skin', 'coldSores', 'shingles', 'insectBites', 'impetigo', 'scabies', 'pinworms', 'reflux', 'heartburn', 'hemorrhoids', 'oralUlcers', 'nausea', 'musculoskeletal', 'cramps', 'headache', 'rhinitis', 'sinusitis', 'conjunctivitis', 'uti', 'candidiasis', 'oralCandidiasis');
  CREATE TYPE "public"."enum_pages_blocks_minor_ailments_assessment_rows_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum_pages_blocks_independent_week_days_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum_pages_blocks_province_hero_map" AS ENUM('ontario', 'alberta', 'british-columbia', 'manitoba', 'new-brunswick', 'nova-scotia', 'saskatchewan');
  CREATE TYPE "public"."enum_pages_blocks_article_index_upcoming_category" AS ENUM('clinical', 'safety', 'provincial', 'business', 'product');
  CREATE TYPE "public"."enum_pages_template" AS ENUM('default', 'home', 'province');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_extras" AS ENUM('flags', 'timer', 'badge');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_backdrop" AS ENUM('lines');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_tint" AS ENUM('sky');
  CREATE TYPE "public"."enum__pages_v_blocks_cards_items_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum__pages_v_blocks_features_rows_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum__pages_v_blocks_features_variant" AS ENUM('workflow', 'followup');
  CREATE TYPE "public"."enum__pages_v_blocks_features_ui" AS ENUM('sites', 'followup', 'appointments', 'physician', 'recall', 'assureFilters', 'staffCompetency', 'clinicalFax', 'sopUpdate', 'medsImport', 'patientProfile', 'networkPrivacy', 'rxQueue', 'injectionSeries', 'serviceDetail', 'magistralRelease', 'central', 'enterpriseOverview', 'voicePhone');
  CREATE TYPE "public"."enum__pages_v_blocks_wave_items_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum__pages_v_blocks_steps_items_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum__pages_v_blocks_callout_tone" AS ENUM('aqua', 'lavender', 'mint', 'peach');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_addons_visual" AS ENUM('magistral', 'portal', 'enterprise');
  CREATE TYPE "public"."enum__pages_v_blocks_form_input_kind" AS ENUM('text', 'email', 'tel');
  CREATE TYPE "public"."enum__pages_v_blocks_form_contacts_icon" AS ENUM('mail', 'clock', 'help');
  CREATE TYPE "public"."enum__pages_v_blocks_evidence_items_product" AS ENUM('Assure', 'Clinical', 'Magistral');
  CREATE TYPE "public"."enum__pages_v_blocks_compare_items_icon" AS ENUM('screening', 'shield', 'treatment', 'profile', 'followup', 'clock', 'flag', 'pregnant', 'diagnosis', 'filter', 'trend', 'calendar', 'intake', 'waitlist', 'group', 'rxNew', 'rxRefill', 'rxRepeat', 'rxTransfer', 'docAuto', 'docEfax', 'docStorage', 'docAudit', 'mic', 'sync', 'email', 'pin');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_index_groups_screen" AS ENUM('masterFormula', 'formulaEngine', 'riskAssessment', 'batchRecord', 'inventory', 'recalls', 'logs', 'pricing', 'enterpriseOverview', 'enterprisePrograms', 'enterpriseNetwork', 'enterpriseCommunication');
  CREATE TYPE "public"."enum__pages_v_blocks_home_values_items_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum__pages_v_blocks_home_roles_roles_items_icon" AS ENUM('screening', 'shield', 'treatment', 'profile', 'followup', 'clock', 'flag', 'pregnant', 'diagnosis', 'filter', 'trend', 'calendar', 'intake', 'waitlist', 'group', 'rxNew', 'rxRefill', 'rxRepeat', 'rxTransfer', 'docAuto', 'docEfax', 'docStorage', 'docAudit', 'mic', 'sync', 'email', 'pin');
  CREATE TYPE "public"."enum__pages_v_blocks_clinical_services_services_icon" AS ENUM('minorAilments', 'vaccination', 'injection', 'prescription', 'review', 'testing');
  CREATE TYPE "public"."enum__pages_v_blocks_clinical_services_services_tone" AS ENUM('purple', 'lavender', 'peach', 'aqua');
  CREATE TYPE "public"."enum__pages_v_blocks_clinical_minor_ailments_conditions_icon" AS ENUM('acne', 'contact', 'dandruff', 'diaper', 'eczema', 'infection', 'ringworm', 'skin');
  CREATE TYPE "public"."enum__clinical_more_v_vaccinations_vaccines_icon" AS ENUM('covid', 'syringe');
  CREATE TYPE "public"."enum__clinical_more_v_prescriptions_requests_icon" AS ENUM('screening', 'shield', 'treatment', 'profile', 'followup', 'clock', 'flag', 'pregnant', 'diagnosis', 'filter', 'trend', 'calendar', 'intake', 'waitlist', 'group', 'rxNew', 'rxRefill', 'rxRepeat', 'rxTransfer', 'docAuto', 'docEfax', 'docStorage', 'docAudit', 'mic', 'sync', 'email', 'pin');
  CREATE TYPE "public"."enum__clinical_more_v_appointments_features_icon" AS ENUM('screening', 'shield', 'treatment', 'profile', 'followup', 'clock', 'flag', 'pregnant', 'diagnosis', 'filter', 'trend', 'calendar', 'intake', 'waitlist', 'group', 'rxNew', 'rxRefill', 'rxRepeat', 'rxTransfer', 'docAuto', 'docEfax', 'docStorage', 'docAudit', 'mic', 'sync', 'email', 'pin');
  CREATE TYPE "public"."enum__pages_v_blocks_clinical_workflow_rows_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum__clinical_after_v_patients_chips_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum__clinical_after_v_documentation_chips_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum__pages_v_blocks_clinical_followup_rows_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum__pages_v_blocks_clinical_connected_steps_icon" AS ENUM('booking', 'intake', 'assessment', 'documentation', 'communication', 'followup');
  CREATE TYPE "public"."enum__pages_v_blocks_minor_ailments_capabilities_cards_icon" AS ENUM('intake', 'safety', 'treatment', 'record');
  CREATE TYPE "public"."enum__minor_conditions_v_groups_conditions_icon" AS ENUM('acne', 'contact', 'diaper', 'dandruff', 'infection', 'eczema', 'ringworm', 'skin', 'coldSores', 'shingles', 'insectBites', 'impetigo', 'scabies', 'pinworms', 'reflux', 'heartburn', 'hemorrhoids', 'oralUlcers', 'nausea', 'musculoskeletal', 'cramps', 'headache', 'rhinitis', 'sinusitis', 'conjunctivitis', 'uti', 'candidiasis', 'oralCandidiasis');
  CREATE TYPE "public"."enum__pages_v_blocks_minor_ailments_assessment_rows_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum__pages_v_blocks_independent_week_days_icon" AS ENUM('safety', 'treatment', 'record', 'province', 'redFlag', 'pharmacist', 'vaccination', 'injection', 'prescription', 'testing', 'assessment', 'safeguards', 'steps', 'progress', 'outcomes', 'plan', 'portal', 'automation', 'storefront', 'revenue', 'noIt', 'dayServices', 'dayBookings', 'dayVisits', 'dayFollowups', 'dayRevenue', 'shield', 'calendarStar', 'chartStar', 'grid', 'globe', 'collect', 'detect', 'compare', 'report', 'act', 'fax', 'email', 'sms', 'document', 'newspaper', 'book', 'history', 'roadmap', 'chipRelationship', 'chipFollowup', 'chipDose', 'chipAutofill', 'chipDocument', 'chipEfax', 'chipStorage', 'chipAudit');
  CREATE TYPE "public"."enum__pages_v_blocks_province_hero_map" AS ENUM('ontario', 'alberta', 'british-columbia', 'manitoba', 'new-brunswick', 'nova-scotia', 'saskatchewan');
  CREATE TYPE "public"."enum__pages_v_blocks_article_index_upcoming_category" AS ENUM('clinical', 'safety', 'provincial', 'business', 'product');
  CREATE TYPE "public"."enum__pages_v_version_template" AS ENUM('default', 'home', 'province');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_articles_category" AS ENUM('clinical', 'safety', 'provincial', 'business', 'product');
  CREATE TYPE "public"."enum_articles_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__articles_v_version_category" AS ENUM('clinical', 'safety', 'provincial', 'business', 'product');
  CREATE TYPE "public"."enum__articles_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_features_icon" AS ENUM('screening', 'shield', 'treatment', 'profile', 'followup', 'clock', 'flag', 'pregnant', 'diagnosis', 'filter', 'trend', 'calendar', 'intake', 'waitlist', 'group', 'rxNew', 'rxRefill', 'rxRepeat', 'rxTransfer', 'docAuto', 'docEfax', 'docStorage', 'docAudit', 'mic', 'sync', 'email', 'pin');
  CREATE TYPE "public"."enum_features_screen" AS ENUM('patientLogins', 'manageAppointments', 'portalRx', 'portalReminders', 'portalDoseReplies', 'patientProfile', 'medicineSig', 'customDrug', 'selfCare', 'healthFlags', 'autoFollowup', 'quickVaccineFlow', 'vaccineAutofill', 'vaccineEditVisit', 'injections', 'groupBooking', 'walkIn', 'doseReminders', 'reminderBookingLink', 'doseElsewhere', 'reminderHistory', 'poct', 'poctDevices', 'poctWorkflows', 'poctPhysicianReport', 'poctPatientReport', 'csvImport', 'familyDoctor', 'preVisitQuestionnaire', 'readyForPharmacist', 'voiceBooking', 'trendDashboards', 'contributingFactors', 'discovery', 'patientDemographics', 'complianceDashboard', 'rca', 'caseManagement', 'actionPlans', 'deidentify', 'minimumCohort', 'suppression', 'privacyFilters', 'privacyBroaderCuts', 'noPatientData', 'privacySameRules', 'privacyContext', 'performanceView', 'billingPins', 'followupTracking', 'correctiveActions', 'unlimitedUsers', 'quickSetup');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_redirects_type" AS ENUM('301', '302');
  CREATE TYPE "public"."enum_navigation_menus_sections_links_badge" AS ENUM('Early access', 'Launching soon', 'Coming soon');
  CREATE TABLE "pages_blocks_hero_extras" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_hero_extras",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"person_id" integer,
  	"backdrop" "enum_pages_blocks_hero_backdrop",
  	"tint" "enum_pages_blocks_hero_tint",
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_solution_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"person_id" integer,
  	"live_card_label" varchar,
  	"live_card_chip" varchar,
  	"live_card_title" varchar,
  	"live_card_item_title" varchar,
  	"live_card_item_text" varchar,
  	"note_card_title" varchar,
  	"note_card_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_pages_blocks_cards_items_icon",
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_reality_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_reality" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_features_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_pages_blocks_features_rows_icon"
  );
  
  CREATE TABLE "pages_blocks_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_features_variant" DEFAULT 'workflow',
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"art_id" integer,
  	"ui" "enum_pages_blocks_features_ui",
  	"reverse" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_two_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"left_title" varchar,
  	"left_text" varchar,
  	"right_title" varchar,
  	"right_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_wave_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"icon" "enum_pages_blocks_wave_items_icon"
  );
  
  CREATE TABLE "pages_blocks_wave" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_pages_blocks_steps_items_icon"
  );
  
  CREATE TABLE "pages_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_products_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"clinical_title" varchar,
  	"clinical_highlight" varchar,
  	"clinical_text" varchar,
  	"clinical_action_label" varchar,
  	"clinical_action_href" varchar,
  	"clinical_photo_id" integer,
  	"assure_title" varchar,
  	"assure_highlight" varchar,
  	"assure_text" varchar,
  	"assure_action_label" varchar,
  	"assure_action_href" varchar,
  	"magistral_title" varchar,
  	"magistral_highlight" varchar,
  	"magistral_text" varchar,
  	"magistral_action_label" varchar,
  	"magistral_action_href" varchar,
  	"magistral_status" varchar,
  	"magistral_photo_id" integer,
  	"voice_title" varchar,
  	"voice_highlight" varchar,
  	"voice_text" varchar,
  	"voice_action_label" varchar,
  	"voice_action_href" varchar,
  	"voice_illustration_id" integer,
  	"sites_title" varchar,
  	"sites_highlight" varchar,
  	"sites_text" varchar,
  	"sites_action_label" varchar,
  	"sites_action_href" varchar,
  	"sites_status" varchar,
  	"enterprise_title" varchar,
  	"enterprise_highlight" varchar,
  	"enterprise_text" varchar,
  	"enterprise_action_label" varchar,
  	"enterprise_action_href" varchar,
  	"enterprise_status" varchar,
  	"central_title" varchar,
  	"central_highlight" varchar,
  	"central_text" varchar,
  	"central_action_label" varchar,
  	"central_action_href" varchar,
  	"central_status" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"text" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"text" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"tone" "enum_pages_blocks_callout_tone" DEFAULT 'aqua',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"prompt" varchar DEFAULT 'Have a question that is not here? Ask our team.',
  	"contact_label" varchar,
  	"contact_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"plus" boolean
  );
  
  CREATE TABLE "pages_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"text" varchar,
  	"monthly" numeric,
  	"yearly" numeric,
  	"badge" varchar,
  	"featured" boolean,
  	"action_label" varchar,
  	"action_href" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_addons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product" varchar,
  	"status" varchar,
  	"text" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"visual" "enum_pages_blocks_pricing_addons_visual"
  );
  
  CREATE TABLE "pages_blocks_pricing_compare_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_compare" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"compare_link" varchar DEFAULT 'Compare all features',
  	"addons_tag" varchar DEFAULT 'Add-ons',
  	"addons_title" varchar,
  	"addons_text" varchar,
  	"compare_title" varchar DEFAULT 'Compare plans',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_facts_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_input" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"kind" "enum_pages_blocks_form_input_kind" DEFAULT 'text',
  	"optional" boolean,
  	"half" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_select" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"half" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_checks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_textarea" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"optional" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_form_contacts_icon",
  	"title" varchar,
  	"text" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hero" boolean,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"form_title" varchar,
  	"form_description" varchar,
  	"consent" varchar,
  	"submit" varchar,
  	"success" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_journal_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"text" varchar,
  	"meta" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_journal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"empty" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"text" varchar,
  	"meta" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"empty" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_legal_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "pages_blocks_legal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"updated" varchar,
  	"intro" varchar,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_document_sections_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_document_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "pages_blocks_document" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"updated" varchar,
  	"intro" varchar,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_evidence_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"product" "enum_pages_blocks_evidence_items_product",
  	"answer" varchar
  );
  
  CREATE TABLE "pages_blocks_evidence" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_versus_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"before" varchar,
  	"after" varchar
  );
  
  CREATE TABLE "pages_blocks_versus" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_compare_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_pages_blocks_compare_items_icon"
  );
  
  CREATE TABLE "pages_blocks_compare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_roi_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"monthly" numeric,
  	"clinical" boolean,
  	"assure" boolean,
  	"preselected" boolean
  );
  
  CREATE TABLE "pages_blocks_roi" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"inputs_title" varchar,
  	"inputs_visits_label" varchar,
  	"inputs_visits_value" numeric,
  	"inputs_fee_label" varchar,
  	"inputs_fee_value" numeric,
  	"inputs_vaccinations_label" varchar,
  	"inputs_vaccinations_value" numeric,
  	"inputs_incidents_label" varchar,
  	"inputs_incidents_value" numeric,
  	"inputs_hourly_cost_label" varchar,
  	"inputs_hourly_cost_value" numeric,
  	"inputs_minutes_per_service_label" varchar,
  	"inputs_minutes_per_service_value" numeric,
  	"inputs_minutes_per_incident_label" varchar,
  	"inputs_minutes_per_incident_value" numeric,
  	"inputs_minutes_per_visit_label" varchar,
  	"inputs_minutes_per_visit_value" numeric,
  	"plan_label" varchar,
  	"assumptions_note" varchar,
  	"results_title" varchar,
  	"results_hours_saved" varchar,
  	"results_time_value" varchar,
  	"results_extra_visits" varchar,
  	"results_extra_revenue" varchar,
  	"results_cost" varchar,
  	"results_net" varchar,
  	"disclaimer" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_index_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"screen" "enum_pages_blocks_feature_index_groups_screen"
  );
  
  CREATE TABLE "pages_blocks_feature_index_wording" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"feature_id" integer,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_index" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"split" boolean,
  	"second_eyebrow" varchar,
  	"second_title" varchar,
  	"second_side" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"proof" varchar,
  	"title" varchar,
  	"highlight" varchar,
  	"description" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"photo_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_results_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"prefix" varchar,
  	"suffix" varchar,
  	"word" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_home_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_values_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"icon" "enum_pages_blocks_home_values_items_icon"
  );
  
  CREATE TABLE "pages_blocks_home_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_roles_roles_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_pages_blocks_home_roles_roles_items_icon"
  );
  
  CREATE TABLE "pages_blocks_home_roles_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_home_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_clinical" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"screening_title" varchar,
  	"screening_text" varchar,
  	"provinces_title" varchar,
  	"provinces_text" varchar,
  	"intake_title" varchar,
  	"intake_text" varchar,
  	"intake_action_label" varchar,
  	"intake_action_href" varchar,
  	"flags_title" varchar,
  	"flags_text" varchar,
  	"testing_title" varchar,
  	"testing_text" varchar,
  	"testing_action_label" varchar,
  	"testing_action_href" varchar,
  	"testing_status" varchar,
  	"forms_title" varchar,
  	"forms_text" varchar,
  	"forms_action_label" varchar,
  	"forms_action_href" varchar,
  	"forms_status" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_services_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"photo_id" integer,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_home_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_philosophy" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"highlight" varchar,
  	"text" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_care" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"eye_label" varchar,
  	"bite_label" varchar,
  	"title" varchar,
  	"text" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_safety" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"incidents_title" varchar,
  	"incidents_text" varchar,
  	"cqi_title" varchar,
  	"cqi_text" varchar,
  	"sops_title" varchar,
  	"sops_text" varchar,
  	"sops_action_label" varchar,
  	"sops_action_href" varchar,
  	"sops_photo_id" integer,
  	"ismp_title" varchar,
  	"ismp_text" varchar,
  	"assign_title" varchar,
  	"assign_text" varchar,
  	"assessments_title" varchar,
  	"assessments_text" varchar,
  	"self_assessment_title" varchar,
  	"self_assessment_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "pages_blocks_home_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_home_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_clinical_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"person_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_clinical_services_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum_pages_blocks_clinical_services_services_icon",
  	"tone" "enum_pages_blocks_clinical_services_services_tone",
  	"badge" varchar
  );
  
  CREATE TABLE "pages_blocks_clinical_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_clinical_minor_ailments_conditions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum_pages_blocks_clinical_minor_ailments_conditions_icon"
  );
  
  CREATE TABLE "pages_blocks_clinical_minor_ailments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"photo_id" integer,
  	"action_label" varchar,
  	"action_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "clinical_more_vaccinations_vaccines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum_clinical_more_vaccinations_vaccines_icon"
  );
  
  CREATE TABLE "clinical_more_prescriptions_requests" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"detail" varchar,
  	"icon" "enum_clinical_more_prescriptions_requests_icon"
  );
  
  CREATE TABLE "clinical_more_appointments_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum_clinical_more_appointments_features_icon"
  );
  
  CREATE TABLE "clinical_more" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"vaccinations_title" varchar,
  	"vaccinations_text" varchar,
  	"vaccinations_person_id" integer,
  	"prescriptions_title" varchar,
  	"prescriptions_text" varchar,
  	"appointments_title" varchar,
  	"appointments_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_clinical_workflow_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_pages_blocks_clinical_workflow_rows_icon"
  );
  
  CREATE TABLE "pages_blocks_clinical_workflow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "clinical_after_patients_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum_clinical_after_patients_chips_icon"
  );
  
  CREATE TABLE "clinical_after_documentation_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum_clinical_after_documentation_chips_icon"
  );
  
  CREATE TABLE "clinical_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"patients_title" varchar,
  	"patients_text" varchar,
  	"patients_image_id" integer,
  	"documentation_title" varchar,
  	"documentation_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_clinical_followup_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_pages_blocks_clinical_followup_rows_icon"
  );
  
  CREATE TABLE "pages_blocks_clinical_followup" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_clinical_connected_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum_pages_blocks_clinical_connected_steps_icon"
  );
  
  CREATE TABLE "pages_blocks_clinical_connected" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_minor_ailments_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"person_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_minor_ailments_capabilities_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_pages_blocks_minor_ailments_capabilities_cards_icon"
  );
  
  CREATE TABLE "pages_blocks_minor_ailments_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "minor_conditions_groups_conditions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum_minor_conditions_groups_conditions_icon"
  );
  
  CREATE TABLE "minor_conditions_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "minor_conditions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_minor_ailments_assessment_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_pages_blocks_minor_ailments_assessment_rows_icon"
  );
  
  CREATE TABLE "pages_blocks_minor_ailments_assessment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_minor_ailments_after_visit" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"physician_eyebrow" varchar,
  	"physician_title" varchar,
  	"physician_text" varchar,
  	"followup_eyebrow" varchar,
  	"followup_title" varchar,
  	"followup_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_independent_week_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_pages_blocks_independent_week_days_icon"
  );
  
  CREATE TABLE "pages_blocks_independent_week" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_incident_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_incident_analytics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"trend_title" varchar,
  	"trend_text" varchar,
  	"factors_title" varchar,
  	"factors_text" varchar,
  	"compliance_title" varchar,
  	"compliance_text" varchar,
  	"cases_title" varchar,
  	"cases_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_incident_compliance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"list_id" integer,
  	"photo_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_incident_after_visit" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"cqi_title" varchar,
  	"cqi_text" varchar,
  	"actions_title" varchar,
  	"actions_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_province_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"map" "enum_pages_blocks_province_hero_map",
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_province_reality_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_province_reality" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_article_index_upcoming" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" "enum_pages_blocks_article_index_upcoming_category",
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_article_index" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"upcoming_label" varchar DEFAULT 'Coming soon',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"path" varchar,
  	"template" "enum_pages_template" DEFAULT 'default',
  	"gutter" numeric,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"features_id" integer,
  	"media_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_hero_extras" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_hero_extras",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"person_id" integer,
  	"backdrop" "enum__pages_v_blocks_hero_backdrop",
  	"tint" "enum__pages_v_blocks_hero_tint",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_solution_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"person_id" integer,
  	"live_card_label" varchar,
  	"live_card_chip" varchar,
  	"live_card_title" varchar,
  	"live_card_item_title" varchar,
  	"live_card_item_text" varchar,
  	"note_card_title" varchar,
  	"note_card_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__pages_v_blocks_cards_items_icon",
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_reality_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_reality" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_features_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__pages_v_blocks_features_rows_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_features_variant" DEFAULT 'workflow',
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"art_id" integer,
  	"ui" "enum__pages_v_blocks_features_ui",
  	"reverse" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_two_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"left_title" varchar,
  	"left_text" varchar,
  	"right_title" varchar,
  	"right_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_wave_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"icon" "enum__pages_v_blocks_wave_items_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_wave" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__pages_v_blocks_steps_items_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_products_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"clinical_title" varchar,
  	"clinical_highlight" varchar,
  	"clinical_text" varchar,
  	"clinical_action_label" varchar,
  	"clinical_action_href" varchar,
  	"clinical_photo_id" integer,
  	"assure_title" varchar,
  	"assure_highlight" varchar,
  	"assure_text" varchar,
  	"assure_action_label" varchar,
  	"assure_action_href" varchar,
  	"magistral_title" varchar,
  	"magistral_highlight" varchar,
  	"magistral_text" varchar,
  	"magistral_action_label" varchar,
  	"magistral_action_href" varchar,
  	"magistral_status" varchar,
  	"magistral_photo_id" integer,
  	"voice_title" varchar,
  	"voice_highlight" varchar,
  	"voice_text" varchar,
  	"voice_action_label" varchar,
  	"voice_action_href" varchar,
  	"voice_illustration_id" integer,
  	"sites_title" varchar,
  	"sites_highlight" varchar,
  	"sites_text" varchar,
  	"sites_action_label" varchar,
  	"sites_action_href" varchar,
  	"sites_status" varchar,
  	"enterprise_title" varchar,
  	"enterprise_highlight" varchar,
  	"enterprise_text" varchar,
  	"enterprise_action_label" varchar,
  	"enterprise_action_href" varchar,
  	"enterprise_status" varchar,
  	"central_title" varchar,
  	"central_highlight" varchar,
  	"central_text" varchar,
  	"central_action_label" varchar,
  	"central_action_href" varchar,
  	"central_status" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"text" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"text" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"tone" "enum__pages_v_blocks_callout_tone" DEFAULT 'aqua',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"q" varchar,
  	"a" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"prompt" varchar DEFAULT 'Have a question that is not here? Ask our team.',
  	"contact_label" varchar,
  	"contact_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"plus" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"text" varchar,
  	"monthly" numeric,
  	"yearly" numeric,
  	"badge" varchar,
  	"featured" boolean,
  	"action_label" varchar,
  	"action_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_addons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"product" varchar,
  	"status" varchar,
  	"text" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"visual" "enum__pages_v_blocks_pricing_addons_visual",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_compare_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_compare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"compare_link" varchar DEFAULT 'Compare all features',
  	"addons_tag" varchar DEFAULT 'Add-ons',
  	"addons_title" varchar,
  	"addons_text" varchar,
  	"compare_title" varchar DEFAULT 'Compare plans',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_facts_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_input" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"kind" "enum__pages_v_blocks_form_input_kind" DEFAULT 'text',
  	"optional" boolean,
  	"half" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_select" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"half" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_checks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_textarea" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"optional" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_form_contacts_icon",
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero" boolean,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"form_title" varchar,
  	"form_description" varchar,
  	"consent" varchar,
  	"submit" varchar,
  	"success" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_journal_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"text" varchar,
  	"meta" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_journal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"empty" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"text" varchar,
  	"meta" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"empty" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_legal_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_legal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated" varchar,
  	"intro" varchar,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_document_sections_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_document_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_document" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"updated" varchar,
  	"intro" varchar,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_evidence_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"product" "enum__pages_v_blocks_evidence_items_product",
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_evidence" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_versus_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"before" varchar,
  	"after" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_versus" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_compare_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__pages_v_blocks_compare_items_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_compare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_roi_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"monthly" numeric,
  	"clinical" boolean,
  	"assure" boolean,
  	"preselected" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_roi" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"inputs_title" varchar,
  	"inputs_visits_label" varchar,
  	"inputs_visits_value" numeric,
  	"inputs_fee_label" varchar,
  	"inputs_fee_value" numeric,
  	"inputs_vaccinations_label" varchar,
  	"inputs_vaccinations_value" numeric,
  	"inputs_incidents_label" varchar,
  	"inputs_incidents_value" numeric,
  	"inputs_hourly_cost_label" varchar,
  	"inputs_hourly_cost_value" numeric,
  	"inputs_minutes_per_service_label" varchar,
  	"inputs_minutes_per_service_value" numeric,
  	"inputs_minutes_per_incident_label" varchar,
  	"inputs_minutes_per_incident_value" numeric,
  	"inputs_minutes_per_visit_label" varchar,
  	"inputs_minutes_per_visit_value" numeric,
  	"plan_label" varchar,
  	"assumptions_note" varchar,
  	"results_title" varchar,
  	"results_hours_saved" varchar,
  	"results_time_value" varchar,
  	"results_extra_visits" varchar,
  	"results_extra_revenue" varchar,
  	"results_cost" varchar,
  	"results_net" varchar,
  	"disclaimer" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_index_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"screen" "enum__pages_v_blocks_feature_index_groups_screen",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_index_wording" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"feature_id" integer,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_index" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"split" boolean,
  	"second_eyebrow" varchar,
  	"second_title" varchar,
  	"second_side" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"proof" varchar,
  	"title" varchar,
  	"highlight" varchar,
  	"description" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"photo_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_results_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"prefix" varchar,
  	"suffix" varchar,
  	"word" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_values_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"icon" "enum__pages_v_blocks_home_values_items_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_roles_roles_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__pages_v_blocks_home_roles_roles_items_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_roles_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_clinical" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"screening_title" varchar,
  	"screening_text" varchar,
  	"provinces_title" varchar,
  	"provinces_text" varchar,
  	"intake_title" varchar,
  	"intake_text" varchar,
  	"intake_action_label" varchar,
  	"intake_action_href" varchar,
  	"flags_title" varchar,
  	"flags_text" varchar,
  	"testing_title" varchar,
  	"testing_text" varchar,
  	"testing_action_label" varchar,
  	"testing_action_href" varchar,
  	"testing_status" varchar,
  	"forms_title" varchar,
  	"forms_text" varchar,
  	"forms_action_label" varchar,
  	"forms_action_href" varchar,
  	"forms_status" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_services_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"photo_id" integer,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_philosophy" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"highlight" varchar,
  	"text" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_care" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"eye_label" varchar,
  	"bite_label" varchar,
  	"title" varchar,
  	"text" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_safety" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"incidents_title" varchar,
  	"incidents_text" varchar,
  	"cqi_title" varchar,
  	"cqi_text" varchar,
  	"sops_title" varchar,
  	"sops_text" varchar,
  	"sops_action_label" varchar,
  	"sops_action_href" varchar,
  	"sops_photo_id" integer,
  	"ismp_title" varchar,
  	"ismp_text" varchar,
  	"assign_title" varchar,
  	"assign_text" varchar,
  	"assessments_title" varchar,
  	"assessments_text" varchar,
  	"self_assessment_title" varchar,
  	"self_assessment_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"photo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"action_label" varchar,
  	"action_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_clinical_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"person_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_clinical_services_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum__pages_v_blocks_clinical_services_services_icon",
  	"tone" "enum__pages_v_blocks_clinical_services_services_tone",
  	"badge" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_clinical_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_clinical_minor_ailments_conditions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum__pages_v_blocks_clinical_minor_ailments_conditions_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_clinical_minor_ailments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"photo_id" integer,
  	"action_label" varchar,
  	"action_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_clinical_more_v_vaccinations_vaccines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum__clinical_more_v_vaccinations_vaccines_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_clinical_more_v_prescriptions_requests" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"detail" varchar,
  	"icon" "enum__clinical_more_v_prescriptions_requests_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_clinical_more_v_appointments_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum__clinical_more_v_appointments_features_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_clinical_more_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"vaccinations_title" varchar,
  	"vaccinations_text" varchar,
  	"vaccinations_person_id" integer,
  	"prescriptions_title" varchar,
  	"prescriptions_text" varchar,
  	"appointments_title" varchar,
  	"appointments_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_clinical_workflow_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__pages_v_blocks_clinical_workflow_rows_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_clinical_workflow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_clinical_after_v_patients_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum__clinical_after_v_patients_chips_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_clinical_after_v_documentation_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum__clinical_after_v_documentation_chips_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_clinical_after_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"patients_title" varchar,
  	"patients_text" varchar,
  	"patients_image_id" integer,
  	"documentation_title" varchar,
  	"documentation_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_clinical_followup_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__pages_v_blocks_clinical_followup_rows_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_clinical_followup" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_clinical_connected_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum__pages_v_blocks_clinical_connected_steps_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_clinical_connected" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_minor_ailments_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"person_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_minor_ailments_capabilities_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__pages_v_blocks_minor_ailments_capabilities_cards_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_minor_ailments_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_minor_conditions_v_groups_conditions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum__minor_conditions_v_groups_conditions_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_minor_conditions_v_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_minor_conditions_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_minor_ailments_assessment_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__pages_v_blocks_minor_ailments_assessment_rows_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_minor_ailments_assessment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_minor_ailments_after_visit" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"physician_eyebrow" varchar,
  	"physician_title" varchar,
  	"physician_text" varchar,
  	"followup_eyebrow" varchar,
  	"followup_title" varchar,
  	"followup_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_independent_week_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__pages_v_blocks_independent_week_days_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_independent_week" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_incident_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_incident_analytics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"trend_title" varchar,
  	"trend_text" varchar,
  	"factors_title" varchar,
  	"factors_text" varchar,
  	"compliance_title" varchar,
  	"compliance_text" varchar,
  	"cases_title" varchar,
  	"cases_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_incident_compliance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"list_id" integer,
  	"photo_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_incident_after_visit" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"cqi_title" varchar,
  	"cqi_text" varchar,
  	"actions_title" varchar,
  	"actions_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_province_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"map" "enum__pages_v_blocks_province_hero_map",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_province_reality_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_province_reality" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"side" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_index_upcoming" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"category" "enum__pages_v_blocks_article_index_upcoming_category",
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_index" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"upcoming_label" varchar DEFAULT 'Coming soon',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_path" varchar,
  	"version_template" "enum__pages_v_version_template" DEFAULT 'default',
  	"version_gutter" numeric,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"features_id" integer,
  	"media_id" integer
  );
  
  CREATE TABLE "articles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"slug" varchar,
  	"category" "enum_articles_category",
  	"author" varchar,
  	"date" timestamp(3) with time zone,
  	"read_time" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_articles_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_articles_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_slug" varchar,
  	"version_category" "enum__articles_v_version_category",
  	"version_author" varchar,
  	"version_date" timestamp(3) with time zone,
  	"version_read_time" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__articles_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "features" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"icon" "enum_features_icon" NOT NULL,
  	"screen" "enum_features_screen",
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric
  );
  
  CREATE TABLE "form_submissions_answers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form" varchar NOT NULL,
  	"path" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" "enum_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"type" "enum_redirects_type" NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"articles_id" integer,
  	"features_id" integer,
  	"media_id" integer,
  	"form_submissions_id" integer,
  	"users_id" integer,
  	"redirects_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "navigation_menus_sections_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"badge" "enum_navigation_menus_sections_links_badge"
  );
  
  CREATE TABLE "navigation_menus_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_menus" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"demo_label" varchar NOT NULL,
  	"demo_href" varchar NOT NULL,
  	"accounts_signup_label" varchar NOT NULL,
  	"accounts_signup_href" varchar NOT NULL,
  	"accounts_patient_label" varchar NOT NULL,
  	"accounts_patient_href" varchar NOT NULL,
  	"accounts_pharmacy_label" varchar NOT NULL,
  	"accounts_pharmacy_href" varchar NOT NULL,
  	"accounts_assure_label" varchar NOT NULL,
  	"accounts_assure_href" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tagline" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"logins_heading" varchar NOT NULL,
  	"copyright" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "blog" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"back_label" varchar NOT NULL,
  	"back_href" varchar NOT NULL,
  	"more_title" varchar NOT NULL,
  	"cta_eyebrow" varchar NOT NULL,
  	"cta_title" varchar NOT NULL,
  	"cta_text" varchar,
  	"cta_action_label" varchar NOT NULL,
  	"cta_action_href" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "pages_blocks_hero_extras" ADD CONSTRAINT "pages_blocks_hero_extras_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_person_id_media_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_solution_hero" ADD CONSTRAINT "pages_blocks_solution_hero_person_id_media_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_solution_hero" ADD CONSTRAINT "pages_blocks_solution_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cards_items" ADD CONSTRAINT "pages_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cards" ADD CONSTRAINT "pages_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_reality_items" ADD CONSTRAINT "pages_blocks_reality_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_reality"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_reality" ADD CONSTRAINT "pages_blocks_reality_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_features_rows" ADD CONSTRAINT "pages_blocks_features_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_features" ADD CONSTRAINT "pages_blocks_features_art_id_media_id_fk" FOREIGN KEY ("art_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_features" ADD CONSTRAINT "pages_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_two_card" ADD CONSTRAINT "pages_blocks_two_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_wave_items" ADD CONSTRAINT "pages_blocks_wave_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_wave"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_wave" ADD CONSTRAINT "pages_blocks_wave_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps_items" ADD CONSTRAINT "pages_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps" ADD CONSTRAINT "pages_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_products_grid" ADD CONSTRAINT "pages_blocks_products_grid_clinical_photo_id_media_id_fk" FOREIGN KEY ("clinical_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_products_grid" ADD CONSTRAINT "pages_blocks_products_grid_magistral_photo_id_media_id_fk" FOREIGN KEY ("magistral_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_products_grid" ADD CONSTRAINT "pages_blocks_products_grid_voice_illustration_id_media_id_fk" FOREIGN KEY ("voice_illustration_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_products_grid" ADD CONSTRAINT "pages_blocks_products_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_callout" ADD CONSTRAINT "pages_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_plans_features" ADD CONSTRAINT "pages_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_plans" ADD CONSTRAINT "pages_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_addons" ADD CONSTRAINT "pages_blocks_pricing_addons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_compare_rows" ADD CONSTRAINT "pages_blocks_pricing_compare_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_compare" ADD CONSTRAINT "pages_blocks_pricing_compare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing" ADD CONSTRAINT "pages_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_facts_items" ADD CONSTRAINT "pages_blocks_facts_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_facts" ADD CONSTRAINT "pages_blocks_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_input" ADD CONSTRAINT "pages_blocks_form_input_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_select" ADD CONSTRAINT "pages_blocks_form_select_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_checks" ADD CONSTRAINT "pages_blocks_form_checks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_textarea" ADD CONSTRAINT "pages_blocks_form_textarea_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_contacts" ADD CONSTRAINT "pages_blocks_form_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form" ADD CONSTRAINT "pages_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_journal_items" ADD CONSTRAINT "pages_blocks_journal_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_journal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_journal" ADD CONSTRAINT "pages_blocks_journal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_list_items" ADD CONSTRAINT "pages_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_list" ADD CONSTRAINT "pages_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_legal_sections" ADD CONSTRAINT "pages_blocks_legal_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_legal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_legal" ADD CONSTRAINT "pages_blocks_legal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_document_sections_table_rows" ADD CONSTRAINT "pages_blocks_document_sections_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_document_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_document_sections" ADD CONSTRAINT "pages_blocks_document_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_document"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_document" ADD CONSTRAINT "pages_blocks_document_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_table_rows" ADD CONSTRAINT "pages_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_table" ADD CONSTRAINT "pages_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_evidence_items" ADD CONSTRAINT "pages_blocks_evidence_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_evidence"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_evidence" ADD CONSTRAINT "pages_blocks_evidence_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_versus_items" ADD CONSTRAINT "pages_blocks_versus_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_versus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_versus" ADD CONSTRAINT "pages_blocks_versus_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_compare_items" ADD CONSTRAINT "pages_blocks_compare_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_compare" ADD CONSTRAINT "pages_blocks_compare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_roi_plans" ADD CONSTRAINT "pages_blocks_roi_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_roi"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_roi" ADD CONSTRAINT "pages_blocks_roi_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_index_groups" ADD CONSTRAINT "pages_blocks_feature_index_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_index_wording" ADD CONSTRAINT "pages_blocks_feature_index_wording_feature_id_features_id_fk" FOREIGN KEY ("feature_id") REFERENCES "public"."features"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_index_wording" ADD CONSTRAINT "pages_blocks_feature_index_wording_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_index" ADD CONSTRAINT "pages_blocks_feature_index_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero" ADD CONSTRAINT "pages_blocks_home_hero_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero" ADD CONSTRAINT "pages_blocks_home_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_logos" ADD CONSTRAINT "pages_blocks_home_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_results_results" ADD CONSTRAINT "pages_blocks_home_results_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_results"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_results" ADD CONSTRAINT "pages_blocks_home_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_values_items" ADD CONSTRAINT "pages_blocks_home_values_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_values" ADD CONSTRAINT "pages_blocks_home_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_roles_roles_items" ADD CONSTRAINT "pages_blocks_home_roles_roles_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_roles_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_roles_roles" ADD CONSTRAINT "pages_blocks_home_roles_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_roles" ADD CONSTRAINT "pages_blocks_home_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_clinical" ADD CONSTRAINT "pages_blocks_home_clinical_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_services_items" ADD CONSTRAINT "pages_blocks_home_services_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_services_items" ADD CONSTRAINT "pages_blocks_home_services_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_services" ADD CONSTRAINT "pages_blocks_home_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_philosophy" ADD CONSTRAINT "pages_blocks_home_philosophy_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_care" ADD CONSTRAINT "pages_blocks_home_care_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_care" ADD CONSTRAINT "pages_blocks_home_care_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_safety" ADD CONSTRAINT "pages_blocks_home_safety_sops_photo_id_media_id_fk" FOREIGN KEY ("sops_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_safety" ADD CONSTRAINT "pages_blocks_home_safety_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_testimonials_items" ADD CONSTRAINT "pages_blocks_home_testimonials_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_testimonials_items" ADD CONSTRAINT "pages_blocks_home_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_testimonials" ADD CONSTRAINT "pages_blocks_home_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_cta" ADD CONSTRAINT "pages_blocks_home_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_hero" ADD CONSTRAINT "pages_blocks_clinical_hero_person_id_media_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_hero" ADD CONSTRAINT "pages_blocks_clinical_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_services_services" ADD CONSTRAINT "pages_blocks_clinical_services_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_clinical_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_services" ADD CONSTRAINT "pages_blocks_clinical_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_minor_ailments_conditions" ADD CONSTRAINT "pages_blocks_clinical_minor_ailments_conditions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_clinical_minor_ailments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_minor_ailments" ADD CONSTRAINT "pages_blocks_clinical_minor_ailments_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_minor_ailments" ADD CONSTRAINT "pages_blocks_clinical_minor_ailments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clinical_more_vaccinations_vaccines" ADD CONSTRAINT "clinical_more_vaccinations_vaccines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."clinical_more"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clinical_more_prescriptions_requests" ADD CONSTRAINT "clinical_more_prescriptions_requests_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."clinical_more"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clinical_more_appointments_features" ADD CONSTRAINT "clinical_more_appointments_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."clinical_more"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clinical_more" ADD CONSTRAINT "clinical_more_vaccinations_person_id_media_id_fk" FOREIGN KEY ("vaccinations_person_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "clinical_more" ADD CONSTRAINT "clinical_more_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_workflow_rows" ADD CONSTRAINT "pages_blocks_clinical_workflow_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_clinical_workflow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_workflow" ADD CONSTRAINT "pages_blocks_clinical_workflow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clinical_after_patients_chips" ADD CONSTRAINT "clinical_after_patients_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."clinical_after"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clinical_after_documentation_chips" ADD CONSTRAINT "clinical_after_documentation_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."clinical_after"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clinical_after" ADD CONSTRAINT "clinical_after_patients_image_id_media_id_fk" FOREIGN KEY ("patients_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "clinical_after" ADD CONSTRAINT "clinical_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_followup_rows" ADD CONSTRAINT "pages_blocks_clinical_followup_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_clinical_followup"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_followup" ADD CONSTRAINT "pages_blocks_clinical_followup_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_connected_steps" ADD CONSTRAINT "pages_blocks_clinical_connected_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_clinical_connected"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_clinical_connected" ADD CONSTRAINT "pages_blocks_clinical_connected_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_minor_ailments_hero" ADD CONSTRAINT "pages_blocks_minor_ailments_hero_person_id_media_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_minor_ailments_hero" ADD CONSTRAINT "pages_blocks_minor_ailments_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_minor_ailments_capabilities_cards" ADD CONSTRAINT "pages_blocks_minor_ailments_capabilities_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_minor_ailments_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_minor_ailments_capabilities" ADD CONSTRAINT "pages_blocks_minor_ailments_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "minor_conditions_groups_conditions" ADD CONSTRAINT "minor_conditions_groups_conditions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."minor_conditions_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "minor_conditions_groups" ADD CONSTRAINT "minor_conditions_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."minor_conditions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "minor_conditions" ADD CONSTRAINT "minor_conditions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_minor_ailments_assessment_rows" ADD CONSTRAINT "pages_blocks_minor_ailments_assessment_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_minor_ailments_assessment"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_minor_ailments_assessment" ADD CONSTRAINT "pages_blocks_minor_ailments_assessment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_minor_ailments_after_visit" ADD CONSTRAINT "pages_blocks_minor_ailments_after_visit_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_independent_week_days" ADD CONSTRAINT "pages_blocks_independent_week_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_independent_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_independent_week" ADD CONSTRAINT "pages_blocks_independent_week_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_incident_hero" ADD CONSTRAINT "pages_blocks_incident_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_incident_analytics" ADD CONSTRAINT "pages_blocks_incident_analytics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_incident_compliance" ADD CONSTRAINT "pages_blocks_incident_compliance_list_id_media_id_fk" FOREIGN KEY ("list_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_incident_compliance" ADD CONSTRAINT "pages_blocks_incident_compliance_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_incident_compliance" ADD CONSTRAINT "pages_blocks_incident_compliance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_incident_after_visit" ADD CONSTRAINT "pages_blocks_incident_after_visit_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_province_hero" ADD CONSTRAINT "pages_blocks_province_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_province_reality_items" ADD CONSTRAINT "pages_blocks_province_reality_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_province_reality"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_province_reality" ADD CONSTRAINT "pages_blocks_province_reality_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_index_upcoming" ADD CONSTRAINT "pages_blocks_article_index_upcoming_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_article_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_index" ADD CONSTRAINT "pages_blocks_article_index_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_texts" ADD CONSTRAINT "pages_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_features_fk" FOREIGN KEY ("features_id") REFERENCES "public"."features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_extras" ADD CONSTRAINT "_pages_v_blocks_hero_extras_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_person_id_media_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_solution_hero" ADD CONSTRAINT "_pages_v_blocks_solution_hero_person_id_media_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_solution_hero" ADD CONSTRAINT "_pages_v_blocks_solution_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cards_items" ADD CONSTRAINT "_pages_v_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cards" ADD CONSTRAINT "_pages_v_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_reality_items" ADD CONSTRAINT "_pages_v_blocks_reality_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_reality"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_reality" ADD CONSTRAINT "_pages_v_blocks_reality_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_features_rows" ADD CONSTRAINT "_pages_v_blocks_features_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_features" ADD CONSTRAINT "_pages_v_blocks_features_art_id_media_id_fk" FOREIGN KEY ("art_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_features" ADD CONSTRAINT "_pages_v_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_two_card" ADD CONSTRAINT "_pages_v_blocks_two_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_wave_items" ADD CONSTRAINT "_pages_v_blocks_wave_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_wave"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_wave" ADD CONSTRAINT "_pages_v_blocks_wave_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_steps_items" ADD CONSTRAINT "_pages_v_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_steps" ADD CONSTRAINT "_pages_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_products_grid" ADD CONSTRAINT "_pages_v_blocks_products_grid_clinical_photo_id_media_id_fk" FOREIGN KEY ("clinical_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_products_grid" ADD CONSTRAINT "_pages_v_blocks_products_grid_magistral_photo_id_media_id_fk" FOREIGN KEY ("magistral_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_products_grid" ADD CONSTRAINT "_pages_v_blocks_products_grid_voice_illustration_id_media_id_fk" FOREIGN KEY ("voice_illustration_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_products_grid" ADD CONSTRAINT "_pages_v_blocks_products_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_callout" ADD CONSTRAINT "_pages_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_plans_features" ADD CONSTRAINT "_pages_v_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD CONSTRAINT "_pages_v_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_addons" ADD CONSTRAINT "_pages_v_blocks_pricing_addons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_compare_rows" ADD CONSTRAINT "_pages_v_blocks_pricing_compare_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_compare" ADD CONSTRAINT "_pages_v_blocks_pricing_compare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing" ADD CONSTRAINT "_pages_v_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_facts_items" ADD CONSTRAINT "_pages_v_blocks_facts_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_facts" ADD CONSTRAINT "_pages_v_blocks_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_input" ADD CONSTRAINT "_pages_v_blocks_form_input_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_select" ADD CONSTRAINT "_pages_v_blocks_form_select_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_checks" ADD CONSTRAINT "_pages_v_blocks_form_checks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_textarea" ADD CONSTRAINT "_pages_v_blocks_form_textarea_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_contacts" ADD CONSTRAINT "_pages_v_blocks_form_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form" ADD CONSTRAINT "_pages_v_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_journal_items" ADD CONSTRAINT "_pages_v_blocks_journal_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_journal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_journal" ADD CONSTRAINT "_pages_v_blocks_journal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_list_items" ADD CONSTRAINT "_pages_v_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_list" ADD CONSTRAINT "_pages_v_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_legal_sections" ADD CONSTRAINT "_pages_v_blocks_legal_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_legal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_legal" ADD CONSTRAINT "_pages_v_blocks_legal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_document_sections_table_rows" ADD CONSTRAINT "_pages_v_blocks_document_sections_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_document_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_document_sections" ADD CONSTRAINT "_pages_v_blocks_document_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_document"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_document" ADD CONSTRAINT "_pages_v_blocks_document_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_table_rows" ADD CONSTRAINT "_pages_v_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_table" ADD CONSTRAINT "_pages_v_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_evidence_items" ADD CONSTRAINT "_pages_v_blocks_evidence_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_evidence"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_evidence" ADD CONSTRAINT "_pages_v_blocks_evidence_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_versus_items" ADD CONSTRAINT "_pages_v_blocks_versus_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_versus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_versus" ADD CONSTRAINT "_pages_v_blocks_versus_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_compare_items" ADD CONSTRAINT "_pages_v_blocks_compare_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_compare" ADD CONSTRAINT "_pages_v_blocks_compare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_roi_plans" ADD CONSTRAINT "_pages_v_blocks_roi_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_roi"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_roi" ADD CONSTRAINT "_pages_v_blocks_roi_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_index_groups" ADD CONSTRAINT "_pages_v_blocks_feature_index_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_feature_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_index_wording" ADD CONSTRAINT "_pages_v_blocks_feature_index_wording_feature_id_features_id_fk" FOREIGN KEY ("feature_id") REFERENCES "public"."features"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_index_wording" ADD CONSTRAINT "_pages_v_blocks_feature_index_wording_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_feature_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_index" ADD CONSTRAINT "_pages_v_blocks_feature_index_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero" ADD CONSTRAINT "_pages_v_blocks_home_hero_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero" ADD CONSTRAINT "_pages_v_blocks_home_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_logos" ADD CONSTRAINT "_pages_v_blocks_home_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_results_results" ADD CONSTRAINT "_pages_v_blocks_home_results_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_results"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_results" ADD CONSTRAINT "_pages_v_blocks_home_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_values_items" ADD CONSTRAINT "_pages_v_blocks_home_values_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_values" ADD CONSTRAINT "_pages_v_blocks_home_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_roles_roles_items" ADD CONSTRAINT "_pages_v_blocks_home_roles_roles_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_roles_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_roles_roles" ADD CONSTRAINT "_pages_v_blocks_home_roles_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_roles" ADD CONSTRAINT "_pages_v_blocks_home_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_clinical" ADD CONSTRAINT "_pages_v_blocks_home_clinical_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_services_items" ADD CONSTRAINT "_pages_v_blocks_home_services_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_services_items" ADD CONSTRAINT "_pages_v_blocks_home_services_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_services" ADD CONSTRAINT "_pages_v_blocks_home_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_philosophy" ADD CONSTRAINT "_pages_v_blocks_home_philosophy_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_care" ADD CONSTRAINT "_pages_v_blocks_home_care_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_care" ADD CONSTRAINT "_pages_v_blocks_home_care_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_safety" ADD CONSTRAINT "_pages_v_blocks_home_safety_sops_photo_id_media_id_fk" FOREIGN KEY ("sops_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_safety" ADD CONSTRAINT "_pages_v_blocks_home_safety_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_testimonials_items" ADD CONSTRAINT "_pages_v_blocks_home_testimonials_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_testimonials_items" ADD CONSTRAINT "_pages_v_blocks_home_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_testimonials" ADD CONSTRAINT "_pages_v_blocks_home_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_cta" ADD CONSTRAINT "_pages_v_blocks_home_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_hero" ADD CONSTRAINT "_pages_v_blocks_clinical_hero_person_id_media_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_hero" ADD CONSTRAINT "_pages_v_blocks_clinical_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_services_services" ADD CONSTRAINT "_pages_v_blocks_clinical_services_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_clinical_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_services" ADD CONSTRAINT "_pages_v_blocks_clinical_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_minor_ailments_conditions" ADD CONSTRAINT "_pages_v_blocks_clinical_minor_ailments_conditions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_clinical_minor_ailments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_minor_ailments" ADD CONSTRAINT "_pages_v_blocks_clinical_minor_ailments_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_minor_ailments" ADD CONSTRAINT "_pages_v_blocks_clinical_minor_ailments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_clinical_more_v_vaccinations_vaccines" ADD CONSTRAINT "_clinical_more_v_vaccinations_vaccines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_clinical_more_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_clinical_more_v_prescriptions_requests" ADD CONSTRAINT "_clinical_more_v_prescriptions_requests_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_clinical_more_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_clinical_more_v_appointments_features" ADD CONSTRAINT "_clinical_more_v_appointments_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_clinical_more_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_clinical_more_v" ADD CONSTRAINT "_clinical_more_v_vaccinations_person_id_media_id_fk" FOREIGN KEY ("vaccinations_person_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_clinical_more_v" ADD CONSTRAINT "_clinical_more_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_workflow_rows" ADD CONSTRAINT "_pages_v_blocks_clinical_workflow_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_clinical_workflow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_workflow" ADD CONSTRAINT "_pages_v_blocks_clinical_workflow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_clinical_after_v_patients_chips" ADD CONSTRAINT "_clinical_after_v_patients_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_clinical_after_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_clinical_after_v_documentation_chips" ADD CONSTRAINT "_clinical_after_v_documentation_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_clinical_after_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_clinical_after_v" ADD CONSTRAINT "_clinical_after_v_patients_image_id_media_id_fk" FOREIGN KEY ("patients_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_clinical_after_v" ADD CONSTRAINT "_clinical_after_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_followup_rows" ADD CONSTRAINT "_pages_v_blocks_clinical_followup_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_clinical_followup"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_followup" ADD CONSTRAINT "_pages_v_blocks_clinical_followup_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_connected_steps" ADD CONSTRAINT "_pages_v_blocks_clinical_connected_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_clinical_connected"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clinical_connected" ADD CONSTRAINT "_pages_v_blocks_clinical_connected_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_minor_ailments_hero" ADD CONSTRAINT "_pages_v_blocks_minor_ailments_hero_person_id_media_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_minor_ailments_hero" ADD CONSTRAINT "_pages_v_blocks_minor_ailments_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_minor_ailments_capabilities_cards" ADD CONSTRAINT "_pages_v_blocks_minor_ailments_capabilities_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_minor_ailments_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_minor_ailments_capabilities" ADD CONSTRAINT "_pages_v_blocks_minor_ailments_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_minor_conditions_v_groups_conditions" ADD CONSTRAINT "_minor_conditions_v_groups_conditions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_minor_conditions_v_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_minor_conditions_v_groups" ADD CONSTRAINT "_minor_conditions_v_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_minor_conditions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_minor_conditions_v" ADD CONSTRAINT "_minor_conditions_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_minor_ailments_assessment_rows" ADD CONSTRAINT "_pages_v_blocks_minor_ailments_assessment_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_minor_ailments_assessment"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_minor_ailments_assessment" ADD CONSTRAINT "_pages_v_blocks_minor_ailments_assessment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_minor_ailments_after_visit" ADD CONSTRAINT "_pages_v_blocks_minor_ailments_after_visit_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_independent_week_days" ADD CONSTRAINT "_pages_v_blocks_independent_week_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_independent_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_independent_week" ADD CONSTRAINT "_pages_v_blocks_independent_week_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_incident_hero" ADD CONSTRAINT "_pages_v_blocks_incident_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_incident_analytics" ADD CONSTRAINT "_pages_v_blocks_incident_analytics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_incident_compliance" ADD CONSTRAINT "_pages_v_blocks_incident_compliance_list_id_media_id_fk" FOREIGN KEY ("list_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_incident_compliance" ADD CONSTRAINT "_pages_v_blocks_incident_compliance_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_incident_compliance" ADD CONSTRAINT "_pages_v_blocks_incident_compliance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_incident_after_visit" ADD CONSTRAINT "_pages_v_blocks_incident_after_visit_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_province_hero" ADD CONSTRAINT "_pages_v_blocks_province_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_province_reality_items" ADD CONSTRAINT "_pages_v_blocks_province_reality_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_province_reality"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_province_reality" ADD CONSTRAINT "_pages_v_blocks_province_reality_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_index_upcoming" ADD CONSTRAINT "_pages_v_blocks_article_index_upcoming_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_article_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_index" ADD CONSTRAINT "_pages_v_blocks_article_index_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_texts" ADD CONSTRAINT "_pages_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_features_fk" FOREIGN KEY ("features_id") REFERENCES "public"."features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_parent_id_articles_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_submissions_answers" ADD CONSTRAINT "form_submissions_answers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_features_fk" FOREIGN KEY ("features_id") REFERENCES "public"."features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_menus_sections_links" ADD CONSTRAINT "navigation_menus_sections_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_menus_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_menus_sections" ADD CONSTRAINT "navigation_menus_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_menus" ADD CONSTRAINT "navigation_menus_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_texts" ADD CONSTRAINT "site_settings_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_extras_order_idx" ON "pages_blocks_hero_extras" USING btree ("order");
  CREATE INDEX "pages_blocks_hero_extras_parent_idx" ON "pages_blocks_hero_extras" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_person_idx" ON "pages_blocks_hero" USING btree ("person_id");
  CREATE INDEX "pages_blocks_solution_hero_order_idx" ON "pages_blocks_solution_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_solution_hero_parent_id_idx" ON "pages_blocks_solution_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_solution_hero_path_idx" ON "pages_blocks_solution_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_solution_hero_person_idx" ON "pages_blocks_solution_hero" USING btree ("person_id");
  CREATE INDEX "pages_blocks_cards_items_order_idx" ON "pages_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_cards_items_parent_id_idx" ON "pages_blocks_cards_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_order_idx" ON "pages_blocks_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_cards_parent_id_idx" ON "pages_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_path_idx" ON "pages_blocks_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_reality_items_order_idx" ON "pages_blocks_reality_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_reality_items_parent_id_idx" ON "pages_blocks_reality_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_reality_order_idx" ON "pages_blocks_reality" USING btree ("_order");
  CREATE INDEX "pages_blocks_reality_parent_id_idx" ON "pages_blocks_reality" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_reality_path_idx" ON "pages_blocks_reality" USING btree ("_path");
  CREATE INDEX "pages_blocks_features_rows_order_idx" ON "pages_blocks_features_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_features_rows_parent_id_idx" ON "pages_blocks_features_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_order_idx" ON "pages_blocks_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_features_parent_id_idx" ON "pages_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_path_idx" ON "pages_blocks_features" USING btree ("_path");
  CREATE INDEX "pages_blocks_features_art_idx" ON "pages_blocks_features" USING btree ("art_id");
  CREATE INDEX "pages_blocks_two_card_order_idx" ON "pages_blocks_two_card" USING btree ("_order");
  CREATE INDEX "pages_blocks_two_card_parent_id_idx" ON "pages_blocks_two_card" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_two_card_path_idx" ON "pages_blocks_two_card" USING btree ("_path");
  CREATE INDEX "pages_blocks_wave_items_order_idx" ON "pages_blocks_wave_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_wave_items_parent_id_idx" ON "pages_blocks_wave_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_wave_order_idx" ON "pages_blocks_wave" USING btree ("_order");
  CREATE INDEX "pages_blocks_wave_parent_id_idx" ON "pages_blocks_wave" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_wave_path_idx" ON "pages_blocks_wave" USING btree ("_path");
  CREATE INDEX "pages_blocks_steps_items_order_idx" ON "pages_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_items_parent_id_idx" ON "pages_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_order_idx" ON "pages_blocks_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_parent_id_idx" ON "pages_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_path_idx" ON "pages_blocks_steps" USING btree ("_path");
  CREATE INDEX "pages_blocks_products_grid_order_idx" ON "pages_blocks_products_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_products_grid_parent_id_idx" ON "pages_blocks_products_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_products_grid_path_idx" ON "pages_blocks_products_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_products_grid_clinical_clinical_photo_idx" ON "pages_blocks_products_grid" USING btree ("clinical_photo_id");
  CREATE INDEX "pages_blocks_products_grid_magistral_magistral_photo_idx" ON "pages_blocks_products_grid" USING btree ("magistral_photo_id");
  CREATE INDEX "pages_blocks_products_grid_voice_voice_illustration_idx" ON "pages_blocks_products_grid" USING btree ("voice_illustration_id");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE INDEX "pages_blocks_callout_order_idx" ON "pages_blocks_callout" USING btree ("_order");
  CREATE INDEX "pages_blocks_callout_parent_id_idx" ON "pages_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_callout_path_idx" ON "pages_blocks_callout" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_pricing_plans_features_order_idx" ON "pages_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_plans_features_parent_id_idx" ON "pages_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_plans_order_idx" ON "pages_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_plans_parent_id_idx" ON "pages_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_addons_order_idx" ON "pages_blocks_pricing_addons" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_addons_parent_id_idx" ON "pages_blocks_pricing_addons" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_compare_rows_order_idx" ON "pages_blocks_pricing_compare_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_compare_rows_parent_id_idx" ON "pages_blocks_pricing_compare_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_compare_order_idx" ON "pages_blocks_pricing_compare" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_compare_parent_id_idx" ON "pages_blocks_pricing_compare" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_order_idx" ON "pages_blocks_pricing" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_parent_id_idx" ON "pages_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_path_idx" ON "pages_blocks_pricing" USING btree ("_path");
  CREATE INDEX "pages_blocks_facts_items_order_idx" ON "pages_blocks_facts_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_facts_items_parent_id_idx" ON "pages_blocks_facts_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_facts_order_idx" ON "pages_blocks_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_facts_parent_id_idx" ON "pages_blocks_facts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_facts_path_idx" ON "pages_blocks_facts" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_input_order_idx" ON "pages_blocks_form_input" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_input_parent_id_idx" ON "pages_blocks_form_input" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_input_path_idx" ON "pages_blocks_form_input" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_select_order_idx" ON "pages_blocks_form_select" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_select_parent_id_idx" ON "pages_blocks_form_select" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_select_path_idx" ON "pages_blocks_form_select" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_checks_order_idx" ON "pages_blocks_form_checks" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_checks_parent_id_idx" ON "pages_blocks_form_checks" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_checks_path_idx" ON "pages_blocks_form_checks" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_textarea_order_idx" ON "pages_blocks_form_textarea" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_textarea_parent_id_idx" ON "pages_blocks_form_textarea" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_textarea_path_idx" ON "pages_blocks_form_textarea" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_contacts_order_idx" ON "pages_blocks_form_contacts" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_contacts_parent_id_idx" ON "pages_blocks_form_contacts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_order_idx" ON "pages_blocks_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_parent_id_idx" ON "pages_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_path_idx" ON "pages_blocks_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_journal_items_order_idx" ON "pages_blocks_journal_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_journal_items_parent_id_idx" ON "pages_blocks_journal_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_journal_order_idx" ON "pages_blocks_journal" USING btree ("_order");
  CREATE INDEX "pages_blocks_journal_parent_id_idx" ON "pages_blocks_journal" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_journal_path_idx" ON "pages_blocks_journal" USING btree ("_path");
  CREATE INDEX "pages_blocks_list_items_order_idx" ON "pages_blocks_list_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_list_items_parent_id_idx" ON "pages_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_list_order_idx" ON "pages_blocks_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_list_parent_id_idx" ON "pages_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_list_path_idx" ON "pages_blocks_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_legal_sections_order_idx" ON "pages_blocks_legal_sections" USING btree ("_order");
  CREATE INDEX "pages_blocks_legal_sections_parent_id_idx" ON "pages_blocks_legal_sections" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_legal_order_idx" ON "pages_blocks_legal" USING btree ("_order");
  CREATE INDEX "pages_blocks_legal_parent_id_idx" ON "pages_blocks_legal" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_legal_path_idx" ON "pages_blocks_legal" USING btree ("_path");
  CREATE INDEX "pages_blocks_document_sections_table_rows_order_idx" ON "pages_blocks_document_sections_table_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_document_sections_table_rows_parent_id_idx" ON "pages_blocks_document_sections_table_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_document_sections_order_idx" ON "pages_blocks_document_sections" USING btree ("_order");
  CREATE INDEX "pages_blocks_document_sections_parent_id_idx" ON "pages_blocks_document_sections" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_document_order_idx" ON "pages_blocks_document" USING btree ("_order");
  CREATE INDEX "pages_blocks_document_parent_id_idx" ON "pages_blocks_document" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_document_path_idx" ON "pages_blocks_document" USING btree ("_path");
  CREATE INDEX "pages_blocks_table_rows_order_idx" ON "pages_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_table_rows_parent_id_idx" ON "pages_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_table_order_idx" ON "pages_blocks_table" USING btree ("_order");
  CREATE INDEX "pages_blocks_table_parent_id_idx" ON "pages_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_table_path_idx" ON "pages_blocks_table" USING btree ("_path");
  CREATE INDEX "pages_blocks_evidence_items_order_idx" ON "pages_blocks_evidence_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_evidence_items_parent_id_idx" ON "pages_blocks_evidence_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_evidence_order_idx" ON "pages_blocks_evidence" USING btree ("_order");
  CREATE INDEX "pages_blocks_evidence_parent_id_idx" ON "pages_blocks_evidence" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_evidence_path_idx" ON "pages_blocks_evidence" USING btree ("_path");
  CREATE INDEX "pages_blocks_versus_items_order_idx" ON "pages_blocks_versus_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_versus_items_parent_id_idx" ON "pages_blocks_versus_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_versus_order_idx" ON "pages_blocks_versus" USING btree ("_order");
  CREATE INDEX "pages_blocks_versus_parent_id_idx" ON "pages_blocks_versus" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_versus_path_idx" ON "pages_blocks_versus" USING btree ("_path");
  CREATE INDEX "pages_blocks_compare_items_order_idx" ON "pages_blocks_compare_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_compare_items_parent_id_idx" ON "pages_blocks_compare_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_compare_order_idx" ON "pages_blocks_compare" USING btree ("_order");
  CREATE INDEX "pages_blocks_compare_parent_id_idx" ON "pages_blocks_compare" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_compare_path_idx" ON "pages_blocks_compare" USING btree ("_path");
  CREATE INDEX "pages_blocks_roi_plans_order_idx" ON "pages_blocks_roi_plans" USING btree ("_order");
  CREATE INDEX "pages_blocks_roi_plans_parent_id_idx" ON "pages_blocks_roi_plans" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_roi_order_idx" ON "pages_blocks_roi" USING btree ("_order");
  CREATE INDEX "pages_blocks_roi_parent_id_idx" ON "pages_blocks_roi" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_roi_path_idx" ON "pages_blocks_roi" USING btree ("_path");
  CREATE INDEX "pages_blocks_feature_index_groups_order_idx" ON "pages_blocks_feature_index_groups" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_index_groups_parent_id_idx" ON "pages_blocks_feature_index_groups" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_index_wording_order_idx" ON "pages_blocks_feature_index_wording" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_index_wording_parent_id_idx" ON "pages_blocks_feature_index_wording" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_index_wording_feature_idx" ON "pages_blocks_feature_index_wording" USING btree ("feature_id");
  CREATE INDEX "pages_blocks_feature_index_order_idx" ON "pages_blocks_feature_index" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_index_parent_id_idx" ON "pages_blocks_feature_index" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_index_path_idx" ON "pages_blocks_feature_index" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_hero_order_idx" ON "pages_blocks_home_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_hero_parent_id_idx" ON "pages_blocks_home_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_hero_path_idx" ON "pages_blocks_home_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_hero_photo_idx" ON "pages_blocks_home_hero" USING btree ("photo_id");
  CREATE INDEX "pages_blocks_home_logos_order_idx" ON "pages_blocks_home_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_logos_parent_id_idx" ON "pages_blocks_home_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_logos_path_idx" ON "pages_blocks_home_logos" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_results_results_order_idx" ON "pages_blocks_home_results_results" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_results_results_parent_id_idx" ON "pages_blocks_home_results_results" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_results_order_idx" ON "pages_blocks_home_results" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_results_parent_id_idx" ON "pages_blocks_home_results" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_results_path_idx" ON "pages_blocks_home_results" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_values_items_order_idx" ON "pages_blocks_home_values_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_values_items_parent_id_idx" ON "pages_blocks_home_values_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_values_order_idx" ON "pages_blocks_home_values" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_values_parent_id_idx" ON "pages_blocks_home_values" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_values_path_idx" ON "pages_blocks_home_values" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_roles_roles_items_order_idx" ON "pages_blocks_home_roles_roles_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_roles_roles_items_parent_id_idx" ON "pages_blocks_home_roles_roles_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_roles_roles_order_idx" ON "pages_blocks_home_roles_roles" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_roles_roles_parent_id_idx" ON "pages_blocks_home_roles_roles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_roles_order_idx" ON "pages_blocks_home_roles" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_roles_parent_id_idx" ON "pages_blocks_home_roles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_roles_path_idx" ON "pages_blocks_home_roles" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_clinical_order_idx" ON "pages_blocks_home_clinical" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_clinical_parent_id_idx" ON "pages_blocks_home_clinical" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_clinical_path_idx" ON "pages_blocks_home_clinical" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_services_items_order_idx" ON "pages_blocks_home_services_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_services_items_parent_id_idx" ON "pages_blocks_home_services_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_services_items_photo_idx" ON "pages_blocks_home_services_items" USING btree ("photo_id");
  CREATE INDEX "pages_blocks_home_services_order_idx" ON "pages_blocks_home_services" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_services_parent_id_idx" ON "pages_blocks_home_services" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_services_path_idx" ON "pages_blocks_home_services" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_philosophy_order_idx" ON "pages_blocks_home_philosophy" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_philosophy_parent_id_idx" ON "pages_blocks_home_philosophy" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_philosophy_path_idx" ON "pages_blocks_home_philosophy" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_care_order_idx" ON "pages_blocks_home_care" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_care_parent_id_idx" ON "pages_blocks_home_care" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_care_path_idx" ON "pages_blocks_home_care" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_care_photo_idx" ON "pages_blocks_home_care" USING btree ("photo_id");
  CREATE INDEX "pages_blocks_home_safety_order_idx" ON "pages_blocks_home_safety" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_safety_parent_id_idx" ON "pages_blocks_home_safety" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_safety_path_idx" ON "pages_blocks_home_safety" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_safety_sops_sops_photo_idx" ON "pages_blocks_home_safety" USING btree ("sops_photo_id");
  CREATE INDEX "pages_blocks_home_testimonials_items_order_idx" ON "pages_blocks_home_testimonials_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_testimonials_items_parent_id_idx" ON "pages_blocks_home_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_testimonials_items_photo_idx" ON "pages_blocks_home_testimonials_items" USING btree ("photo_id");
  CREATE INDEX "pages_blocks_home_testimonials_order_idx" ON "pages_blocks_home_testimonials" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_testimonials_parent_id_idx" ON "pages_blocks_home_testimonials" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_testimonials_path_idx" ON "pages_blocks_home_testimonials" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_cta_order_idx" ON "pages_blocks_home_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_cta_parent_id_idx" ON "pages_blocks_home_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_cta_path_idx" ON "pages_blocks_home_cta" USING btree ("_path");
  CREATE INDEX "pages_blocks_clinical_hero_order_idx" ON "pages_blocks_clinical_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_clinical_hero_parent_id_idx" ON "pages_blocks_clinical_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_clinical_hero_path_idx" ON "pages_blocks_clinical_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_clinical_hero_person_idx" ON "pages_blocks_clinical_hero" USING btree ("person_id");
  CREATE INDEX "pages_blocks_clinical_services_services_order_idx" ON "pages_blocks_clinical_services_services" USING btree ("_order");
  CREATE INDEX "pages_blocks_clinical_services_services_parent_id_idx" ON "pages_blocks_clinical_services_services" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_clinical_services_order_idx" ON "pages_blocks_clinical_services" USING btree ("_order");
  CREATE INDEX "pages_blocks_clinical_services_parent_id_idx" ON "pages_blocks_clinical_services" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_clinical_services_path_idx" ON "pages_blocks_clinical_services" USING btree ("_path");
  CREATE INDEX "pages_blocks_clinical_minor_ailments_conditions_order_idx" ON "pages_blocks_clinical_minor_ailments_conditions" USING btree ("_order");
  CREATE INDEX "pages_blocks_clinical_minor_ailments_conditions_parent_id_idx" ON "pages_blocks_clinical_minor_ailments_conditions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_clinical_minor_ailments_order_idx" ON "pages_blocks_clinical_minor_ailments" USING btree ("_order");
  CREATE INDEX "pages_blocks_clinical_minor_ailments_parent_id_idx" ON "pages_blocks_clinical_minor_ailments" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_clinical_minor_ailments_path_idx" ON "pages_blocks_clinical_minor_ailments" USING btree ("_path");
  CREATE INDEX "pages_blocks_clinical_minor_ailments_photo_idx" ON "pages_blocks_clinical_minor_ailments" USING btree ("photo_id");
  CREATE INDEX "clinical_more_vaccinations_vaccines_order_idx" ON "clinical_more_vaccinations_vaccines" USING btree ("_order");
  CREATE INDEX "clinical_more_vaccinations_vaccines_parent_id_idx" ON "clinical_more_vaccinations_vaccines" USING btree ("_parent_id");
  CREATE INDEX "clinical_more_prescriptions_requests_order_idx" ON "clinical_more_prescriptions_requests" USING btree ("_order");
  CREATE INDEX "clinical_more_prescriptions_requests_parent_id_idx" ON "clinical_more_prescriptions_requests" USING btree ("_parent_id");
  CREATE INDEX "clinical_more_appointments_features_order_idx" ON "clinical_more_appointments_features" USING btree ("_order");
  CREATE INDEX "clinical_more_appointments_features_parent_id_idx" ON "clinical_more_appointments_features" USING btree ("_parent_id");
  CREATE INDEX "clinical_more_order_idx" ON "clinical_more" USING btree ("_order");
  CREATE INDEX "clinical_more_parent_id_idx" ON "clinical_more" USING btree ("_parent_id");
  CREATE INDEX "clinical_more_path_idx" ON "clinical_more" USING btree ("_path");
  CREATE INDEX "clinical_more_vaccinations_vaccinations_person_idx" ON "clinical_more" USING btree ("vaccinations_person_id");
  CREATE INDEX "pages_blocks_clinical_workflow_rows_order_idx" ON "pages_blocks_clinical_workflow_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_clinical_workflow_rows_parent_id_idx" ON "pages_blocks_clinical_workflow_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_clinical_workflow_order_idx" ON "pages_blocks_clinical_workflow" USING btree ("_order");
  CREATE INDEX "pages_blocks_clinical_workflow_parent_id_idx" ON "pages_blocks_clinical_workflow" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_clinical_workflow_path_idx" ON "pages_blocks_clinical_workflow" USING btree ("_path");
  CREATE INDEX "clinical_after_patients_chips_order_idx" ON "clinical_after_patients_chips" USING btree ("_order");
  CREATE INDEX "clinical_after_patients_chips_parent_id_idx" ON "clinical_after_patients_chips" USING btree ("_parent_id");
  CREATE INDEX "clinical_after_documentation_chips_order_idx" ON "clinical_after_documentation_chips" USING btree ("_order");
  CREATE INDEX "clinical_after_documentation_chips_parent_id_idx" ON "clinical_after_documentation_chips" USING btree ("_parent_id");
  CREATE INDEX "clinical_after_order_idx" ON "clinical_after" USING btree ("_order");
  CREATE INDEX "clinical_after_parent_id_idx" ON "clinical_after" USING btree ("_parent_id");
  CREATE INDEX "clinical_after_path_idx" ON "clinical_after" USING btree ("_path");
  CREATE INDEX "clinical_after_patients_patients_image_idx" ON "clinical_after" USING btree ("patients_image_id");
  CREATE INDEX "pages_blocks_clinical_followup_rows_order_idx" ON "pages_blocks_clinical_followup_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_clinical_followup_rows_parent_id_idx" ON "pages_blocks_clinical_followup_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_clinical_followup_order_idx" ON "pages_blocks_clinical_followup" USING btree ("_order");
  CREATE INDEX "pages_blocks_clinical_followup_parent_id_idx" ON "pages_blocks_clinical_followup" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_clinical_followup_path_idx" ON "pages_blocks_clinical_followup" USING btree ("_path");
  CREATE INDEX "pages_blocks_clinical_connected_steps_order_idx" ON "pages_blocks_clinical_connected_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_clinical_connected_steps_parent_id_idx" ON "pages_blocks_clinical_connected_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_clinical_connected_order_idx" ON "pages_blocks_clinical_connected" USING btree ("_order");
  CREATE INDEX "pages_blocks_clinical_connected_parent_id_idx" ON "pages_blocks_clinical_connected" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_clinical_connected_path_idx" ON "pages_blocks_clinical_connected" USING btree ("_path");
  CREATE INDEX "pages_blocks_minor_ailments_hero_order_idx" ON "pages_blocks_minor_ailments_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_minor_ailments_hero_parent_id_idx" ON "pages_blocks_minor_ailments_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_minor_ailments_hero_path_idx" ON "pages_blocks_minor_ailments_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_minor_ailments_hero_person_idx" ON "pages_blocks_minor_ailments_hero" USING btree ("person_id");
  CREATE INDEX "pages_blocks_minor_ailments_capabilities_cards_order_idx" ON "pages_blocks_minor_ailments_capabilities_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_minor_ailments_capabilities_cards_parent_id_idx" ON "pages_blocks_minor_ailments_capabilities_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_minor_ailments_capabilities_order_idx" ON "pages_blocks_minor_ailments_capabilities" USING btree ("_order");
  CREATE INDEX "pages_blocks_minor_ailments_capabilities_parent_id_idx" ON "pages_blocks_minor_ailments_capabilities" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_minor_ailments_capabilities_path_idx" ON "pages_blocks_minor_ailments_capabilities" USING btree ("_path");
  CREATE INDEX "minor_conditions_groups_conditions_order_idx" ON "minor_conditions_groups_conditions" USING btree ("_order");
  CREATE INDEX "minor_conditions_groups_conditions_parent_id_idx" ON "minor_conditions_groups_conditions" USING btree ("_parent_id");
  CREATE INDEX "minor_conditions_groups_order_idx" ON "minor_conditions_groups" USING btree ("_order");
  CREATE INDEX "minor_conditions_groups_parent_id_idx" ON "minor_conditions_groups" USING btree ("_parent_id");
  CREATE INDEX "minor_conditions_order_idx" ON "minor_conditions" USING btree ("_order");
  CREATE INDEX "minor_conditions_parent_id_idx" ON "minor_conditions" USING btree ("_parent_id");
  CREATE INDEX "minor_conditions_path_idx" ON "minor_conditions" USING btree ("_path");
  CREATE INDEX "pages_blocks_minor_ailments_assessment_rows_order_idx" ON "pages_blocks_minor_ailments_assessment_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_minor_ailments_assessment_rows_parent_id_idx" ON "pages_blocks_minor_ailments_assessment_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_minor_ailments_assessment_order_idx" ON "pages_blocks_minor_ailments_assessment" USING btree ("_order");
  CREATE INDEX "pages_blocks_minor_ailments_assessment_parent_id_idx" ON "pages_blocks_minor_ailments_assessment" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_minor_ailments_assessment_path_idx" ON "pages_blocks_minor_ailments_assessment" USING btree ("_path");
  CREATE INDEX "pages_blocks_minor_ailments_after_visit_order_idx" ON "pages_blocks_minor_ailments_after_visit" USING btree ("_order");
  CREATE INDEX "pages_blocks_minor_ailments_after_visit_parent_id_idx" ON "pages_blocks_minor_ailments_after_visit" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_minor_ailments_after_visit_path_idx" ON "pages_blocks_minor_ailments_after_visit" USING btree ("_path");
  CREATE INDEX "pages_blocks_independent_week_days_order_idx" ON "pages_blocks_independent_week_days" USING btree ("_order");
  CREATE INDEX "pages_blocks_independent_week_days_parent_id_idx" ON "pages_blocks_independent_week_days" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_independent_week_order_idx" ON "pages_blocks_independent_week" USING btree ("_order");
  CREATE INDEX "pages_blocks_independent_week_parent_id_idx" ON "pages_blocks_independent_week" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_independent_week_path_idx" ON "pages_blocks_independent_week" USING btree ("_path");
  CREATE INDEX "pages_blocks_incident_hero_order_idx" ON "pages_blocks_incident_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_incident_hero_parent_id_idx" ON "pages_blocks_incident_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_incident_hero_path_idx" ON "pages_blocks_incident_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_incident_analytics_order_idx" ON "pages_blocks_incident_analytics" USING btree ("_order");
  CREATE INDEX "pages_blocks_incident_analytics_parent_id_idx" ON "pages_blocks_incident_analytics" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_incident_analytics_path_idx" ON "pages_blocks_incident_analytics" USING btree ("_path");
  CREATE INDEX "pages_blocks_incident_compliance_order_idx" ON "pages_blocks_incident_compliance" USING btree ("_order");
  CREATE INDEX "pages_blocks_incident_compliance_parent_id_idx" ON "pages_blocks_incident_compliance" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_incident_compliance_path_idx" ON "pages_blocks_incident_compliance" USING btree ("_path");
  CREATE INDEX "pages_blocks_incident_compliance_list_idx" ON "pages_blocks_incident_compliance" USING btree ("list_id");
  CREATE INDEX "pages_blocks_incident_compliance_photo_idx" ON "pages_blocks_incident_compliance" USING btree ("photo_id");
  CREATE INDEX "pages_blocks_incident_after_visit_order_idx" ON "pages_blocks_incident_after_visit" USING btree ("_order");
  CREATE INDEX "pages_blocks_incident_after_visit_parent_id_idx" ON "pages_blocks_incident_after_visit" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_incident_after_visit_path_idx" ON "pages_blocks_incident_after_visit" USING btree ("_path");
  CREATE INDEX "pages_blocks_province_hero_order_idx" ON "pages_blocks_province_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_province_hero_parent_id_idx" ON "pages_blocks_province_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_province_hero_path_idx" ON "pages_blocks_province_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_province_reality_items_order_idx" ON "pages_blocks_province_reality_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_province_reality_items_parent_id_idx" ON "pages_blocks_province_reality_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_province_reality_order_idx" ON "pages_blocks_province_reality" USING btree ("_order");
  CREATE INDEX "pages_blocks_province_reality_parent_id_idx" ON "pages_blocks_province_reality" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_province_reality_path_idx" ON "pages_blocks_province_reality" USING btree ("_path");
  CREATE INDEX "pages_blocks_article_index_upcoming_order_idx" ON "pages_blocks_article_index_upcoming" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_index_upcoming_parent_id_idx" ON "pages_blocks_article_index_upcoming" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_index_order_idx" ON "pages_blocks_article_index" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_index_parent_id_idx" ON "pages_blocks_article_index" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_index_path_idx" ON "pages_blocks_article_index" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_path_idx" ON "pages" USING btree ("path");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_texts_order_parent" ON "pages_texts" USING btree ("order","parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_features_id_idx" ON "pages_rels" USING btree ("features_id");
  CREATE INDEX "pages_rels_media_id_idx" ON "pages_rels" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_hero_extras_order_idx" ON "_pages_v_blocks_hero_extras" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_hero_extras_parent_idx" ON "_pages_v_blocks_hero_extras" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_person_idx" ON "_pages_v_blocks_hero" USING btree ("person_id");
  CREATE INDEX "_pages_v_blocks_solution_hero_order_idx" ON "_pages_v_blocks_solution_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_solution_hero_parent_id_idx" ON "_pages_v_blocks_solution_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_solution_hero_path_idx" ON "_pages_v_blocks_solution_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_solution_hero_person_idx" ON "_pages_v_blocks_solution_hero" USING btree ("person_id");
  CREATE INDEX "_pages_v_blocks_cards_items_order_idx" ON "_pages_v_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cards_items_parent_id_idx" ON "_pages_v_blocks_cards_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cards_order_idx" ON "_pages_v_blocks_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cards_parent_id_idx" ON "_pages_v_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cards_path_idx" ON "_pages_v_blocks_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_reality_items_order_idx" ON "_pages_v_blocks_reality_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_reality_items_parent_id_idx" ON "_pages_v_blocks_reality_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_reality_order_idx" ON "_pages_v_blocks_reality" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_reality_parent_id_idx" ON "_pages_v_blocks_reality" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_reality_path_idx" ON "_pages_v_blocks_reality" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_features_rows_order_idx" ON "_pages_v_blocks_features_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_features_rows_parent_id_idx" ON "_pages_v_blocks_features_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_features_order_idx" ON "_pages_v_blocks_features" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_features_parent_id_idx" ON "_pages_v_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_features_path_idx" ON "_pages_v_blocks_features" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_features_art_idx" ON "_pages_v_blocks_features" USING btree ("art_id");
  CREATE INDEX "_pages_v_blocks_two_card_order_idx" ON "_pages_v_blocks_two_card" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_two_card_parent_id_idx" ON "_pages_v_blocks_two_card" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_two_card_path_idx" ON "_pages_v_blocks_two_card" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_wave_items_order_idx" ON "_pages_v_blocks_wave_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_wave_items_parent_id_idx" ON "_pages_v_blocks_wave_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_wave_order_idx" ON "_pages_v_blocks_wave" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_wave_parent_id_idx" ON "_pages_v_blocks_wave" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_wave_path_idx" ON "_pages_v_blocks_wave" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_steps_items_order_idx" ON "_pages_v_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_steps_items_parent_id_idx" ON "_pages_v_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_order_idx" ON "_pages_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_steps_parent_id_idx" ON "_pages_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_path_idx" ON "_pages_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_products_grid_order_idx" ON "_pages_v_blocks_products_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_products_grid_parent_id_idx" ON "_pages_v_blocks_products_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_products_grid_path_idx" ON "_pages_v_blocks_products_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_products_grid_clinical_clinical_photo_idx" ON "_pages_v_blocks_products_grid" USING btree ("clinical_photo_id");
  CREATE INDEX "_pages_v_blocks_products_grid_magistral_magistral_photo_idx" ON "_pages_v_blocks_products_grid" USING btree ("magistral_photo_id");
  CREATE INDEX "_pages_v_blocks_products_grid_voice_voice_illustration_idx" ON "_pages_v_blocks_products_grid" USING btree ("voice_illustration_id");
  CREATE INDEX "_pages_v_blocks_cta_order_idx" ON "_pages_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_parent_id_idx" ON "_pages_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_path_idx" ON "_pages_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_callout_order_idx" ON "_pages_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_callout_parent_id_idx" ON "_pages_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_callout_path_idx" ON "_pages_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_items_order_idx" ON "_pages_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_items_parent_id_idx" ON "_pages_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pricing_plans_features_order_idx" ON "_pages_v_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_plans_features_parent_id_idx" ON "_pages_v_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_plans_order_idx" ON "_pages_v_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_plans_parent_id_idx" ON "_pages_v_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_addons_order_idx" ON "_pages_v_blocks_pricing_addons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_addons_parent_id_idx" ON "_pages_v_blocks_pricing_addons" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_compare_rows_order_idx" ON "_pages_v_blocks_pricing_compare_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_compare_rows_parent_id_idx" ON "_pages_v_blocks_pricing_compare_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_compare_order_idx" ON "_pages_v_blocks_pricing_compare" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_compare_parent_id_idx" ON "_pages_v_blocks_pricing_compare" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_order_idx" ON "_pages_v_blocks_pricing" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_parent_id_idx" ON "_pages_v_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_path_idx" ON "_pages_v_blocks_pricing" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_facts_items_order_idx" ON "_pages_v_blocks_facts_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_facts_items_parent_id_idx" ON "_pages_v_blocks_facts_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_facts_order_idx" ON "_pages_v_blocks_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_facts_parent_id_idx" ON "_pages_v_blocks_facts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_facts_path_idx" ON "_pages_v_blocks_facts" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_input_order_idx" ON "_pages_v_blocks_form_input" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_input_parent_id_idx" ON "_pages_v_blocks_form_input" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_input_path_idx" ON "_pages_v_blocks_form_input" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_select_order_idx" ON "_pages_v_blocks_form_select" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_select_parent_id_idx" ON "_pages_v_blocks_form_select" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_select_path_idx" ON "_pages_v_blocks_form_select" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_checks_order_idx" ON "_pages_v_blocks_form_checks" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_checks_parent_id_idx" ON "_pages_v_blocks_form_checks" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_checks_path_idx" ON "_pages_v_blocks_form_checks" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_textarea_order_idx" ON "_pages_v_blocks_form_textarea" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_textarea_parent_id_idx" ON "_pages_v_blocks_form_textarea" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_textarea_path_idx" ON "_pages_v_blocks_form_textarea" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_contacts_order_idx" ON "_pages_v_blocks_form_contacts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_contacts_parent_id_idx" ON "_pages_v_blocks_form_contacts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_order_idx" ON "_pages_v_blocks_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_parent_id_idx" ON "_pages_v_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_path_idx" ON "_pages_v_blocks_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_journal_items_order_idx" ON "_pages_v_blocks_journal_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_journal_items_parent_id_idx" ON "_pages_v_blocks_journal_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_journal_order_idx" ON "_pages_v_blocks_journal" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_journal_parent_id_idx" ON "_pages_v_blocks_journal" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_journal_path_idx" ON "_pages_v_blocks_journal" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_list_items_order_idx" ON "_pages_v_blocks_list_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_list_items_parent_id_idx" ON "_pages_v_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_list_order_idx" ON "_pages_v_blocks_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_list_parent_id_idx" ON "_pages_v_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_list_path_idx" ON "_pages_v_blocks_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_legal_sections_order_idx" ON "_pages_v_blocks_legal_sections" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_legal_sections_parent_id_idx" ON "_pages_v_blocks_legal_sections" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_legal_order_idx" ON "_pages_v_blocks_legal" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_legal_parent_id_idx" ON "_pages_v_blocks_legal" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_legal_path_idx" ON "_pages_v_blocks_legal" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_document_sections_table_rows_order_idx" ON "_pages_v_blocks_document_sections_table_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_document_sections_table_rows_parent_id_idx" ON "_pages_v_blocks_document_sections_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_document_sections_order_idx" ON "_pages_v_blocks_document_sections" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_document_sections_parent_id_idx" ON "_pages_v_blocks_document_sections" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_document_order_idx" ON "_pages_v_blocks_document" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_document_parent_id_idx" ON "_pages_v_blocks_document" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_document_path_idx" ON "_pages_v_blocks_document" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_table_rows_order_idx" ON "_pages_v_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_table_rows_parent_id_idx" ON "_pages_v_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_table_order_idx" ON "_pages_v_blocks_table" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_table_parent_id_idx" ON "_pages_v_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_table_path_idx" ON "_pages_v_blocks_table" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_evidence_items_order_idx" ON "_pages_v_blocks_evidence_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_evidence_items_parent_id_idx" ON "_pages_v_blocks_evidence_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_evidence_order_idx" ON "_pages_v_blocks_evidence" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_evidence_parent_id_idx" ON "_pages_v_blocks_evidence" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_evidence_path_idx" ON "_pages_v_blocks_evidence" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_versus_items_order_idx" ON "_pages_v_blocks_versus_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_versus_items_parent_id_idx" ON "_pages_v_blocks_versus_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_versus_order_idx" ON "_pages_v_blocks_versus" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_versus_parent_id_idx" ON "_pages_v_blocks_versus" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_versus_path_idx" ON "_pages_v_blocks_versus" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_compare_items_order_idx" ON "_pages_v_blocks_compare_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_compare_items_parent_id_idx" ON "_pages_v_blocks_compare_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_compare_order_idx" ON "_pages_v_blocks_compare" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_compare_parent_id_idx" ON "_pages_v_blocks_compare" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_compare_path_idx" ON "_pages_v_blocks_compare" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_roi_plans_order_idx" ON "_pages_v_blocks_roi_plans" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_roi_plans_parent_id_idx" ON "_pages_v_blocks_roi_plans" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_roi_order_idx" ON "_pages_v_blocks_roi" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_roi_parent_id_idx" ON "_pages_v_blocks_roi" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_roi_path_idx" ON "_pages_v_blocks_roi" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_feature_index_groups_order_idx" ON "_pages_v_blocks_feature_index_groups" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_index_groups_parent_id_idx" ON "_pages_v_blocks_feature_index_groups" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_index_wording_order_idx" ON "_pages_v_blocks_feature_index_wording" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_index_wording_parent_id_idx" ON "_pages_v_blocks_feature_index_wording" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_index_wording_feature_idx" ON "_pages_v_blocks_feature_index_wording" USING btree ("feature_id");
  CREATE INDEX "_pages_v_blocks_feature_index_order_idx" ON "_pages_v_blocks_feature_index" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_index_parent_id_idx" ON "_pages_v_blocks_feature_index" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_index_path_idx" ON "_pages_v_blocks_feature_index" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_hero_order_idx" ON "_pages_v_blocks_home_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_hero_parent_id_idx" ON "_pages_v_blocks_home_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_hero_path_idx" ON "_pages_v_blocks_home_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_hero_photo_idx" ON "_pages_v_blocks_home_hero" USING btree ("photo_id");
  CREATE INDEX "_pages_v_blocks_home_logos_order_idx" ON "_pages_v_blocks_home_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_logos_parent_id_idx" ON "_pages_v_blocks_home_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_logos_path_idx" ON "_pages_v_blocks_home_logos" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_results_results_order_idx" ON "_pages_v_blocks_home_results_results" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_results_results_parent_id_idx" ON "_pages_v_blocks_home_results_results" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_results_order_idx" ON "_pages_v_blocks_home_results" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_results_parent_id_idx" ON "_pages_v_blocks_home_results" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_results_path_idx" ON "_pages_v_blocks_home_results" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_values_items_order_idx" ON "_pages_v_blocks_home_values_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_values_items_parent_id_idx" ON "_pages_v_blocks_home_values_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_values_order_idx" ON "_pages_v_blocks_home_values" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_values_parent_id_idx" ON "_pages_v_blocks_home_values" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_values_path_idx" ON "_pages_v_blocks_home_values" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_roles_roles_items_order_idx" ON "_pages_v_blocks_home_roles_roles_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_roles_roles_items_parent_id_idx" ON "_pages_v_blocks_home_roles_roles_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_roles_roles_order_idx" ON "_pages_v_blocks_home_roles_roles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_roles_roles_parent_id_idx" ON "_pages_v_blocks_home_roles_roles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_roles_order_idx" ON "_pages_v_blocks_home_roles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_roles_parent_id_idx" ON "_pages_v_blocks_home_roles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_roles_path_idx" ON "_pages_v_blocks_home_roles" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_clinical_order_idx" ON "_pages_v_blocks_home_clinical" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_clinical_parent_id_idx" ON "_pages_v_blocks_home_clinical" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_clinical_path_idx" ON "_pages_v_blocks_home_clinical" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_services_items_order_idx" ON "_pages_v_blocks_home_services_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_services_items_parent_id_idx" ON "_pages_v_blocks_home_services_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_services_items_photo_idx" ON "_pages_v_blocks_home_services_items" USING btree ("photo_id");
  CREATE INDEX "_pages_v_blocks_home_services_order_idx" ON "_pages_v_blocks_home_services" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_services_parent_id_idx" ON "_pages_v_blocks_home_services" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_services_path_idx" ON "_pages_v_blocks_home_services" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_philosophy_order_idx" ON "_pages_v_blocks_home_philosophy" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_philosophy_parent_id_idx" ON "_pages_v_blocks_home_philosophy" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_philosophy_path_idx" ON "_pages_v_blocks_home_philosophy" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_care_order_idx" ON "_pages_v_blocks_home_care" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_care_parent_id_idx" ON "_pages_v_blocks_home_care" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_care_path_idx" ON "_pages_v_blocks_home_care" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_care_photo_idx" ON "_pages_v_blocks_home_care" USING btree ("photo_id");
  CREATE INDEX "_pages_v_blocks_home_safety_order_idx" ON "_pages_v_blocks_home_safety" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_safety_parent_id_idx" ON "_pages_v_blocks_home_safety" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_safety_path_idx" ON "_pages_v_blocks_home_safety" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_safety_sops_sops_photo_idx" ON "_pages_v_blocks_home_safety" USING btree ("sops_photo_id");
  CREATE INDEX "_pages_v_blocks_home_testimonials_items_order_idx" ON "_pages_v_blocks_home_testimonials_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_testimonials_items_parent_id_idx" ON "_pages_v_blocks_home_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_testimonials_items_photo_idx" ON "_pages_v_blocks_home_testimonials_items" USING btree ("photo_id");
  CREATE INDEX "_pages_v_blocks_home_testimonials_order_idx" ON "_pages_v_blocks_home_testimonials" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_testimonials_parent_id_idx" ON "_pages_v_blocks_home_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_testimonials_path_idx" ON "_pages_v_blocks_home_testimonials" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_cta_order_idx" ON "_pages_v_blocks_home_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_cta_parent_id_idx" ON "_pages_v_blocks_home_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_cta_path_idx" ON "_pages_v_blocks_home_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_clinical_hero_order_idx" ON "_pages_v_blocks_clinical_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_clinical_hero_parent_id_idx" ON "_pages_v_blocks_clinical_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_clinical_hero_path_idx" ON "_pages_v_blocks_clinical_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_clinical_hero_person_idx" ON "_pages_v_blocks_clinical_hero" USING btree ("person_id");
  CREATE INDEX "_pages_v_blocks_clinical_services_services_order_idx" ON "_pages_v_blocks_clinical_services_services" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_clinical_services_services_parent_id_idx" ON "_pages_v_blocks_clinical_services_services" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_clinical_services_order_idx" ON "_pages_v_blocks_clinical_services" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_clinical_services_parent_id_idx" ON "_pages_v_blocks_clinical_services" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_clinical_services_path_idx" ON "_pages_v_blocks_clinical_services" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_clinical_minor_ailments_conditions_order_idx" ON "_pages_v_blocks_clinical_minor_ailments_conditions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_clinical_minor_ailments_conditions_420709f6_idx" ON "_pages_v_blocks_clinical_minor_ailments_conditions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_clinical_minor_ailments_order_idx" ON "_pages_v_blocks_clinical_minor_ailments" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_clinical_minor_ailments_parent_id_idx" ON "_pages_v_blocks_clinical_minor_ailments" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_clinical_minor_ailments_path_idx" ON "_pages_v_blocks_clinical_minor_ailments" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_clinical_minor_ailments_photo_idx" ON "_pages_v_blocks_clinical_minor_ailments" USING btree ("photo_id");
  CREATE INDEX "_clinical_more_v_vaccinations_vaccines_order_idx" ON "_clinical_more_v_vaccinations_vaccines" USING btree ("_order");
  CREATE INDEX "_clinical_more_v_vaccinations_vaccines_parent_id_idx" ON "_clinical_more_v_vaccinations_vaccines" USING btree ("_parent_id");
  CREATE INDEX "_clinical_more_v_prescriptions_requests_order_idx" ON "_clinical_more_v_prescriptions_requests" USING btree ("_order");
  CREATE INDEX "_clinical_more_v_prescriptions_requests_parent_id_idx" ON "_clinical_more_v_prescriptions_requests" USING btree ("_parent_id");
  CREATE INDEX "_clinical_more_v_appointments_features_order_idx" ON "_clinical_more_v_appointments_features" USING btree ("_order");
  CREATE INDEX "_clinical_more_v_appointments_features_parent_id_idx" ON "_clinical_more_v_appointments_features" USING btree ("_parent_id");
  CREATE INDEX "_clinical_more_v_order_idx" ON "_clinical_more_v" USING btree ("_order");
  CREATE INDEX "_clinical_more_v_parent_id_idx" ON "_clinical_more_v" USING btree ("_parent_id");
  CREATE INDEX "_clinical_more_v_path_idx" ON "_clinical_more_v" USING btree ("_path");
  CREATE INDEX "_clinical_more_v_vaccinations_vaccinations_person_idx" ON "_clinical_more_v" USING btree ("vaccinations_person_id");
  CREATE INDEX "_pages_v_blocks_clinical_workflow_rows_order_idx" ON "_pages_v_blocks_clinical_workflow_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_clinical_workflow_rows_parent_id_idx" ON "_pages_v_blocks_clinical_workflow_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_clinical_workflow_order_idx" ON "_pages_v_blocks_clinical_workflow" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_clinical_workflow_parent_id_idx" ON "_pages_v_blocks_clinical_workflow" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_clinical_workflow_path_idx" ON "_pages_v_blocks_clinical_workflow" USING btree ("_path");
  CREATE INDEX "_clinical_after_v_patients_chips_order_idx" ON "_clinical_after_v_patients_chips" USING btree ("_order");
  CREATE INDEX "_clinical_after_v_patients_chips_parent_id_idx" ON "_clinical_after_v_patients_chips" USING btree ("_parent_id");
  CREATE INDEX "_clinical_after_v_documentation_chips_order_idx" ON "_clinical_after_v_documentation_chips" USING btree ("_order");
  CREATE INDEX "_clinical_after_v_documentation_chips_parent_id_idx" ON "_clinical_after_v_documentation_chips" USING btree ("_parent_id");
  CREATE INDEX "_clinical_after_v_order_idx" ON "_clinical_after_v" USING btree ("_order");
  CREATE INDEX "_clinical_after_v_parent_id_idx" ON "_clinical_after_v" USING btree ("_parent_id");
  CREATE INDEX "_clinical_after_v_path_idx" ON "_clinical_after_v" USING btree ("_path");
  CREATE INDEX "_clinical_after_v_patients_patients_image_idx" ON "_clinical_after_v" USING btree ("patients_image_id");
  CREATE INDEX "_pages_v_blocks_clinical_followup_rows_order_idx" ON "_pages_v_blocks_clinical_followup_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_clinical_followup_rows_parent_id_idx" ON "_pages_v_blocks_clinical_followup_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_clinical_followup_order_idx" ON "_pages_v_blocks_clinical_followup" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_clinical_followup_parent_id_idx" ON "_pages_v_blocks_clinical_followup" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_clinical_followup_path_idx" ON "_pages_v_blocks_clinical_followup" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_clinical_connected_steps_order_idx" ON "_pages_v_blocks_clinical_connected_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_clinical_connected_steps_parent_id_idx" ON "_pages_v_blocks_clinical_connected_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_clinical_connected_order_idx" ON "_pages_v_blocks_clinical_connected" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_clinical_connected_parent_id_idx" ON "_pages_v_blocks_clinical_connected" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_clinical_connected_path_idx" ON "_pages_v_blocks_clinical_connected" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_minor_ailments_hero_order_idx" ON "_pages_v_blocks_minor_ailments_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_minor_ailments_hero_parent_id_idx" ON "_pages_v_blocks_minor_ailments_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_minor_ailments_hero_path_idx" ON "_pages_v_blocks_minor_ailments_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_minor_ailments_hero_person_idx" ON "_pages_v_blocks_minor_ailments_hero" USING btree ("person_id");
  CREATE INDEX "_pages_v_blocks_minor_ailments_capabilities_cards_order_idx" ON "_pages_v_blocks_minor_ailments_capabilities_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_minor_ailments_capabilities_cards_parent_id_idx" ON "_pages_v_blocks_minor_ailments_capabilities_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_minor_ailments_capabilities_order_idx" ON "_pages_v_blocks_minor_ailments_capabilities" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_minor_ailments_capabilities_parent_id_idx" ON "_pages_v_blocks_minor_ailments_capabilities" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_minor_ailments_capabilities_path_idx" ON "_pages_v_blocks_minor_ailments_capabilities" USING btree ("_path");
  CREATE INDEX "_minor_conditions_v_groups_conditions_order_idx" ON "_minor_conditions_v_groups_conditions" USING btree ("_order");
  CREATE INDEX "_minor_conditions_v_groups_conditions_parent_id_idx" ON "_minor_conditions_v_groups_conditions" USING btree ("_parent_id");
  CREATE INDEX "_minor_conditions_v_groups_order_idx" ON "_minor_conditions_v_groups" USING btree ("_order");
  CREATE INDEX "_minor_conditions_v_groups_parent_id_idx" ON "_minor_conditions_v_groups" USING btree ("_parent_id");
  CREATE INDEX "_minor_conditions_v_order_idx" ON "_minor_conditions_v" USING btree ("_order");
  CREATE INDEX "_minor_conditions_v_parent_id_idx" ON "_minor_conditions_v" USING btree ("_parent_id");
  CREATE INDEX "_minor_conditions_v_path_idx" ON "_minor_conditions_v" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_minor_ailments_assessment_rows_order_idx" ON "_pages_v_blocks_minor_ailments_assessment_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_minor_ailments_assessment_rows_parent_id_idx" ON "_pages_v_blocks_minor_ailments_assessment_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_minor_ailments_assessment_order_idx" ON "_pages_v_blocks_minor_ailments_assessment" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_minor_ailments_assessment_parent_id_idx" ON "_pages_v_blocks_minor_ailments_assessment" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_minor_ailments_assessment_path_idx" ON "_pages_v_blocks_minor_ailments_assessment" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_minor_ailments_after_visit_order_idx" ON "_pages_v_blocks_minor_ailments_after_visit" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_minor_ailments_after_visit_parent_id_idx" ON "_pages_v_blocks_minor_ailments_after_visit" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_minor_ailments_after_visit_path_idx" ON "_pages_v_blocks_minor_ailments_after_visit" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_independent_week_days_order_idx" ON "_pages_v_blocks_independent_week_days" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_independent_week_days_parent_id_idx" ON "_pages_v_blocks_independent_week_days" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_independent_week_order_idx" ON "_pages_v_blocks_independent_week" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_independent_week_parent_id_idx" ON "_pages_v_blocks_independent_week" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_independent_week_path_idx" ON "_pages_v_blocks_independent_week" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_incident_hero_order_idx" ON "_pages_v_blocks_incident_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_incident_hero_parent_id_idx" ON "_pages_v_blocks_incident_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_incident_hero_path_idx" ON "_pages_v_blocks_incident_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_incident_analytics_order_idx" ON "_pages_v_blocks_incident_analytics" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_incident_analytics_parent_id_idx" ON "_pages_v_blocks_incident_analytics" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_incident_analytics_path_idx" ON "_pages_v_blocks_incident_analytics" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_incident_compliance_order_idx" ON "_pages_v_blocks_incident_compliance" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_incident_compliance_parent_id_idx" ON "_pages_v_blocks_incident_compliance" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_incident_compliance_path_idx" ON "_pages_v_blocks_incident_compliance" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_incident_compliance_list_idx" ON "_pages_v_blocks_incident_compliance" USING btree ("list_id");
  CREATE INDEX "_pages_v_blocks_incident_compliance_photo_idx" ON "_pages_v_blocks_incident_compliance" USING btree ("photo_id");
  CREATE INDEX "_pages_v_blocks_incident_after_visit_order_idx" ON "_pages_v_blocks_incident_after_visit" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_incident_after_visit_parent_id_idx" ON "_pages_v_blocks_incident_after_visit" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_incident_after_visit_path_idx" ON "_pages_v_blocks_incident_after_visit" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_province_hero_order_idx" ON "_pages_v_blocks_province_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_province_hero_parent_id_idx" ON "_pages_v_blocks_province_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_province_hero_path_idx" ON "_pages_v_blocks_province_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_province_reality_items_order_idx" ON "_pages_v_blocks_province_reality_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_province_reality_items_parent_id_idx" ON "_pages_v_blocks_province_reality_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_province_reality_order_idx" ON "_pages_v_blocks_province_reality" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_province_reality_parent_id_idx" ON "_pages_v_blocks_province_reality" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_province_reality_path_idx" ON "_pages_v_blocks_province_reality" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_article_index_upcoming_order_idx" ON "_pages_v_blocks_article_index_upcoming" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_index_upcoming_parent_id_idx" ON "_pages_v_blocks_article_index_upcoming" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_index_order_idx" ON "_pages_v_blocks_article_index" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_index_parent_id_idx" ON "_pages_v_blocks_article_index" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_index_path_idx" ON "_pages_v_blocks_article_index" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_path_idx" ON "_pages_v" USING btree ("version_path");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_texts_order_parent" ON "_pages_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_features_id_idx" ON "_pages_v_rels" USING btree ("features_id");
  CREATE INDEX "_pages_v_rels_media_id_idx" ON "_pages_v_rels" USING btree ("media_id");
  CREATE UNIQUE INDEX "articles_slug_idx" ON "articles" USING btree ("slug");
  CREATE INDEX "articles_date_idx" ON "articles" USING btree ("date");
  CREATE INDEX "articles_updated_at_idx" ON "articles" USING btree ("updated_at");
  CREATE INDEX "articles_created_at_idx" ON "articles" USING btree ("created_at");
  CREATE INDEX "articles__status_idx" ON "articles" USING btree ("_status");
  CREATE INDEX "_articles_v_parent_idx" ON "_articles_v" USING btree ("parent_id");
  CREATE INDEX "_articles_v_version_version_slug_idx" ON "_articles_v" USING btree ("version_slug");
  CREATE INDEX "_articles_v_version_version_date_idx" ON "_articles_v" USING btree ("version_date");
  CREATE INDEX "_articles_v_version_version_updated_at_idx" ON "_articles_v" USING btree ("version_updated_at");
  CREATE INDEX "_articles_v_version_version_created_at_idx" ON "_articles_v" USING btree ("version_created_at");
  CREATE INDEX "_articles_v_version_version__status_idx" ON "_articles_v" USING btree ("version__status");
  CREATE INDEX "_articles_v_created_at_idx" ON "_articles_v" USING btree ("created_at");
  CREATE INDEX "_articles_v_updated_at_idx" ON "_articles_v" USING btree ("updated_at");
  CREATE INDEX "_articles_v_latest_idx" ON "_articles_v" USING btree ("latest");
  CREATE INDEX "_articles_v_autosave_idx" ON "_articles_v" USING btree ("autosave");
  CREATE INDEX "features_updated_at_idx" ON "features" USING btree ("updated_at");
  CREATE INDEX "features_created_at_idx" ON "features" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "form_submissions_answers_order_idx" ON "form_submissions_answers" USING btree ("_order");
  CREATE INDEX "form_submissions_answers_parent_id_idx" ON "form_submissions_answers" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_articles_id_idx" ON "payload_locked_documents_rels" USING btree ("articles_id");
  CREATE INDEX "payload_locked_documents_rels_features_id_idx" ON "payload_locked_documents_rels" USING btree ("features_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "navigation_menus_sections_links_order_idx" ON "navigation_menus_sections_links" USING btree ("_order");
  CREATE INDEX "navigation_menus_sections_links_parent_id_idx" ON "navigation_menus_sections_links" USING btree ("_parent_id");
  CREATE INDEX "navigation_menus_sections_order_idx" ON "navigation_menus_sections" USING btree ("_order");
  CREATE INDEX "navigation_menus_sections_parent_id_idx" ON "navigation_menus_sections" USING btree ("_parent_id");
  CREATE INDEX "navigation_menus_order_idx" ON "navigation_menus" USING btree ("_order");
  CREATE INDEX "navigation_menus_parent_id_idx" ON "navigation_menus" USING btree ("_parent_id");
  CREATE INDEX "site_settings_texts_order_parent" ON "site_settings_texts" USING btree ("order","parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_hero_extras" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_solution_hero" CASCADE;
  DROP TABLE "pages_blocks_cards_items" CASCADE;
  DROP TABLE "pages_blocks_cards" CASCADE;
  DROP TABLE "pages_blocks_reality_items" CASCADE;
  DROP TABLE "pages_blocks_reality" CASCADE;
  DROP TABLE "pages_blocks_features_rows" CASCADE;
  DROP TABLE "pages_blocks_features" CASCADE;
  DROP TABLE "pages_blocks_two_card" CASCADE;
  DROP TABLE "pages_blocks_wave_items" CASCADE;
  DROP TABLE "pages_blocks_wave" CASCADE;
  DROP TABLE "pages_blocks_steps_items" CASCADE;
  DROP TABLE "pages_blocks_steps" CASCADE;
  DROP TABLE "pages_blocks_products_grid" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages_blocks_callout" CASCADE;
  DROP TABLE "pages_blocks_faq_items" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "pages_blocks_pricing_plans" CASCADE;
  DROP TABLE "pages_blocks_pricing_addons" CASCADE;
  DROP TABLE "pages_blocks_pricing_compare_rows" CASCADE;
  DROP TABLE "pages_blocks_pricing_compare" CASCADE;
  DROP TABLE "pages_blocks_pricing" CASCADE;
  DROP TABLE "pages_blocks_facts_items" CASCADE;
  DROP TABLE "pages_blocks_facts" CASCADE;
  DROP TABLE "pages_blocks_form_input" CASCADE;
  DROP TABLE "pages_blocks_form_select" CASCADE;
  DROP TABLE "pages_blocks_form_checks" CASCADE;
  DROP TABLE "pages_blocks_form_textarea" CASCADE;
  DROP TABLE "pages_blocks_form_contacts" CASCADE;
  DROP TABLE "pages_blocks_form" CASCADE;
  DROP TABLE "pages_blocks_journal_items" CASCADE;
  DROP TABLE "pages_blocks_journal" CASCADE;
  DROP TABLE "pages_blocks_list_items" CASCADE;
  DROP TABLE "pages_blocks_list" CASCADE;
  DROP TABLE "pages_blocks_legal_sections" CASCADE;
  DROP TABLE "pages_blocks_legal" CASCADE;
  DROP TABLE "pages_blocks_document_sections_table_rows" CASCADE;
  DROP TABLE "pages_blocks_document_sections" CASCADE;
  DROP TABLE "pages_blocks_document" CASCADE;
  DROP TABLE "pages_blocks_table_rows" CASCADE;
  DROP TABLE "pages_blocks_table" CASCADE;
  DROP TABLE "pages_blocks_evidence_items" CASCADE;
  DROP TABLE "pages_blocks_evidence" CASCADE;
  DROP TABLE "pages_blocks_versus_items" CASCADE;
  DROP TABLE "pages_blocks_versus" CASCADE;
  DROP TABLE "pages_blocks_compare_items" CASCADE;
  DROP TABLE "pages_blocks_compare" CASCADE;
  DROP TABLE "pages_blocks_roi_plans" CASCADE;
  DROP TABLE "pages_blocks_roi" CASCADE;
  DROP TABLE "pages_blocks_feature_index_groups" CASCADE;
  DROP TABLE "pages_blocks_feature_index_wording" CASCADE;
  DROP TABLE "pages_blocks_feature_index" CASCADE;
  DROP TABLE "pages_blocks_home_hero" CASCADE;
  DROP TABLE "pages_blocks_home_logos" CASCADE;
  DROP TABLE "pages_blocks_home_results_results" CASCADE;
  DROP TABLE "pages_blocks_home_results" CASCADE;
  DROP TABLE "pages_blocks_home_values_items" CASCADE;
  DROP TABLE "pages_blocks_home_values" CASCADE;
  DROP TABLE "pages_blocks_home_roles_roles_items" CASCADE;
  DROP TABLE "pages_blocks_home_roles_roles" CASCADE;
  DROP TABLE "pages_blocks_home_roles" CASCADE;
  DROP TABLE "pages_blocks_home_clinical" CASCADE;
  DROP TABLE "pages_blocks_home_services_items" CASCADE;
  DROP TABLE "pages_blocks_home_services" CASCADE;
  DROP TABLE "pages_blocks_home_philosophy" CASCADE;
  DROP TABLE "pages_blocks_home_care" CASCADE;
  DROP TABLE "pages_blocks_home_safety" CASCADE;
  DROP TABLE "pages_blocks_home_testimonials_items" CASCADE;
  DROP TABLE "pages_blocks_home_testimonials" CASCADE;
  DROP TABLE "pages_blocks_home_cta" CASCADE;
  DROP TABLE "pages_blocks_clinical_hero" CASCADE;
  DROP TABLE "pages_blocks_clinical_services_services" CASCADE;
  DROP TABLE "pages_blocks_clinical_services" CASCADE;
  DROP TABLE "pages_blocks_clinical_minor_ailments_conditions" CASCADE;
  DROP TABLE "pages_blocks_clinical_minor_ailments" CASCADE;
  DROP TABLE "clinical_more_vaccinations_vaccines" CASCADE;
  DROP TABLE "clinical_more_prescriptions_requests" CASCADE;
  DROP TABLE "clinical_more_appointments_features" CASCADE;
  DROP TABLE "clinical_more" CASCADE;
  DROP TABLE "pages_blocks_clinical_workflow_rows" CASCADE;
  DROP TABLE "pages_blocks_clinical_workflow" CASCADE;
  DROP TABLE "clinical_after_patients_chips" CASCADE;
  DROP TABLE "clinical_after_documentation_chips" CASCADE;
  DROP TABLE "clinical_after" CASCADE;
  DROP TABLE "pages_blocks_clinical_followup_rows" CASCADE;
  DROP TABLE "pages_blocks_clinical_followup" CASCADE;
  DROP TABLE "pages_blocks_clinical_connected_steps" CASCADE;
  DROP TABLE "pages_blocks_clinical_connected" CASCADE;
  DROP TABLE "pages_blocks_minor_ailments_hero" CASCADE;
  DROP TABLE "pages_blocks_minor_ailments_capabilities_cards" CASCADE;
  DROP TABLE "pages_blocks_minor_ailments_capabilities" CASCADE;
  DROP TABLE "minor_conditions_groups_conditions" CASCADE;
  DROP TABLE "minor_conditions_groups" CASCADE;
  DROP TABLE "minor_conditions" CASCADE;
  DROP TABLE "pages_blocks_minor_ailments_assessment_rows" CASCADE;
  DROP TABLE "pages_blocks_minor_ailments_assessment" CASCADE;
  DROP TABLE "pages_blocks_minor_ailments_after_visit" CASCADE;
  DROP TABLE "pages_blocks_independent_week_days" CASCADE;
  DROP TABLE "pages_blocks_independent_week" CASCADE;
  DROP TABLE "pages_blocks_incident_hero" CASCADE;
  DROP TABLE "pages_blocks_incident_analytics" CASCADE;
  DROP TABLE "pages_blocks_incident_compliance" CASCADE;
  DROP TABLE "pages_blocks_incident_after_visit" CASCADE;
  DROP TABLE "pages_blocks_province_hero" CASCADE;
  DROP TABLE "pages_blocks_province_reality_items" CASCADE;
  DROP TABLE "pages_blocks_province_reality" CASCADE;
  DROP TABLE "pages_blocks_article_index_upcoming" CASCADE;
  DROP TABLE "pages_blocks_article_index" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_texts" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_extras" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_solution_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_cards_items" CASCADE;
  DROP TABLE "_pages_v_blocks_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_reality_items" CASCADE;
  DROP TABLE "_pages_v_blocks_reality" CASCADE;
  DROP TABLE "_pages_v_blocks_features_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_features" CASCADE;
  DROP TABLE "_pages_v_blocks_two_card" CASCADE;
  DROP TABLE "_pages_v_blocks_wave_items" CASCADE;
  DROP TABLE "_pages_v_blocks_wave" CASCADE;
  DROP TABLE "_pages_v_blocks_steps_items" CASCADE;
  DROP TABLE "_pages_v_blocks_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_products_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_callout" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_plans" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_addons" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_compare_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_compare" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing" CASCADE;
  DROP TABLE "_pages_v_blocks_facts_items" CASCADE;
  DROP TABLE "_pages_v_blocks_facts" CASCADE;
  DROP TABLE "_pages_v_blocks_form_input" CASCADE;
  DROP TABLE "_pages_v_blocks_form_select" CASCADE;
  DROP TABLE "_pages_v_blocks_form_checks" CASCADE;
  DROP TABLE "_pages_v_blocks_form_textarea" CASCADE;
  DROP TABLE "_pages_v_blocks_form_contacts" CASCADE;
  DROP TABLE "_pages_v_blocks_form" CASCADE;
  DROP TABLE "_pages_v_blocks_journal_items" CASCADE;
  DROP TABLE "_pages_v_blocks_journal" CASCADE;
  DROP TABLE "_pages_v_blocks_list_items" CASCADE;
  DROP TABLE "_pages_v_blocks_list" CASCADE;
  DROP TABLE "_pages_v_blocks_legal_sections" CASCADE;
  DROP TABLE "_pages_v_blocks_legal" CASCADE;
  DROP TABLE "_pages_v_blocks_document_sections_table_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_document_sections" CASCADE;
  DROP TABLE "_pages_v_blocks_document" CASCADE;
  DROP TABLE "_pages_v_blocks_table_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_table" CASCADE;
  DROP TABLE "_pages_v_blocks_evidence_items" CASCADE;
  DROP TABLE "_pages_v_blocks_evidence" CASCADE;
  DROP TABLE "_pages_v_blocks_versus_items" CASCADE;
  DROP TABLE "_pages_v_blocks_versus" CASCADE;
  DROP TABLE "_pages_v_blocks_compare_items" CASCADE;
  DROP TABLE "_pages_v_blocks_compare" CASCADE;
  DROP TABLE "_pages_v_blocks_roi_plans" CASCADE;
  DROP TABLE "_pages_v_blocks_roi" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_index_groups" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_index_wording" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_index" CASCADE;
  DROP TABLE "_pages_v_blocks_home_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_home_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_home_results_results" CASCADE;
  DROP TABLE "_pages_v_blocks_home_results" CASCADE;
  DROP TABLE "_pages_v_blocks_home_values_items" CASCADE;
  DROP TABLE "_pages_v_blocks_home_values" CASCADE;
  DROP TABLE "_pages_v_blocks_home_roles_roles_items" CASCADE;
  DROP TABLE "_pages_v_blocks_home_roles_roles" CASCADE;
  DROP TABLE "_pages_v_blocks_home_roles" CASCADE;
  DROP TABLE "_pages_v_blocks_home_clinical" CASCADE;
  DROP TABLE "_pages_v_blocks_home_services_items" CASCADE;
  DROP TABLE "_pages_v_blocks_home_services" CASCADE;
  DROP TABLE "_pages_v_blocks_home_philosophy" CASCADE;
  DROP TABLE "_pages_v_blocks_home_care" CASCADE;
  DROP TABLE "_pages_v_blocks_home_safety" CASCADE;
  DROP TABLE "_pages_v_blocks_home_testimonials_items" CASCADE;
  DROP TABLE "_pages_v_blocks_home_testimonials" CASCADE;
  DROP TABLE "_pages_v_blocks_home_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_clinical_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_clinical_services_services" CASCADE;
  DROP TABLE "_pages_v_blocks_clinical_services" CASCADE;
  DROP TABLE "_pages_v_blocks_clinical_minor_ailments_conditions" CASCADE;
  DROP TABLE "_pages_v_blocks_clinical_minor_ailments" CASCADE;
  DROP TABLE "_clinical_more_v_vaccinations_vaccines" CASCADE;
  DROP TABLE "_clinical_more_v_prescriptions_requests" CASCADE;
  DROP TABLE "_clinical_more_v_appointments_features" CASCADE;
  DROP TABLE "_clinical_more_v" CASCADE;
  DROP TABLE "_pages_v_blocks_clinical_workflow_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_clinical_workflow" CASCADE;
  DROP TABLE "_clinical_after_v_patients_chips" CASCADE;
  DROP TABLE "_clinical_after_v_documentation_chips" CASCADE;
  DROP TABLE "_clinical_after_v" CASCADE;
  DROP TABLE "_pages_v_blocks_clinical_followup_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_clinical_followup" CASCADE;
  DROP TABLE "_pages_v_blocks_clinical_connected_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_clinical_connected" CASCADE;
  DROP TABLE "_pages_v_blocks_minor_ailments_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_minor_ailments_capabilities_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_minor_ailments_capabilities" CASCADE;
  DROP TABLE "_minor_conditions_v_groups_conditions" CASCADE;
  DROP TABLE "_minor_conditions_v_groups" CASCADE;
  DROP TABLE "_minor_conditions_v" CASCADE;
  DROP TABLE "_pages_v_blocks_minor_ailments_assessment_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_minor_ailments_assessment" CASCADE;
  DROP TABLE "_pages_v_blocks_minor_ailments_after_visit" CASCADE;
  DROP TABLE "_pages_v_blocks_independent_week_days" CASCADE;
  DROP TABLE "_pages_v_blocks_independent_week" CASCADE;
  DROP TABLE "_pages_v_blocks_incident_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_incident_analytics" CASCADE;
  DROP TABLE "_pages_v_blocks_incident_compliance" CASCADE;
  DROP TABLE "_pages_v_blocks_incident_after_visit" CASCADE;
  DROP TABLE "_pages_v_blocks_province_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_province_reality_items" CASCADE;
  DROP TABLE "_pages_v_blocks_province_reality" CASCADE;
  DROP TABLE "_pages_v_blocks_article_index_upcoming" CASCADE;
  DROP TABLE "_pages_v_blocks_article_index" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_texts" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "articles" CASCADE;
  DROP TABLE "_articles_v" CASCADE;
  DROP TABLE "features" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "form_submissions_answers" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "navigation_menus_sections_links" CASCADE;
  DROP TABLE "navigation_menus_sections" CASCADE;
  DROP TABLE "navigation_menus" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "blog" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_texts" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_hero_extras";
  DROP TYPE "public"."enum_pages_blocks_hero_backdrop";
  DROP TYPE "public"."enum_pages_blocks_hero_tint";
  DROP TYPE "public"."enum_pages_blocks_cards_items_icon";
  DROP TYPE "public"."enum_pages_blocks_features_rows_icon";
  DROP TYPE "public"."enum_pages_blocks_features_variant";
  DROP TYPE "public"."enum_pages_blocks_features_ui";
  DROP TYPE "public"."enum_pages_blocks_wave_items_icon";
  DROP TYPE "public"."enum_pages_blocks_steps_items_icon";
  DROP TYPE "public"."enum_pages_blocks_callout_tone";
  DROP TYPE "public"."enum_pages_blocks_pricing_addons_visual";
  DROP TYPE "public"."enum_pages_blocks_form_input_kind";
  DROP TYPE "public"."enum_pages_blocks_form_contacts_icon";
  DROP TYPE "public"."enum_pages_blocks_evidence_items_product";
  DROP TYPE "public"."enum_pages_blocks_compare_items_icon";
  DROP TYPE "public"."enum_pages_blocks_feature_index_groups_screen";
  DROP TYPE "public"."enum_pages_blocks_home_values_items_icon";
  DROP TYPE "public"."enum_pages_blocks_home_roles_roles_items_icon";
  DROP TYPE "public"."enum_pages_blocks_clinical_services_services_icon";
  DROP TYPE "public"."enum_pages_blocks_clinical_services_services_tone";
  DROP TYPE "public"."enum_pages_blocks_clinical_minor_ailments_conditions_icon";
  DROP TYPE "public"."enum_clinical_more_vaccinations_vaccines_icon";
  DROP TYPE "public"."enum_clinical_more_prescriptions_requests_icon";
  DROP TYPE "public"."enum_clinical_more_appointments_features_icon";
  DROP TYPE "public"."enum_pages_blocks_clinical_workflow_rows_icon";
  DROP TYPE "public"."enum_clinical_after_patients_chips_icon";
  DROP TYPE "public"."enum_clinical_after_documentation_chips_icon";
  DROP TYPE "public"."enum_pages_blocks_clinical_followup_rows_icon";
  DROP TYPE "public"."enum_pages_blocks_clinical_connected_steps_icon";
  DROP TYPE "public"."enum_pages_blocks_minor_ailments_capabilities_cards_icon";
  DROP TYPE "public"."enum_minor_conditions_groups_conditions_icon";
  DROP TYPE "public"."enum_pages_blocks_minor_ailments_assessment_rows_icon";
  DROP TYPE "public"."enum_pages_blocks_independent_week_days_icon";
  DROP TYPE "public"."enum_pages_blocks_province_hero_map";
  DROP TYPE "public"."enum_pages_blocks_article_index_upcoming_category";
  DROP TYPE "public"."enum_pages_template";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_hero_extras";
  DROP TYPE "public"."enum__pages_v_blocks_hero_backdrop";
  DROP TYPE "public"."enum__pages_v_blocks_hero_tint";
  DROP TYPE "public"."enum__pages_v_blocks_cards_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_features_rows_icon";
  DROP TYPE "public"."enum__pages_v_blocks_features_variant";
  DROP TYPE "public"."enum__pages_v_blocks_features_ui";
  DROP TYPE "public"."enum__pages_v_blocks_wave_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_steps_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_callout_tone";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_addons_visual";
  DROP TYPE "public"."enum__pages_v_blocks_form_input_kind";
  DROP TYPE "public"."enum__pages_v_blocks_form_contacts_icon";
  DROP TYPE "public"."enum__pages_v_blocks_evidence_items_product";
  DROP TYPE "public"."enum__pages_v_blocks_compare_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_feature_index_groups_screen";
  DROP TYPE "public"."enum__pages_v_blocks_home_values_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_home_roles_roles_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_clinical_services_services_icon";
  DROP TYPE "public"."enum__pages_v_blocks_clinical_services_services_tone";
  DROP TYPE "public"."enum__pages_v_blocks_clinical_minor_ailments_conditions_icon";
  DROP TYPE "public"."enum__clinical_more_v_vaccinations_vaccines_icon";
  DROP TYPE "public"."enum__clinical_more_v_prescriptions_requests_icon";
  DROP TYPE "public"."enum__clinical_more_v_appointments_features_icon";
  DROP TYPE "public"."enum__pages_v_blocks_clinical_workflow_rows_icon";
  DROP TYPE "public"."enum__clinical_after_v_patients_chips_icon";
  DROP TYPE "public"."enum__clinical_after_v_documentation_chips_icon";
  DROP TYPE "public"."enum__pages_v_blocks_clinical_followup_rows_icon";
  DROP TYPE "public"."enum__pages_v_blocks_clinical_connected_steps_icon";
  DROP TYPE "public"."enum__pages_v_blocks_minor_ailments_capabilities_cards_icon";
  DROP TYPE "public"."enum__minor_conditions_v_groups_conditions_icon";
  DROP TYPE "public"."enum__pages_v_blocks_minor_ailments_assessment_rows_icon";
  DROP TYPE "public"."enum__pages_v_blocks_independent_week_days_icon";
  DROP TYPE "public"."enum__pages_v_blocks_province_hero_map";
  DROP TYPE "public"."enum__pages_v_blocks_article_index_upcoming_category";
  DROP TYPE "public"."enum__pages_v_version_template";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_articles_category";
  DROP TYPE "public"."enum_articles_status";
  DROP TYPE "public"."enum__articles_v_version_category";
  DROP TYPE "public"."enum__articles_v_version_status";
  DROP TYPE "public"."enum_features_icon";
  DROP TYPE "public"."enum_features_screen";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_redirects_type";
  DROP TYPE "public"."enum_navigation_menus_sections_links_badge";`)
}
