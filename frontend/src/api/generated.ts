// Generated from FastAPI OpenAPI. Run npm run types:generate.
export interface paths {
    "/api/v1/audit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Audit */
        post: operations["audit_api_v1_audit_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/catalog": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Catalog */
        get: operations["catalog_api_v1_catalog_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/evaluate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Evaluate */
        post: operations["evaluate_api_v1_evaluate_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/export/csv": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Export Csv */
        post: operations["export_csv_api_v1_export_csv_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/export/json": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Export Json */
        post: operations["export_json_api_v1_export_json_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/fleet": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Fleet */
        post: operations["fleet_api_v1_fleet_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Health */
        get: operations["health_api_v1_health_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/options": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Options */
        get: operations["options_api_v1_options_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/recommend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Recommend */
        post: operations["recommend_api_v1_recommend_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/scenario/default": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Default Scenario
         * @description Centralize existing domain defaults rather than copying them into TypeScript.
         */
        get: operations["default_scenario_api_v1_scenario_default_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/scenario/validate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Validate Scenario */
        post: operations["validate_scenario_api_v1_scenario_validate_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/size": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Size */
        post: operations["size_api_v1_size_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tco": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Tco */
        post: operations["tco_api_v1_tco_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/workloads/default": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Default Workload */
        get: operations["default_workload_api_v1_workloads_default_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** AccountingRow */
        AccountingRow: {
            /** Key */
            key: string;
            /** Label */
            label: string;
            /** Note */
            note: string;
            /**
             * Sources
             * @default []
             */
            sources: components["schemas"]["AuditSource"][];
            trace: components["schemas"]["FormulaTrace"];
            /** Value */
            value: number;
        };
        /**
         * ApiEndpointIdentity
         * @description Identity of a served model on a specific provider route and service tier.
         */
        ApiEndpointIdentity: {
            /** Endpoint Id */
            endpoint_id: string;
            gateway_type: components["schemas"]["GatewayType"];
            /** Model Id */
            model_id: string;
            /** Provider */
            provider: string;
            /** Region */
            region: string;
            /** Revision */
            revision: string;
            /**
             * Route
             * @enum {string}
             */
            route: "global" | "eu-pinned";
            /** Service Tier */
            service_tier: string;
        };
        /** ApiError */
        ApiError: {
            /** Code */
            code: string;
            /**
             * Fields
             * @default []
             */
            fields: string[];
            /** Message */
            message: string;
        };
        /**
         * ArrivalPattern
         * @description Declared load descriptors; monthly demand does not imply any arrival process.
         */
        ArrivalPattern: {
            /** Burst Requests */
            burst_requests?: number | null;
            /** Burst Window Seconds */
            burst_window_seconds?: number | null;
            /** Requests Per Second */
            requests_per_second?: number | null;
            /** Trace Reference */
            trace_reference?: string | null;
        };
        /** AuditFormula */
        AuditFormula: {
            /**
             * Input Units
             * @default
             */
            input_units: string;
            /** Section */
            section: string;
            trace: components["schemas"]["FormulaTrace"];
        };
        /** AuditProvenance */
        AuditProvenance: {
            /**
             * Accessed
             * Format: date
             */
            accessed: string;
            /** Path */
            path: string;
            tier: components["schemas"]["SourceTier"];
            /** Unit */
            unit?: string | null;
            /** Value */
            value?: string | null;
        };
        /** AuditRequest */
        AuditRequest: {
            /** Candidate Id */
            candidate_id: string;
            result: components["schemas"]["ScenarioResult-Input"];
        };
        /** AuditResult */
        AuditResult: {
            /** Candidate Id */
            candidate_id: string;
            /** Formulas */
            formulas: components["schemas"]["AuditFormula"][];
            fx: components["schemas"]["FxInfo"];
            /** Performance */
            performance: {
                [key: string]: components["schemas"]["Metric"] | null;
            };
            /** Sources */
            sources: components["schemas"]["AuditSource"][];
        };
        /** AuditSource */
        AuditSource: {
            /** Provenance */
            provenance: components["schemas"]["AuditProvenance"][];
            /** Publisher */
            publisher: string;
            /** Reference */
            reference?: string | null;
            /** Source Id */
            source_id: string;
            tier: components["schemas"]["SourceTier"];
            /** Title */
            title: string;
            /** Url */
            url?: string | null;
        };
        /** BaselineResult */
        BaselineResult: {
            a_monthly: components["schemas"]["Metric"];
            b_monthly: components["schemas"]["Metric"] | null;
            /** Baseline A Eligible */
            baseline_a_eligible: boolean;
            /** Baseline A Ineligibility Reasons */
            baseline_a_ineligibility_reasons: string[];
            c_monthly: components["schemas"]["Metric"] | null;
            /** Compliance Tax Delta Monthly */
            compliance_tax_delta_monthly: number | null;
            /**
             * Currency
             * @default USD
             * @constant
             */
            currency: "USD";
            /** Pricing Issue */
            pricing_issue?: string | null;
            /** Reference Model Id */
            reference_model_id: string;
        };
        /** BenchmarkConditions */
        BenchmarkConditions: {
            /** Accelerator Memory Gb */
            accelerator_memory_gb?: number | null;
            api_endpoint?: components["schemas"]["ApiEndpointIdentity"] | null;
            arrival?: components["schemas"]["ArrivalPattern"] | null;
            /** Artifact Id */
            artifact_id?: string | null;
            /** Artifact Revision */
            artifact_revision?: string | null;
            /** Cache State */
            cache_state?: string | null;
            /** Concurrency */
            concurrency?: number | null;
            kv_precision?: components["schemas"]["PrecisionFormat"] | null;
            /** Model Revision */
            model_revision?: string | null;
            /** Nodes */
            nodes?: number | null;
            /** Occupied Context Tokens */
            occupied_context_tokens?: number | null;
            /** Optimized Backend */
            optimized_backend?: boolean | null;
            /** Output Tokens */
            output_tokens?: number | null;
            /** Pack Revision */
            pack_revision?: string | null;
            /** Prompt Cache Hit Rate */
            prompt_cache_hit_rate?: number | null;
            /** Protocol */
            protocol?: string | null;
            /** Quantization */
            quantization?: string | null;
            /** Quantization Pack */
            quantization_pack?: string | null;
            /** Residency */
            residency?: ("resident" | "offload") | null;
            /** Runtime */
            runtime?: string | null;
            /** Runtime Version */
            runtime_version?: string | null;
            /** Speculative Config */
            speculative_config?: string | null;
            speculative_mode?: components["schemas"]["SpeculativeMode"] | null;
            /** System Ram Gb */
            system_ram_gb?: number | null;
        };
        /**
         * BenchmarkMetric
         * @enum {string}
         */
        BenchmarkMetric: "decode_tps" | "prefill_tps" | "aggregate_tps" | "successful_output_tps" | "ttft_s" | "aa_index_v5" | "terminal_bench" | "swe_bench";
        /** BenchmarkRecord */
        BenchmarkRecord: {
            /**
             * Accessed
             * Format: date
             */
            accessed: string;
            conditions?: components["schemas"]["BenchmarkConditions"] | null;
            /** Configured Context Tokens */
            configured_context_tokens?: number | null;
            /** Context Tokens */
            context_tokens?: number | null;
            /** Engine */
            engine?: string | null;
            /** Hardware Id */
            hardware_id?: string | null;
            loaded_service?: components["schemas"]["LoadedServiceRun"] | null;
            metric: components["schemas"]["BenchmarkMetric"];
            /** Model Id */
            model_id: string;
            /** Note */
            note?: string | null;
            precision?: components["schemas"]["PrecisionFormat"] | null;
            /** Prompt Tokens */
            prompt_tokens?: number | null;
            /** Source Id */
            source_id: string;
            task_evaluation?: components["schemas"]["TaskEvaluation"] | null;
            tier: components["schemas"]["SourceTier"];
            /**
             * Uncertainty Reasons
             * @default []
             */
            uncertainty_reasons: string[];
            /** Value */
            value: number;
        };
        /** CandidateEvaluation */
        "CandidateEvaluation-Input": {
            /**
             * Api Has Eu Endpoint
             * @default false
             */
            api_has_eu_endpoint: boolean;
            /** Api Model Id */
            api_model_id: string | null;
            /** Archetype */
            archetype: string;
            artifact?: components["schemas"]["Sourced_LocalArtifactProfile_"] | null;
            artifact_task_evidence?: components["schemas"]["BenchmarkRecord"] | null;
            /** Candidate Id */
            candidate_id: string;
            /** Capex */
            capex: number;
            /**
             * Components
             * @default []
             */
            components: components["schemas"]["CandidateEvaluation-Input"][];
            /** Cost 60M */
            cost_60m: number | null;
            /** Eu Compliant */
            eu_compliant: boolean;
            /** Failures */
            failures: components["schemas"]["FilterFailure"][];
            /** Hardware Id */
            hardware_id: string | null;
            kind: components["schemas"]["CandidateKind"];
            /** Label */
            label: string;
            /** Local Candidate Id */
            local_candidate_id: string | null;
            /** Model Id */
            model_id: string;
            /** Model Max Context Tokens */
            model_max_context_tokens?: number | null;
            /** Monthly Cost */
            monthly_cost: number | null;
            /** Nodes */
            nodes: number | null;
            /** Notes */
            notes: string[];
            performance: components["schemas"]["PerformanceResult"] | null;
            /** Popularity */
            popularity: number;
            precision: components["schemas"]["PrecisionFormat"] | null;
            price_origin: components["schemas"]["ValueOrigin"];
            quality: components["schemas"]["QualityScore"] | null;
            /** Rental Id */
            rental_id: string | null;
            /**
             * Requirements
             * @default []
             */
            requirements: components["schemas"]["RequirementEvidence"][];
            /** Risk */
            risk: number;
            sizing: components["schemas"]["SizingResult"] | null;
            tco: components["schemas"]["TcoResult"] | null;
            /** Utilization */
            utilization: number | null;
            workload?: components["schemas"]["WorkloadResult"] | null;
        };
        /** CandidateEvaluation */
        "CandidateEvaluation-Output": {
            /**
             * Api Has Eu Endpoint
             * @default false
             */
            api_has_eu_endpoint: boolean;
            /** Api Model Id */
            api_model_id: string | null;
            /** Archetype */
            archetype: string;
            artifact?: components["schemas"]["Sourced_LocalArtifactProfile_"] | null;
            artifact_task_evidence?: components["schemas"]["BenchmarkRecord"] | null;
            /** Candidate Id */
            candidate_id: string;
            /** Capex */
            capex: number;
            /**
             * Components
             * @default []
             */
            components: components["schemas"]["CandidateEvaluation-Output"][];
            /** Cost 60M */
            cost_60m: number | null;
            /** Eu Compliant */
            eu_compliant: boolean;
            /** Failures */
            failures: components["schemas"]["FilterFailure"][];
            /** Hardware Id */
            hardware_id: string | null;
            kind: components["schemas"]["CandidateKind"];
            /** Label */
            label: string;
            /** Local Candidate Id */
            local_candidate_id: string | null;
            /** Model Id */
            model_id: string;
            /** Model Max Context Tokens */
            model_max_context_tokens?: number | null;
            /** Monthly Cost */
            monthly_cost: number | null;
            /** Nodes */
            nodes: number | null;
            /** Notes */
            notes: string[];
            performance: components["schemas"]["PerformanceResult"] | null;
            /** Popularity */
            popularity: number;
            precision: components["schemas"]["PrecisionFormat"] | null;
            price_origin: components["schemas"]["ValueOrigin"];
            quality: components["schemas"]["QualityScore"] | null;
            /** Rental Id */
            rental_id: string | null;
            /**
             * Requirements
             * @default []
             */
            requirements: components["schemas"]["RequirementEvidence"][];
            /** Risk */
            risk: number;
            sizing: components["schemas"]["SizingResult"] | null;
            tco: components["schemas"]["TcoResult"] | null;
            /** Utilization */
            utilization: number | null;
            workload?: components["schemas"]["WorkloadResult"] | null;
        };
        /**
         * CandidateKind
         * @enum {string}
         */
        CandidateKind: "onprem" | "api" | "rental" | "hybrid";
        /** CatalogItem */
        CatalogItem: {
            /** Id */
            id: string;
            /** Label */
            label: string;
        };
        /** CatalogOverview */
        CatalogOverview: {
            /** Counts */
            counts: [
                string,
                number
            ][];
            /** Default Active Users */
            default_active_users: number;
            fx: components["schemas"]["FxInfo"];
            /** Hardware */
            hardware: components["schemas"]["CatalogItem"][];
            /** Hubs */
            hubs: components["schemas"]["CatalogItem"][];
            /** Models */
            models: components["schemas"]["CatalogItem"][];
            /** Presets */
            presets: components["schemas"]["CatalogItem"][];
            /** Tariffs */
            tariffs: components["schemas"]["CatalogItem"][];
            /** Use Cases */
            use_cases: components["schemas"]["CatalogItem"][];
        };
        /**
         * Criterion
         * @enum {string}
         */
        Criterion: "tco_60m" | "quality" | "effective_tps" | "ttft" | "risk" | "popularity";
        /** CriterionScore */
        CriterionScore: {
            /** Contribution */
            contribution: number;
            criterion: components["schemas"]["Criterion"];
            /** Missing */
            missing: boolean;
            /** Normalised */
            normalised: number;
            /** Raw */
            raw: number | null;
            /** Weight */
            weight: number;
        };
        /**
         * CriterionWeights
         * @description Raw weights; non-negativity is checked by the ranking (Req 29.11), not here.
         */
        CriterionWeights: {
            /** Effective Tps */
            effective_tps: number;
            /** Popularity */
            popularity: number;
            /** Quality */
            quality: number;
            /** Risk */
            risk: number;
            /** Tco 60M */
            tco_60m: number;
            /** Ttft */
            ttft: number;
        };
        /** DecisionOptions */
        DecisionOptions: {
            api_benchmark_conditions?: components["schemas"]["BenchmarkConditions"] | null;
            /**
             * Max Rtx Pro 6000 Gpus
             * @description Opt-in search limit for modeled sharded RTX PRO 6000 purchases
             */
            max_rtx_pro_6000_gpus?: number | null;
            /** @default saw */
            method: components["schemas"]["RankingMethod"];
            /** @default best-fit */
            preset: components["schemas"]["PresetId"];
            /** Reference Api Model Id */
            reference_api_model_id?: string | null;
            /**
             * Reward Excess Performance
             * @default false
             */
            reward_excess_performance: boolean;
            /** @default agentic-coding */
            use_case: components["schemas"]["UseCaseId"];
            weights?: components["schemas"]["CriterionWeights"] | null;
        };
        /**
         * DeploymentIntent
         * @description Serving topology, separate from hardware archetype and priced operations.
         */
        DeploymentIntent: {
            /** Active Replicas */
            active_replicas?: number | null;
            /**
             * Spare Replicas
             * @default 0
             */
            spare_replicas: number;
            /**
             * Topology
             * @default legacy-catalog
             * @enum {string}
             */
            topology: "legacy-catalog" | "shared-server" | "dedicated-per-employee" | "replica-fleet";
        };
        /**
         * ElectricityTariffTier
         * @enum {string}
         */
        ElectricityTariffTier: "de-industrial-bdew" | "de-office" | "eu-nordic";
        /**
         * EngineParameters
         * @description Engine tunables; defaults live in `ai_tco_dss.settings` (design D-05).
         */
        EngineParameters: {
            /** Aa Ratio Default */
            aa_ratio_default: number;
            /** Alpha Scaling */
            alpha_scaling: [
                components["schemas"]["InterconnectType"],
                number
            ][];
            /** Batch Streams Cap Per Node */
            batch_streams_cap_per_node: number;
            /** Batching Contention */
            batching_contention: number;
            /** Calibration Tolerance Pct */
            calibration_tolerance_pct: [
                components["schemas"]["BenchmarkMetric"],
                number
            ][];
            /** Claude Tokenizer Inflation */
            claude_tokenizer_inflation: number;
            /** Context Match Tolerance */
            context_match_tolerance: number;
            /** Delta Ctx Breakpoints */
            delta_ctx_breakpoints: [
                number,
                number
            ][];
            /** Eta Dense */
            eta_dense: number;
            /** Eta Moe */
            eta_moe: number;
            /** Eviction Compute Price Per 1M Usd */
            eviction_compute_price_per_1m_usd: number;
            /** Eviction Events Per Month */
            eviction_events_per_month: number;
            /** Gamma Spec */
            gamma_spec: [
                components["schemas"]["SpeculativeMode"],
                number
            ][];
            /** Hours Per Month */
            hours_per_month: number;
            /** Idle Warning Threshold */
            idle_warning_threshold: number;
            /** Mcp Prune Ratio */
            mcp_prune_ratio: number;
            /** Mega Session Slope */
            mega_session_slope: number;
            /** Mla Kv Bytes Per Token */
            mla_kv_bytes_per_token: number;
            /** Phi Format */
            phi_format: [
                components["schemas"]["RuntimeFormat"],
                number
            ][];
            /** Risk Api Lockin */
            risk_api_lockin: number;
            /** Risk Missing Agreement */
            risk_missing_agreement: number;
            /** Risk Rental Lifecycle */
            risk_rental_lifecycle: number;
            /** Risk Support Years Cap */
            risk_support_years_cap: number;
            /** Risk Weight Fidelity */
            risk_weight_fidelity: number;
            /** Risk Weight Support */
            risk_weight_support: number;
            /** Thinking Multipliers */
            thinking_multipliers: [
                components["schemas"]["ThinkingEffortPreset"],
                number
            ][];
            /** Utilization Threshold */
            utilization_threshold: number;
            /** Weight Overhead Factor */
            weight_overhead_factor: number;
        };
        /** EnterpriseFinancials */
        EnterpriseFinancials: {
            /**
             * Capital Opportunity Rate
             * @default 0.045
             */
            capital_opportunity_rate: number;
            /**
             * Cooling Pue
             * @default 1.2
             */
            cooling_pue: number;
            /**
             * Cost Model
             * @default enterprise
             * @enum {string}
             */
            cost_model: "enterprise" | "self-managed";
            /**
             * Currency
             * @default USD
             * @enum {string}
             */
            currency: "EUR" | "USD";
            /**
             * Depreciation Years
             * @default 3
             */
            depreciation_years: number;
            /**
             * Developer Hourly Opportunity Cost
             * @default 72.57
             */
            developer_hourly_opportunity_cost: number;
            /**
             * Devops Fte Allocation
             * @default 0.5
             */
            devops_fte_allocation: number;
            /** @default de-industrial-bdew */
            electricity_tariff_tier: components["schemas"]["ElectricityTariffTier"];
            /**
             * Enable Nvidia Nim Licensing
             * @default false
             */
            enable_nvidia_nim_licensing: boolean;
            /** @default ro-cluj-bucharest */
            engineering_hub_location: components["schemas"]["EuEngineeringHub"];
            /**
             * Include Resale Value
             * @default false
             */
            include_resale_value: boolean;
            /**
             * Include Wait Time Penalty
             * @default false
             */
            include_wait_time_penalty: boolean;
            /**
             * Local Offload Ratio
             * @default 0.7
             */
            local_offload_ratio: number;
            /**
             * Max Capex Budget Usd
             * @default 100000
             */
            max_capex_budget_usd: number | null;
            /** Max Tco Budget Usd */
            max_tco_budget_usd?: number | null;
            /**
             * Nvidia Nim License Per Gpu Yr Usd
             * @default 4500
             */
            nvidia_nim_license_per_gpu_yr_usd: number;
            /**
             * Require Third Party Harness
             * @default true
             */
            require_third_party_harness: boolean;
            /**
             * Strict Eu Sovereignty
             * @default true
             */
            strict_eu_sovereignty: boolean;
            /** Subscription Plan Id */
            subscription_plan_id?: string | null;
        };
        /**
         * EuEngineeringHub
         * @enum {string}
         */
        EuEngineeringHub: "de-munich-hq" | "de-berlin-hamburg" | "ro-cluj-bucharest" | "pl-warsaw-krakow";
        /** ExportRequest */
        ExportRequest: {
            /**
             * Currency
             * @default USD
             * @enum {string}
             */
            currency: "USD" | "EUR";
            result: components["schemas"]["ScenarioResult-Input"];
        };
        /** FilterFailure */
        FilterFailure: {
            /** Measured */
            measured: string;
            /** Name */
            name: string;
            /**
             * Status
             * @default unmet
             * @enum {string}
             */
            status: "unmet" | "unknown";
            /** Threshold */
            threshold: string;
        };
        /** FleetBudgetCheck */
        FleetBudgetCheck: {
            /** Limit Usd */
            limit_usd: number;
            /**
             * Period
             * @enum {string}
             */
            period: "one_time" | "60_months";
            /**
             * Status
             * @enum {string}
             */
            status: "exceeded" | "within_budget" | "unknown";
        };
        /** FleetCostComponent */
        FleetCostComponent: {
            /** Name */
            name: string;
            /** Quantity */
            quantity: number;
            /** Total Usd */
            total_usd: number | null;
            unit_cost: components["schemas"]["Money"] | null;
        };
        /** FleetCostResult */
        FleetCostResult: {
            /** Components */
            components: components["schemas"]["FleetCostComponent"][];
            /** Cost 60M Usd */
            cost_60m_usd: number | null;
            /** Limitation */
            limitation: string;
            /** Monthly Usd */
            monthly_usd: number | null;
            /** One Time Usd */
            one_time_usd: number | null;
            /** Unresolved */
            unresolved: string[];
        };
        /**
         * FleetDeployment
         * @description Caller-selected complete replicas for accounting; no placement/SLA verdict.
         */
        FleetDeployment: {
            /** Active Replicas */
            active_replicas: number;
            /** Employee Seats */
            employee_seats: number;
            /** Gpus Per Replica */
            gpus_per_replica: number;
            /** Spare Replicas */
            spare_replicas: number;
        };
        /** FleetMemoryComparison */
        FleetMemoryComparison: {
            hardware: components["schemas"]["HardwareMemoryAlternative"];
            /** Maximum Request Slots */
            maximum_request_slots: number | null;
            /** Minimum Replicas For Peak */
            minimum_replicas_for_peak: number | null;
        };
        /** FleetOption */
        FleetOption: {
            /** Blockers */
            blockers: string[];
            /** Candidate Id */
            candidate_id: string;
            /** Hardware Id */
            hardware_id: string;
            /** Label */
            label: string;
            /** Model Id */
            model_id: string;
            /** Nodes */
            nodes: number;
            plan: components["schemas"]["FleetPlanResult"];
            precision: components["schemas"]["PrecisionFormat"];
            /**
             * Status
             * @enum {string}
             */
            status: "budget_exceeded" | "insufficient_capacity" | "provisional";
        };
        /**
         * FleetOutputEstimate
         * @description Conditional output capacity from the batching formula at a fixed global peak.
         */
        FleetOutputEstimate: {
            /** Evaluated Active Replicas */
            evaluated_active_replicas: number;
            /** Fleet Output Tps */
            fleet_output_tps: number;
            /** Meets Monthly Demand */
            meets_monthly_demand: boolean;
            /** Minimum Active Replicas */
            minimum_active_replicas: number | null;
            /** Peak Limited Max Output Tps */
            peak_limited_max_output_tps: number;
            /** Requests Per Replica Ceil */
            requests_per_replica_ceil: number;
            /** Requests Per Replica Floor */
            requests_per_replica_floor: number;
            /** Single Replica Output Tps */
            single_replica_output_tps: number;
            /** Source Ids */
            source_ids: string[];
        };
        /**
         * FleetOutputObservation
         * @description Monthly output check at a single measured operating point under ideal balance.
         */
        FleetOutputObservation: {
            /** Active Replicas */
            active_replicas: number;
            /** Meets Monthly Demand */
            meets_monthly_demand: boolean;
            /** Run Id */
            run_id: string;
            /** Source Id */
            source_id: string;
            /** Successful Output Tps Per Replica */
            successful_output_tps_per_replica: number;
        };
        /** FleetPlanRequest */
        FleetPlanRequest: {
            /** Active Replicas */
            active_replicas?: number | null;
            /** Hardware Id */
            hardware_id: string;
            /** Model Id */
            model_id: string;
            /**
             * Nodes
             * @default 1
             */
            nodes: number;
            precision: components["schemas"]["PrecisionFormat"];
            /** Prices */
            prices?: {
                [key: string]: components["schemas"]["Money"];
            };
            scenario: components["schemas"]["Scenario"];
            /**
             * Spare Replicas
             * @default 0
             */
            spare_replicas: number;
        };
        /** FleetPlanResult */
        FleetPlanResult: {
            /**
             * Budget Checks
             * @default []
             */
            budget_checks: components["schemas"]["FleetBudgetCheck"][];
            /** Catalog Hardware Subtotal Usd */
            catalog_hardware_subtotal_usd?: number | null;
            catalog_hardware_unit_price: components["schemas"]["Money"];
            cost?: components["schemas"]["FleetCostResult"] | null;
            deployment?: components["schemas"]["FleetDeployment"] | null;
            /** Deployment Gpu Count */
            deployment_gpu_count?: number | null;
            /** Employee Seats */
            employee_seats: number;
            /** Ideal Peak Requests Per Active Replica */
            ideal_peak_requests_per_active_replica: number | null;
            /** Known 60 Month Usd */
            known_60_month_usd?: number | null;
            /** Known Monthly Usd */
            known_monthly_usd?: number | null;
            /** Known One Time Usd */
            known_one_time_usd?: number | null;
            /** Kv Gb Per Request */
            kv_gb_per_request: number | null;
            /** Kv Pool Gb */
            kv_pool_gb: number;
            memory_comparison?: components["schemas"]["FleetMemoryComparison"] | null;
            modeled_output?: components["schemas"]["FleetOutputEstimate"] | null;
            output_at_selected_count?: components["schemas"]["FleetOutputObservation"] | null;
            /** Planning Active Replicas */
            planning_active_replicas?: number | null;
            /** Replica Issue */
            replica_issue: string | null;
            sizing: components["schemas"]["FleetSizingResult"];
            sizing_input: components["schemas"]["FleetSizingInput"];
            /** Usable Memory Gb */
            usable_memory_gb: number;
            /** Weights Gb */
            weights_gb: number;
            workload: components["schemas"]["WorkloadResult"];
        };
        /** @enum {string} */
        FleetPriceKey: "replica_purchase" | "shared_setup" | "active_replica_monthly" | "spare_replica_monthly" | "shared_monthly" | "employee_monthly";
        /** FleetSizingInput */
        FleetSizingInput: {
            capacity: components["schemas"]["ReplicaCapacity"];
            /** Peak Concurrent Requests */
            peak_concurrent_requests: number;
            /** Required Output Tps */
            required_output_tps?: number | null;
            /** Retained Sessions */
            retained_sessions: number;
            /** Spare Replicas */
            spare_replicas: number;
        };
        /** FleetSizingResult */
        FleetSizingResult: {
            /** Capacity Basis */
            capacity_basis: string;
            /** Impossible */
            impossible: string[];
            /** Limitation */
            limitation: string;
            /** Minimum Active Replicas Lower Bound */
            minimum_active_replicas_lower_bound: number | null;
            /** Replicas For Output */
            replicas_for_output: number | null;
            /** Replicas For Peak */
            replicas_for_peak: number | null;
            /** Replicas For Retention */
            replicas_for_retention: number | null;
            /** Source Ids */
            source_ids: string[];
            /** Total Gpus Lower Bound */
            total_gpus_lower_bound: number | null;
            /** Total Replicas Lower Bound */
            total_replicas_lower_bound: number | null;
            /** Unresolved */
            unresolved: string[];
        };
        /**
         * FormulaTrace
         * @description Symbolic and substituted formula for the audit drawer (Req 36.1).
         */
        FormulaTrace: {
            /** Name */
            name: string;
            /** Result */
            result: number;
            /** Substituted */
            substituted: string;
            /** Symbolic */
            symbolic: string;
            /** Unit */
            unit: string;
        };
        /** FxInfo */
        FxInfo: {
            /** Is Override */
            is_override: boolean;
            /** Rate */
            rate: number;
            /**
             * Rate Date
             * Format: date
             */
            rate_date: string;
            /** Source Id */
            source_id: string;
        };
        /**
         * GatewayType
         * @enum {string}
         */
        GatewayType: "litellm-python" | "bifrost-compiled";
        /**
         * HardwareMemoryAlternative
         * @description An evidenced memory configuration for a physical upper-bound comparison.
         */
        HardwareMemoryAlternative: {
            advertised_memory_gb: components["schemas"]["Sourced_float_"];
            /** Name */
            name: string;
            /** Product Url */
            product_url: string;
            /** Purchase Market */
            purchase_market: string;
            purchase_offer: components["schemas"]["Money"];
        };
        /**
         * HarnessType
         * @enum {string}
         */
        HarnessType: "claude-code" | "codex" | "opencode" | "deepseek-dsh" | "custom-lean";
        /** Health */
        Health: {
            /**
             * Status
             * @default ok
             */
            status: string;
        };
        /**
         * InterconnectType
         * @enum {string}
         */
        InterconnectType: "NVLink" | "RoCE-200Gbps" | "PCIe-Gen5" | "PCIe-Gen4" | "PCIe-Gen3" | "Thunderbolt-5-RDMA" | "DGX-Ring-Cable" | "WiFi-7-Virtual-GPU" | "Unified-Single";
        /**
         * JointMemoryEstimate
         * @description Analytical fit of declared state on a single shared memory pool.
         */
        JointMemoryEstimate: {
            /** Active Kv Gb */
            active_kv_gb: number;
            /** Active Requests */
            active_requests: number;
            /** Additional Headroom Gb */
            additional_headroom_gb: number;
            /** Available Gb */
            available_gb: number;
            /** Fits */
            fits: boolean;
            origin: components["schemas"]["ValueOrigin"];
            /** Parked Kv Gb */
            parked_kv_gb: number;
            /** Parked Sessions */
            parked_sessions: number;
            /** Required Gb */
            required_gb: number;
            /** Retained Active Overlap */
            retained_active_overlap: number;
            /** Runtime Overhead Gb */
            runtime_overhead_gb: number;
            /** System Reserve Gb */
            system_reserve_gb: number;
            /** Weights Fit */
            weights_fit: boolean;
            /** Weights Gb */
            weights_gb: number;
            /** Workspace Gb */
            workspace_gb: number;
        };
        /**
         * JointMemoryPolicy
         * @description Declared peak occupancy and state placement for a single shared memory pool.
         */
        JointMemoryPolicy: {
            /**
             * Active Context Tokens
             * @description Occupied tokens per active request
             */
            active_context_tokens: number;
            /** Additional Headroom Gb */
            additional_headroom_gb: number;
            /**
             * Retained Context Tokens
             * @description Resident KV tokens per parked session
             */
            retained_context_tokens: number;
            /**
             * Workspace Placement
             * @enum {string}
             */
            workspace_placement: "shared-pool" | "external";
        };
        /**
         * LoadedServiceRun
         * @description One drained run, with client TTFT for successful requests and terminal outcomes.
         */
        LoadedServiceRun: {
            /** Attempt Count */
            attempt_count: number;
            /** Completion Count */
            completion_count: number;
            /** Duration Seconds */
            duration_seconds: number;
            /** Error Count */
            error_count: number;
            /** Median Decode Tps */
            median_decode_tps?: number | null;
            /** P95 Ttft S */
            p95_ttft_s?: number | null;
            /** Run Id */
            run_id: string;
            /** Successful Output Tokens */
            successful_output_tokens: number;
        };
        /** LocalArtifactProfile */
        LocalArtifactProfile: {
            /** Artifact Id */
            artifact_id: string;
            /** Artifact Revision */
            artifact_revision: string;
            /** Model Revision */
            model_revision: string;
            /** Pack Revision */
            pack_revision: string;
            precision: components["schemas"]["PrecisionFormat"];
            /** Quantization Pack */
            quantization_pack: string;
        };
        /** MemoryFit */
        MemoryFit: {
            /** Declared Peak Requests */
            declared_peak_requests: number;
            /** Device Weights Gb */
            device_weights_gb: number;
            /** Host Ram Budget Gb */
            host_ram_budget_gb: number | null;
            /** Memory Only Hardware */
            memory_only_hardware: boolean;
            /**
             * Memory Pool
             * @enum {string}
             */
            memory_pool: "vram" | "unified";
            /** Model Context Limit Tokens */
            model_context_limit_tokens: number;
            /** Offloaded Weights Gb */
            offloaded_weights_gb: number;
            /** Peak Requests Fit */
            peak_requests_fit: boolean;
            /** Plotted Active Requests */
            plotted_active_requests: number;
            /** Retained Sessions */
            retained_sessions: number;
            /** Single Request Fits */
            single_request_fits: boolean;
            /** Unmet Peak Requests */
            unmet_peak_requests: number;
            /** Usable Memory Basis */
            usable_memory_basis: string;
            /** Weight Offload Budget Gb */
            weight_offload_budget_gb: number | null;
            /** Within Model Context */
            within_model_context: boolean;
        };
        /**
         * Metric
         * @description A computed number with its Value_Origin.
         */
        Metric: {
            origin: components["schemas"]["ValueOrigin"];
            /** Unit */
            unit: string;
            /** Value */
            value: number;
        };
        /**
         * Money
         * @description A non-negative monetary amount; EUR amounts are converted to USD by the repository.
         */
        Money: {
            /**
             * Accessed
             * Format: date
             */
            accessed: string;
            /**
             * Currency
             * @enum {string}
             */
            currency: "EUR" | "USD";
            /** Fx Source Id */
            fx_source_id?: string | null;
            /** Note */
            note?: string | null;
            /** Original Value */
            original_value?: number | null;
            /** Source Id */
            source_id: string;
            tier: components["schemas"]["SourceTier"];
            /** Value */
            value: number;
        };
        /** MonthlyTcoPoint */
        MonthlyTcoPoint: {
            /** Baseline A Subscription Cumulative */
            baseline_a_subscription_cumulative: number;
            /** Baseline B Global Api Cumulative */
            baseline_b_global_api_cumulative: number | null;
            /** Baseline C Eu Sovereign Api Cumulative */
            baseline_c_eu_sovereign_api_cumulative: number | null;
            /** Baseline D Openrouter Value Cumulative */
            baseline_d_openrouter_value_cumulative: number | null;
            /** Eu Dedicated Rental Cumulative */
            eu_dedicated_rental_cumulative: number;
            /** Hybrid Split Cumulative */
            hybrid_split_cumulative: number | null;
            /** Month */
            month: number;
            /** On Prem Cumulative */
            on_prem_cumulative: number;
        };
        /** PerformanceResult */
        PerformanceResult: {
            decode_tps: components["schemas"]["Metric"] | null;
            effective_tps: components["schemas"]["Metric"] | null;
            loaded_service?: components["schemas"]["BenchmarkRecord"] | null;
            prefill_1m_minutes?: components["schemas"]["Metric"] | null;
            prefill_tps: components["schemas"]["Metric"] | null;
            /** Traces */
            traces: components["schemas"]["FormulaTrace"][];
            ttft_s: components["schemas"]["Metric"] | null;
            /** Warnings */
            warnings: string[];
        };
        /**
         * PrecisionFormat
         * @enum {string}
         */
        PrecisionFormat: "FP16" | "BF16" | "FP8" | "INT8" | "INT4" | "INT3" | "INT2";
        /**
         * PresetId
         * @enum {string}
         */
        PresetId: "cheapest" | "best-fit" | "most-capable" | "popular";
        /** QualityScore */
        QualityScore: {
            /** Artifact Id */
            artifact_id?: string | null;
            /** Artifact Revision */
            artifact_revision?: string | null;
            benchmark: components["schemas"]["BenchmarkMetric"];
            /** Evaluation Id */
            evaluation_id?: string | null;
            /**
             * Evidence Scope
             * @default model_reference
             * @enum {string}
             */
            evidence_scope: "model_reference" | "exact_artifact_task";
            /** Fallback Note */
            fallback_note: string | null;
            origin: components["schemas"]["ValueOrigin"];
            /** Value */
            value: number;
        };
        /** RankedCandidate */
        "RankedCandidate-Input": {
            /** Criteria */
            criteria: components["schemas"]["CriterionScore"][];
            /** D Minus */
            d_minus: number | null;
            /** D Plus */
            d_plus: number | null;
            evaluation: components["schemas"]["CandidateEvaluation-Input"];
            /** Rank */
            rank: number;
            /** Saw Rank */
            saw_rank: number;
            /** Saw Score */
            saw_score: number;
            /** Topsis Closeness */
            topsis_closeness: number | null;
            /** Topsis Rank */
            topsis_rank: number | null;
        };
        /** RankedCandidate */
        "RankedCandidate-Output": {
            /** Criteria */
            criteria: components["schemas"]["CriterionScore"][];
            /** D Minus */
            d_minus: number | null;
            /** D Plus */
            d_plus: number | null;
            evaluation: components["schemas"]["CandidateEvaluation-Output"];
            /** Rank */
            rank: number;
            /** Saw Rank */
            saw_rank: number;
            /** Saw Score */
            saw_score: number;
            /** Topsis Closeness */
            topsis_closeness: number | null;
            /** Topsis Rank */
            topsis_rank: number | null;
        };
        /**
         * RankingMethod
         * @enum {string}
         */
        RankingMethod: "saw" | "topsis";
        /** RecommendRequest */
        RecommendRequest: {
            scenario: components["schemas"]["Scenario"];
        };
        /** Recommendation */
        "Recommendation-Input": {
            /**
             * Evidence Backed Ranked
             * @default []
             */
            evidence_backed_ranked: components["schemas"]["RankedCandidate-Input"][];
            /**
             * Evidence Status
             * @default insufficient_evidence
             * @enum {string}
             */
            evidence_status: "insufficient_evidence" | "no_known_feasible_option";
            /** Explanation */
            explanation: string | null;
            /**
             * Fleet Blockers
             * @default []
             */
            fleet_blockers: string[];
            /**
             * Fleet Evaluated
             * @default false
             */
            fleet_evaluated: boolean;
            /**
             * Fleet Options
             * @default []
             */
            fleet_options: components["schemas"]["FleetOption"][];
            method: components["schemas"]["RankingMethod"];
            /** Ranked */
            ranked: components["schemas"]["RankedCandidate-Input"][];
            /** Ranking Error */
            ranking_error: string | null;
            /** Rejected */
            rejected: components["schemas"]["CandidateEvaluation-Input"][];
            use_case: components["schemas"]["UseCaseId"];
            /** Warnings */
            warnings: string[];
            weights_normalised: components["schemas"]["CriterionWeights"] | null;
        };
        /** Recommendation */
        "Recommendation-Output": {
            /**
             * Evidence Backed Ranked
             * @default []
             */
            evidence_backed_ranked: components["schemas"]["RankedCandidate-Output"][];
            /**
             * Evidence Status
             * @default insufficient_evidence
             * @enum {string}
             */
            evidence_status: "insufficient_evidence" | "no_known_feasible_option";
            /** Explanation */
            explanation: string | null;
            /**
             * Fleet Blockers
             * @default []
             */
            fleet_blockers: string[];
            /**
             * Fleet Evaluated
             * @default false
             */
            fleet_evaluated: boolean;
            /**
             * Fleet Options
             * @default []
             */
            fleet_options: components["schemas"]["FleetOption"][];
            method: components["schemas"]["RankingMethod"];
            /** Ranked */
            ranked: components["schemas"]["RankedCandidate-Output"][];
            /** Ranking Error */
            ranking_error: string | null;
            /** Rejected */
            rejected: components["schemas"]["CandidateEvaluation-Output"][];
            use_case: components["schemas"]["UseCaseId"];
            /** Warnings */
            warnings: string[];
            weights_normalised: components["schemas"]["CriterionWeights"] | null;
        };
        /**
         * ReplicaCapacity
         * @description Caller-established resource ceilings of one complete, workload-matched replica.
         *
         *     Request slots mean simultaneous resident inference requests, not employee seats,
         *     workflow/session trees or a configured scheduler limit. Output TPS excludes input
         *     tokens and covers the complete replica, not each GPU or individual stream.
         *     The caller must establish these meanings; this contract cannot verify a source.
         */
        ReplicaCapacity: {
            /** Aggregate Output Tps */
            aggregate_output_tps?: number | null;
            /** Capacity Basis */
            capacity_basis: string;
            /** Gpus Per Replica */
            gpus_per_replica: number;
            /** Request Slots */
            request_slots?: number | null;
            /** Retained Session Slots */
            retained_session_slots?: number | null;
            /** Source Ids */
            source_ids: string[];
        };
        /**
         * RequirementEvidence
         * @description A configured check or unresolved service requirement, with its existing origin.
         */
        RequirementEvidence: {
            /** Detail */
            detail: string;
            /** Name */
            name: string;
            origin?: components["schemas"]["ValueOrigin"] | null;
            /** Planning Status */
            planning_status?: ("met" | "unmet" | "unknown") | null;
            /**
             * Status
             * @enum {string}
             */
            status: "met" | "unmet" | "unknown";
        };
        /**
         * RuntimeFormat
         * @enum {string}
         */
        RuntimeFormat: "auto" | "gguf" | "vllm" | "mlx";
        /** Scenario */
        Scenario: {
            decision: components["schemas"]["DecisionOptions"];
            deployment?: components["schemas"]["DeploymentIntent"];
            financials: components["schemas"]["EnterpriseFinancials"];
            /** Fx Override */
            fx_override?: number | null;
            /**
             * Migration Notes
             * @default []
             */
            migration_notes: string[];
            /**
             * Schema Version
             * @default 2
             * @constant
             */
            schema_version: 2;
            sizing: components["schemas"]["SizingOptions"];
            workload: components["schemas"]["WorkloadProfile"];
        };
        /** ScenarioRequest */
        ScenarioRequest: {
            scenario: components["schemas"]["Scenario"];
        };
        /** ScenarioResult */
        "ScenarioResult-Input": {
            baselines: components["schemas"]["BaselineResult"];
            /** Catalog Fingerprint */
            catalog_fingerprint?: string | null;
            engine_parameters?: components["schemas"]["EngineParameters"] | null;
            /**
             * Engine Version
             * @default 0.1.13
             */
            engine_version: string;
            /** Fx Is Override */
            fx_is_override: boolean;
            /** Fx Rate */
            fx_rate: number;
            /**
             * Fx Rate Date
             * Format: date
             */
            fx_rate_date: string;
            /** Fx Source Id */
            fx_source_id: string;
            recommendation: components["schemas"]["Recommendation-Input"];
            scenario: components["schemas"]["Scenario"];
            /** Sources */
            sources: components["schemas"]["SourceEntry"][];
            timeline: components["schemas"]["TimelineResult"] | null;
            /** Warnings */
            warnings: string[];
        };
        /** ScenarioResult */
        "ScenarioResult-Output": {
            baselines: components["schemas"]["BaselineResult"];
            /** Catalog Fingerprint */
            catalog_fingerprint?: string | null;
            engine_parameters?: components["schemas"]["EngineParameters"] | null;
            /**
             * Engine Version
             * @default 0.1.13
             */
            engine_version: string;
            /** Fx Is Override */
            fx_is_override: boolean;
            /** Fx Rate */
            fx_rate: number;
            /**
             * Fx Rate Date
             * Format: date
             */
            fx_rate_date: string;
            /** Fx Source Id */
            fx_source_id: string;
            recommendation: components["schemas"]["Recommendation-Output"];
            scenario: components["schemas"]["Scenario"];
            /** Sources */
            sources: components["schemas"]["SourceEntry"][];
            timeline: components["schemas"]["TimelineResult"] | null;
            /** Warnings */
            warnings: string[];
        };
        /** SimulationHardware */
        SimulationHardware: {
            /** Has Mac Tuning */
            has_mac_tuning: boolean;
            /** Id */
            id: string;
            /** Label */
            label: string;
            /** Memory Only */
            memory_only: boolean;
            /** Node Counts */
            node_counts: number[];
            /** Unit */
            unit: string;
        };
        /** SimulationOptions */
        SimulationOptions: {
            /** Hardware */
            hardware: components["schemas"]["SimulationHardware"][];
            /** Node Counts */
            node_counts: [
                string,
                number[]
            ][];
            /** Open Model Ids */
            open_model_ids: string[];
            /** Preset Weights */
            preset_weights: [
                string,
                components["schemas"]["CriterionWeights"]
            ][];
        };
        /** SizeRequest */
        SizeRequest: {
            /** Hardware Id */
            hardware_id: string;
            /** Model Id */
            model_id: string;
            /**
             * Nodes
             * @default 1
             */
            nodes: number;
            precision: components["schemas"]["PrecisionFormat"];
            scenario: components["schemas"]["Scenario"];
        };
        /** SizeResult */
        SizeResult: {
            aa_index_v5: components["schemas"]["QualityScore"] | null;
            memory_fit: components["schemas"]["MemoryFit"];
            performance: components["schemas"]["PerformanceResult"] | null;
            sizing: components["schemas"]["SizingResult"];
            workload: components["schemas"]["WorkloadResult"];
        };
        /** SizingOptions */
        SizingOptions: {
            /**
             * Apply Mac Wired Memory Override
             * @default false
             */
            apply_mac_wired_memory_override: boolean;
            benchmark_conditions?: components["schemas"]["BenchmarkConditions"] | null;
            /**
             * Enable Optimized Backend
             * @default true
             */
            enable_optimized_backend: boolean;
            /**
             * Gpu Memory Utilization
             * @default 0.9
             */
            gpu_memory_utilization: number;
            joint_memory?: components["schemas"]["JointMemoryPolicy"] | null;
            /** @default FP16 */
            kv_precision: components["schemas"]["PrecisionFormat"];
            /**
             * Linux Amd Override
             * @default false
             */
            linux_amd_override: boolean;
            /** Performance Prompt Tokens */
            performance_prompt_tokens?: number | null;
            /**
             * Repo Workspace Gb
             * @default 4
             */
            repo_workspace_gb: number;
            /** Requested Nodes */
            requested_nodes?: number | null;
            /** @default auto */
            runtime_format: components["schemas"]["RuntimeFormat"];
            /**
             * Runtime Overhead Gb
             * @default 2
             */
            runtime_overhead_gb: number;
            /** @default none */
            speculative_mode: components["schemas"]["SpeculativeMode"];
            /**
             * Target Context Length
             * @default 128000
             */
            target_context_length: number;
            /** @default INT4 */
            weight_precision: components["schemas"]["PrecisionFormat"];
        };
        /** SizingResult */
        SizingResult: {
            /** Agent State Memory Required Gb */
            agent_state_memory_required_gb: number;
            /** Alpha Scaling */
            alpha_scaling: number;
            /**
             * Context Eviction Risk
             * @default false
             */
            context_eviction_risk: boolean;
            /**
             * Eu Commercial License Valid
             * @default true
             */
            eu_commercial_license_valid: boolean;
            /** Hardware Id */
            hardware_id: string;
            /** Is Feasible */
            is_feasible: boolean;
            joint_memory?: components["schemas"]["JointMemoryEstimate"] | null;
            /** Kv Per Token Bytes */
            kv_per_token_bytes: number;
            /** Kv Pool Gb */
            kv_pool_gb: number;
            /** M Kv Single Gb */
            m_kv_single_gb: number;
            /** Max Concurrent Users */
            max_concurrent_users: number;
            /** Max Usable Context */
            max_usable_context: number;
            /**
             * Meets 128K Agentic Context Floor
             * @default true
             */
            meets_128k_agentic_context_floor: boolean;
            /** Memory Breakdown */
            memory_breakdown: [
                string,
                number
            ][];
            /** Model Id */
            model_id: string;
            /** Nodes Required */
            nodes_required: number;
            /** Oom Reason */
            oom_reason?: string | null;
            precision: components["schemas"]["PrecisionFormat"];
            /** Requested Nodes */
            requested_nodes: number;
            /**
             * Thunderbolt Mesh Cables
             * @default 0
             */
            thunderbolt_mesh_cables: number;
            /** Token Agreement Rate */
            token_agreement_rate?: number | null;
            /** Traces */
            traces: components["schemas"]["FormulaTrace"][];
            /**
             * Triggered Mac Default Split Trap
             * @default false
             */
            triggered_mac_default_split_trap: boolean;
            /** Usable Memory Default Gb */
            usable_memory_default_gb: number;
            /** Usable Memory Gb */
            usable_memory_gb: number;
            /** Usable System Ram Gb */
            usable_system_ram_gb: number | null;
            /** Warnings */
            warnings: string[];
            weights: components["schemas"]["Metric"];
        };
        /** SourceEntry */
        SourceEntry: {
            /** Publisher */
            publisher: string;
            /** Reference */
            reference?: string | null;
            /** Source Id */
            source_id: string;
            tier: components["schemas"]["SourceTier"];
            /** Title */
            title: string;
            /** Url */
            url?: string | null;
        };
        /**
         * SourceTier
         * @enum {string}
         */
        SourceTier: "official" | "third_party" | "community" | "formula" | "assumption";
        /** Sourced[LocalArtifactProfile] */
        Sourced_LocalArtifactProfile_: {
            /**
             * Accessed
             * Format: date
             */
            accessed: string;
            /** Note */
            note?: string | null;
            /** Source Id */
            source_id: string;
            tier: components["schemas"]["SourceTier"];
            value: components["schemas"]["LocalArtifactProfile"];
        };
        /** Sourced[float] */
        Sourced_float_: {
            /**
             * Accessed
             * Format: date
             */
            accessed: string;
            /** Note */
            note?: string | null;
            /** Source Id */
            source_id: string;
            tier: components["schemas"]["SourceTier"];
            /** Value */
            value: number;
        };
        /**
         * SpeculativeMode
         * @enum {string}
         */
        SpeculativeMode: "none" | "apple-mtp-dflash" | "built-in-mtp" | "external-draft";
        /**
         * TaskEvaluation
         * @description Run-linked task counts for a named evaluation and harness.
         */
        TaskEvaluation: {
            /** Attempt Count */
            attempt_count: number;
            /** Error Count */
            error_count: number;
            /** Evaluation Id */
            evaluation_id: string;
            /** Evaluation Version */
            evaluation_version: string;
            /** Harness */
            harness: string;
            /** Repetitions */
            repetitions: number;
            /** Sample Count */
            sample_count: number;
            /** Success Count */
            success_count: number;
        };
        /** TcoAccounting */
        TcoAccounting: {
            /** Break Even Month */
            break_even_month: number | null;
            /** Candidate Id */
            candidate_id: string;
            fx: components["schemas"]["FxInfo"];
            /** Includes Resale */
            includes_resale: boolean;
            /** Pricing Issue */
            pricing_issue?: string | null;
            /** Rows */
            rows: components["schemas"]["AccountingRow"][];
            /** Utilization Text */
            utilization_text: string;
        };
        /** TcoRequest */
        TcoRequest: {
            /** Candidate Id */
            candidate_id: string;
            scenario: components["schemas"]["Scenario"];
        };
        /** TcoResponse */
        TcoResponse: {
            accounting: components["schemas"]["TcoAccounting"] | null;
            baselines: components["schemas"]["BaselineResult"];
            candidate: components["schemas"]["CandidateEvaluation-Output"];
            timeline: components["schemas"]["TimelineResult"] | null;
        };
        /** TcoResult */
        TcoResult: {
            aggregate_tps: components["schemas"]["Metric"] | null;
            /** Capacity Formula Streams */
            capacity_formula_streams?: number | null;
            /** Capacity Insufficient */
            capacity_insufficient: boolean;
            /** Capacity Tokens Month */
            capacity_tokens_month: number | null;
            capex: components["schemas"]["Metric"];
            /** Cost 60M */
            cost_60m: number;
            /** Gpu Count */
            gpu_count: number;
            /** Meets 70 Percent Utilization Threshold */
            meets_70_percent_utilization_threshold: boolean;
            /** Monthly Opex */
            monthly_opex: [
                string,
                number
            ][];
            /** Monthly Opex Total */
            monthly_opex_total: number;
            /** Munich Vs Romania Personnel Savings Monthly */
            munich_vs_romania_personnel_savings_monthly: number;
            /** Output Demand Tokens Month */
            output_demand_tokens_month?: number | null;
            /** Resale Retention 3Yr */
            resale_retention_3yr: number;
            /** Traces */
            traces: components["schemas"]["FormulaTrace"][];
            /** Units */
            units: number;
            /** Utilization */
            utilization: number | null;
            /** Warnings */
            warnings: string[];
        };
        /**
         * ThinkingEffortPreset
         * @enum {string}
         */
        ThinkingEffortPreset: "none" | "low" | "medium" | "extra-high";
        /** TimelineResult */
        TimelineResult: {
            /** Anchor Candidate Id */
            anchor_candidate_id: string;
            /** Break Even Months */
            break_even_months: [
                string,
                number | null
            ][];
            /** Hybrid Api Model Id */
            hybrid_api_model_id: string;
            /** Include Resale */
            include_resale: boolean;
            /** Points */
            points: components["schemas"]["MonthlyTcoPoint"][];
            /** Rental Id */
            rental_id: string;
            single_stream_break_even_years?: components["schemas"]["Metric"] | null;
        };
        /**
         * TokenQuantiles
         * @description Descriptive token counts; input/output scope is identified by the parent field.
         */
        TokenQuantiles: {
            /** P50 */
            p50?: number | null;
            /** P90 */
            p90?: number | null;
            /** P99 */
            p99?: number | null;
        };
        /**
         * UseCaseId
         * @enum {string}
         */
        UseCaseId: "writing-email" | "summarisation-rag" | "coding-assistant" | "agentic-coding";
        /** ValueOrigin */
        ValueOrigin: {
            /**
             * Origin
             * @enum {string}
             */
            origin: "measured" | "formula";
            /** Source Ids */
            source_ids: string[];
        };
        /**
         * WorkScheduleMode
         * @enum {string}
         */
        WorkScheduleMode: "interactive-workday" | "unattended-background-loop";
        /** WorkloadProfile */
        WorkloadProfile: {
            /**
             * Active Hours Per Month
             * @default 176
             */
            active_hours_per_month: number;
            /**
             * Active Users
             * @description Employee seats, not peak requests
             * @default 25
             */
            active_users: number;
            arrival?: components["schemas"]["ArrivalPattern"];
            /**
             * Avg Input Tokens
             * @default 15000
             */
            avg_input_tokens: number;
            /**
             * Avg Output Tokens
             * @default 1500
             */
            avg_output_tokens: number;
            /**
             * Batch Api Eligible Ratio
             * @default 0.2
             */
            batch_api_eligible_ratio: number;
            /**
             * Concurrent Agent Instances
             * @description Retained sessions, fleet-wide
             * @default 8
             */
            concurrent_agent_instances: number;
            /**
             * Context Length P50
             * @default 32000
             */
            context_length_p50: number;
            /**
             * Context Length P90
             * @default 128000
             */
            context_length_p90: number;
            /**
             * Context Length P99
             * @default 250000
             */
            context_length_p99: number;
            /** Custom Scaffolding Tokens */
            custom_scaffolding_tokens?: number | null;
            /**
             * Daily Requests Per User
             * @default 40
             */
            daily_requests_per_user: number;
            /** @default litellm-python */
            gateway_type: components["schemas"]["GatewayType"];
            /** @default claude-code */
            harness_type: components["schemas"]["HarnessType"];
            /**
             * Has Verification Agent Layer
             * @default false
             */
            has_verification_agent_layer: boolean;
            input_token_quantiles?: components["schemas"]["TokenQuantiles"] | null;
            /**
             * Max Acceptable Ttft Seconds
             * @default 15
             */
            max_acceptable_ttft_seconds: number | null;
            /**
             * Mcp Code Mode Pruning
             * @default false
             */
            mcp_code_mode_pruning: boolean;
            /**
             * Mega Session Ratio
             * @default 0.35
             */
            mega_session_ratio: number;
            /**
             * Min Acceptable Tps
             * @default 20
             */
            min_acceptable_tps: number | null;
            /**
             * Occupied Prompt Tokens
             * @description Effective occupied prompt including scaffolding; None uses t_in_hat
             */
            occupied_prompt_tokens?: number | null;
            output_token_quantiles?: components["schemas"]["TokenQuantiles"] | null;
            /**
             * Peak Concurrent Requests
             * @default 5
             */
            peak_concurrent_requests: number;
            /**
             * Prompt Cache Hit Rate
             * @default 0.5
             */
            prompt_cache_hit_rate: number;
            /**
             * Reasoning Token Multiplier
             * @default 2.5
             */
            reasoning_token_multiplier: number;
            /** Retained Active Overlap */
            retained_active_overlap?: number | null;
            /**
             * Retained Sessions Scope
             * @default fleet-wide
             * @constant
             */
            retained_sessions_scope: "fleet-wide";
            /** @default medium */
            thinking_effort_preset: components["schemas"]["ThinkingEffortPreset"];
            /**
             * Ttft Statistic
             * @default unspecified
             * @enum {string}
             */
            ttft_statistic: "unspecified" | "p50" | "p95" | "p99";
            /** @default interactive-workday */
            work_schedule_mode: components["schemas"]["WorkScheduleMode"];
            /**
             * Working Days Per Month
             * @default 22
             */
            working_days_per_month: number;
        };
        /** WorkloadResult */
        WorkloadResult: {
            /** Kappa Mega */
            kappa_mega: number;
            /** Monthly Output Demand */
            monthly_output_demand: number;
            /** Monthly Requests */
            monthly_requests: number;
            /** Monthly Tokens */
            monthly_tokens: number;
            /** Nu Verify */
            nu_verify: number;
            /** Out Think */
            out_think: number;
            /** S Effective */
            s_effective: number;
            /** T In Hat */
            t_in_hat: number;
            /** T Out Hat */
            t_out_hat: number;
            /** Tau */
            tau: number;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    audit_api_v1_audit_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AuditRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuditResult"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    catalog_api_v1_catalog_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CatalogOverview"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    evaluate_api_v1_evaluate_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ScenarioRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ScenarioResult-Output"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    export_csv_api_v1_export_csv_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ExportRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    export_json_api_v1_export_json_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ExportRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    fleet_api_v1_fleet_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FleetPlanRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FleetPlanResult"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    health_api_v1_health_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Health"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    options_api_v1_options_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SimulationOptions"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    recommend_api_v1_recommend_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RecommendRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Recommendation-Output"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    default_scenario_api_v1_scenario_default_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Scenario"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    validate_scenario_api_v1_scenario_validate_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Scenario"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Scenario"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    size_api_v1_size_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SizeRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SizeResult"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    tco_api_v1_tco_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TcoRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TcoResponse"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    default_workload_api_v1_workloads_default_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkloadProfile"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
}
