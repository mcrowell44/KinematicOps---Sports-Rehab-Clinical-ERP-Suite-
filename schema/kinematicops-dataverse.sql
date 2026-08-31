-- KinematicOps Enterprise Sports Medicine Dataverse Schema
-- Engine: Azure SQL / PostgreSQL 15+ / Microsoft Dataverse Virtual Entities

CREATE SCHEMA IF NOT EXISTS kops;

-- 1. Athlete Master Record
CREATE TABLE kops.athlete_master (
    athlete_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(150) NOT NULL,
    sport_discipline VARCHAR(100) NOT NULL,
    organization VARCHAR(150) NOT NULL,
    current_stage VARCHAR(50) NOT NULL,
    primary_dx VARCHAR(250) NOT NULL,
    injury_date DATE NOT NULL,
    assigned_clinician VARCHAR(150) NOT NULL,
    rtp_readiness_pct INT CHECK (rtp_readiness_pct BETWEEN 0 AND 100),
    active_status VARCHAR(50) NOT NULL DEFAULT 'Active Rehab',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Clinical Encounter (Voice + SOAP)
CREATE TABLE kops.clinical_encounter (
    encounter_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    athlete_id UUID NOT NULL REFERENCES kops.athlete_master(athlete_id),
    encounter_date TIMESTAMPTZ NOT NULL,
    protocol_phase VARCHAR(100) NOT NULL,
    soap_subjective TEXT NOT NULL,
    soap_objective TEXT NOT NULL,
    soap_assessment TEXT NOT NULL,
    soap_plan TEXT NOT NULL,
    total_cpt_units INT NOT NULL DEFAULT 4,
    scribe_model_source VARCHAR(100) NOT NULL DEFAULT 'zapAI.io Engine',
    power_automate_synced BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Biomechanical Force Plate Telemetry
CREATE TABLE kops.biomechanical_telemetry (
    telemetry_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    athlete_id UUID NOT NULL REFERENCES kops.athlete_master(athlete_id),
    test_timestamp TIMESTAMPTZ DEFAULT NOW(),
    device_hardware VARCHAR(100) NOT NULL,
    test_type VARCHAR(100) NOT NULL,
    bilateral_asymmetry_pct NUMERIC(5,2) NOT NULL,
    peak_force_left_n NUMERIC(7,2) NOT NULL,
    peak_force_right_n NUMERIC(7,2) NOT NULL,
    rsi_modified NUMERIC(5,3) NOT NULL,
    pass_clearance_threshold BOOLEAN NOT NULL DEFAULT FALSE
);

-- 4. Automated CPT Billing Line Items
CREATE TABLE kops.cpt_billing_item (
    billing_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    encounter_id UUID NOT NULL REFERENCES kops.clinical_encounter(encounter_id),
    cpt_code VARCHAR(10) NOT NULL,
    cpt_description VARCHAR(250) NOT NULL,
    billed_units INT NOT NULL CHECK (billed_units > 0),
    modifier_code VARCHAR(10) DEFAULT 'GP',
    unit_reimbursement NUMERIC(8,2) NOT NULL,
    claim_status VARCHAR(50) DEFAULT 'Auto-Validated',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Wearable & GPS Load Stream
CREATE TABLE kops.wearable_telemetry (
    stream_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    athlete_id UUID NOT NULL REFERENCES kops.athlete_master(athlete_id),
    recorded_at TIMESTAMPTZ DEFAULT NOW(),
    source_platform VARCHAR(100) NOT NULL,
    daily_hrv_rmssd INT NOT NULL,
    sleep_performance_pct INT NOT NULL,
    total_player_load_au NUMERIC(7,2) NOT NULL,
    high_speed_running_m NUMERIC(7,2) NOT NULL,
    recovery_score INT NOT NULL
);
