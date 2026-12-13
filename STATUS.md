# Verktygsstatus

82 interaktiva sidor för fiktiva övningsfall. Ingen är oberoende medicinskt granskad. Kryss betyder implementerad beräkning eller skala. Det innebär varken kliniskt godkännande eller att alla önskade fördjupningar finns.

226 rader i önskelistan. 66 implementerade, 14 delvis täckta, 146 återstår. TIMI-raden omfattar två verktyg. Strokerisk förekommer i två specialiteter och vissa blodgasdelar delar sida.

## Alla implementerade sidor

| Verktyg | Specialitet | Typ | Teknisk källa |
|---|---|---|---|
| [A–a-gradient](https://subojhan8-rgb.github.io/MedCalc/#/aa-gradient) | Lungmedicin | Beräkning | [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L5325) |
| [Absolut GFR](https://subojhan8-rgb.github.io/MedCalc/#/absolut-gfr) | Njurmedicin | Beräkning | [egfr 2.0.0 · CRAN](https://github.com/cran/egfr/blob/2.0.0/R/helpers.R), [clinPK 0.13.0 · CRAN](https://github.com/cran/clinPK/blob/0.13.0/R/relative2absolute.R) |
| [Adrogué–Madias](https://subojhan8-rgb.github.io/MedCalc/#/adrogue) | Njurmedicin | Beräkning | [Heval · 539b7e8 · teknisk jämförelse](https://github.com/radioxoma/heval/blob/539b7e8fb13bac5f64ae7bd550fc85d21d2a55d4/heval/human.py) |
| [Albumin/kreatinin-kvot](https://subojhan8-rgb.github.io/MedCalc/#/uacr) | Njurmedicin | Beräkning | [nephro 1.5 · CRAN](https://github.com/cran/nephro/blob/1.5/R/nephro.R) |
| [Albuminkorrigerat anjongap](https://subojhan8-rgb.github.io/MedCalc/#/anjongap-albumin) | Blodgas | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/albumin_corrected_anion.py) |
| [Anjongap](https://subojhan8-rgb.github.io/MedCalc/#/anjongap) | Blodgas | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/anion_gap.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L4188) |
| [APACHE II](https://subojhan8-rgb.github.io/MedCalc/#/apache-ii) | Akutmedicin | Bedömningsskala | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/apache_ii.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L4942) |
| [Apgar Score](https://subojhan8-rgb.github.io/MedCalc/#/apgar) | Obstetrik | Bedömningsskala | [Caliper · teknisk jämförelse · cff87f5](https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/apgar.rs) |
| [APRI](https://subojhan8-rgb.github.io/MedCalc/#/apri) | Gastroenterologi | Beräkning | [transplantr 0.2.0 · CRAN](https://github.com/cran/transplantr/blob/0.2.0/R/liver.R) |
| [ARISCAT](https://subojhan8-rgb.github.io/MedCalc/#/ariscat) | Kirurgi | Riskmodell | [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L3516) |
| [Arteriell blodgastolkning](https://subojhan8-rgb.github.io/MedCalc/#/blodgas) | Blodgas | Algoritm | [Heval · 539b7e8 · teknisk jämförelse](https://github.com/radioxoma/heval/blob/539b7e8fb13bac5f64ae7bd550fc85d21d2a55d4/heval/abg.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L5369) |
| [AVPU](https://subojhan8-rgb.github.io/MedCalc/#/avpu) | Akutmedicin | Klassifikation | [Caliper · teknisk jämförelse · cff87f5](https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/mews.rs) |
| [Beräknad plasmaosmolalitet](https://subojhan8-rgb.github.io/MedCalc/#/osmolalitet) | Njurmedicin | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/sOsm.py) |
| [Beräknat förlossningsdatum](https://subojhan8-rgb.github.io/MedCalc/#/bf) | Obstetrik | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/estimated_due_date.py) |
| [BMI](https://subojhan8-rgb.github.io/MedCalc/#/bmi) | Endokrinologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/bmi_calculator.py), [clinPK 0.13.0 · CRAN](https://github.com/cran/clinPK/blob/0.13.0/R/calc_bmi.R) |
| [BMR · Mifflin–St Jeor](https://subojhan8-rgb.github.io/MedCalc/#/bmr) | Geriatrik | Beräkning | [Heval · 539b7e8 · teknisk jämförelse](https://github.com/radioxoma/heval/blob/539b7e8fb13bac5f64ae7bd550fc85d21d2a55d4/heval/human.py) |
| [BSA](https://subojhan8-rgb.github.io/MedCalc/#/bsa) | Endokrinologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/bsa_calculator.py) |
| [CDAI vid RA](https://subojhan8-rgb.github.io/MedCalc/#/cdai-ra) | Reumatologi | Beräkning | [Morton och Nijjar · rheumtools · e5d3fc3](https://github.com/fragla/rheumtools/blob/e5d3fc3a7d60ac50e7d9c3a0abbb6420fa697800/R/cdai.R) |
| [CHA₂DS₂-VASc](https://subojhan8-rgb.github.io/MedCalc/#/cha2ds2-vasc) | Kardiologi | Riskmodell | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/cha2ds2_vasc_score.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L1174) |
| [Child–Pugh](https://subojhan8-rgb.github.io/MedCalc/#/child-pugh) | Gastroenterologi | Klassifikation | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/child_pugh_score.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L2180), [Caliper · teknisk jämförelse · cff87f5](https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/child_pugh.rs) |
| [Cockcroft–Gault](https://subojhan8-rgb.github.io/MedCalc/#/cockcroft-gault) | Njurmedicin | Beräkning | [nephro 1.5 · CRAN](https://github.com/cran/nephro/blob/1.5/R/nephro.R) |
| [CRB-65](https://subojhan8-rgb.github.io/MedCalc/#/crb-65) | Lungmedicin | Riskmodell | [Caliper · teknisk jämförelse · cff87f5](https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/crb_65.rs) |
| [CURB-65](https://subojhan8-rgb.github.io/MedCalc/#/curb-65) | Lungmedicin | Riskmodell | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/curb_65.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L3211), [Caliper · teknisk jämförelse · cff87f5](https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/curb_65.rs) |
| [DAS28-CRP](https://subojhan8-rgb.github.io/MedCalc/#/das28-crp) | Reumatologi | Beräkning | [Morton och Nijjar · rheumtools · e5d3fc3](https://github.com/fragla/rheumtools/blob/e5d3fc3a7d60ac50e7d9c3a0abbb6420fa697800/R/das.R) |
| [DAS28-SR](https://subojhan8-rgb.github.io/MedCalc/#/das28-sr) | Reumatologi | Beräkning | [Morton och Nijjar · rheumtools · e5d3fc3](https://github.com/fragla/rheumtools/blob/e5d3fc3a7d60ac50e7d9c3a0abbb6420fa697800/R/das.R) |
| [Delta Gap](https://subojhan8-rgb.github.io/MedCalc/#/delta-gap) | Blodgas | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/delta_gap.py) |
| [Delta Ratio](https://subojhan8-rgb.github.io/MedCalc/#/delta-ratio) | Blodgas | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/delta_ratio.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L5269) |
| [EDACS](https://subojhan8-rgb.github.io/MedCalc/#/edacs) | Kardiologi | Riskmodell | [RiskScorescvd 0.2.0 · CRAN](https://github.com/cran/RiskScorescvd/blob/0.2.0/R/03_EDACS_func.R) |
| [Effektiv osmolalitet](https://subojhan8-rgb.github.io/MedCalc/#/tonicitet) | Endokrinologi | Beräkning | [Heval · 539b7e8 · teknisk jämförelse](https://github.com/radioxoma/heval/blob/539b7e8fb13bac5f64ae7bd550fc85d21d2a55d4/heval/abg.py) |
| [eGFR · Kreatinin och cystatin C](https://subojhan8-rgb.github.io/MedCalc/#/ckd-epi-kombinerad) | Njurmedicin | Beräkning | [egfr 2.0.0 · CRAN](https://github.com/cran/egfr/blob/2.0.0/R/ckd-epi.R), [nephro 1.5 · CRAN](https://github.com/cran/nephro/blob/1.5/R/nephro.R) |
| [eGFR (CKD-EPI)](https://subojhan8-rgb.github.io/MedCalc/#/ckd-epi) | Njurmedicin | Beräkning | [nephro 1.5 · CRAN](https://github.com/cran/nephro/blob/1.5/R/nephro.R), [clinPK 0.13.0 · CRAN](https://github.com/cran/clinPK/blob/0.13.0/R/calc_egfr.R), [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/ckd-epi_2021_creatinine.py) |
| [FENa](https://subojhan8-rgb.github.io/MedCalc/#/fena) | Njurmedicin | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/compute_fena.py) |
| [FeverPAIN](https://subojhan8-rgb.github.io/MedCalc/#/feverpain) | Infektionsmedicin | Screening | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/feverpain.py) |
| [FIB-4](https://subojhan8-rgb.github.io/MedCalc/#/fib-4) | Gastroenterologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/fibrosis_4.py) |
| [Fritt vattenunderskott](https://subojhan8-rgb.github.io/MedCalc/#/vatten) | Njurmedicin | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/free_water_deficit.py) |
| [Glasgow Coma Scale](https://subojhan8-rgb.github.io/MedCalc/#/gcs) | Akutmedicin | Bedömningsskala | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/glasgow_coma_score.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L2705) |
| [Glasgow–Blatchford](https://subojhan8-rgb.github.io/MedCalc/#/gbs) | Gastroenterologi | Riskmodell | [Caliper · teknisk jämförelse · cff87f5](https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/glasgow_blatchford.rs), [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/glasgow_bleeding_score.py) |
| [GRACE Score](https://subojhan8-rgb.github.io/MedCalc/#/grace) | Kardiologi | Riskmodell | [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L4714) |
| [Graviditetslängd](https://subojhan8-rgb.github.io/MedCalc/#/graviditetslangd) | Obstetrik | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/estimated_gestational_age.py) |
| [HAS-BLED](https://subojhan8-rgb.github.io/MedCalc/#/has-bled) | Kardiologi | Riskmodell | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/has_bled_score.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L2590), [Caliper · teknisk jämförelse · cff87f5](https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/has_bled.rs) |
| [HEART Score](https://subojhan8-rgb.github.io/MedCalc/#/heart) | Kardiologi | Riskmodell | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/heart_score.py), [RiskScorescvd 0.2.0 · CRAN](https://github.com/cran/RiskScorescvd/blob/0.2.0/R/01_HEART_func.R) |
| [Holliday–Segar](https://subojhan8-rgb.github.io/MedCalc/#/holliday-segar) | Pediatrik | Beräkning | [Heval · 539b7e8 · teknisk jämförelse](https://github.com/radioxoma/heval/blob/539b7e8fb13bac5f64ae7bd550fc85d21d2a55d4/heval/human.py) |
| [HOMA-IR](https://subojhan8-rgb.github.io/MedCalc/#/homa-ir) | Endokrinologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/homa_ir.py) |
| [Ideal kroppsvikt](https://subojhan8-rgb.github.io/MedCalc/#/ibw) | Endokrinologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/ideal_body_weight.py) |
| [Justerad kroppsvikt](https://subojhan8-rgb.github.io/MedCalc/#/abw) | Endokrinologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/adjusted_body_weight.py), [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/ideal_body_weight.py) |
| [KDIGO · Akut njurskada](https://subojhan8-rgb.github.io/MedCalc/#/kdigo-aki) | Njurmedicin | Diagnostiska kriterier | [MIT-LCP · MIMIC-IV · e3e0310](https://github.com/MIT-LCP/mimic-code/blob/e3e0310d9ad49dfba7947f630a55e4c7fdfa68f2/mimic-iv/concepts/organfailure/kdigo_stages.sql), [clinPK 0.13.0 · CRAN](https://github.com/cran/clinPK/blob/0.13.0/R/calc_aki_stage.R) |
| [Killip-klassifikation](https://subojhan8-rgb.github.io/MedCalc/#/killip) | Kardiologi | Klassifikation | [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L4714) |
| [Korrigerat kalcium](https://subojhan8-rgb.github.io/MedCalc/#/kalcium) | Njurmedicin | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/calcium_correction.py) |
| [Korrigerat natrium](https://subojhan8-rgb.github.io/MedCalc/#/natrium) | Njurmedicin | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/sodium_correction_hyperglycemia.py) |
| [Kronisk njursjukdom · G-stadium](https://subojhan8-rgb.github.io/MedCalc/#/ckd) | Njurmedicin | Klassifikation | [egfr 2.0.0 · CRAN](https://github.com/cran/egfr/blob/2.0.0/R/helpers.R), [epocakir · KDIGO 2012](https://github.com/alwinw/epocakir/blob/45377a58e1b05ed84734262eee1b3219d408dfab/R/ckd.R#L621) |
| [Lund–Malmö reviderad](https://subojhan8-rgb.github.io/MedCalc/#/lund-malmo) | Njurmedicin | Beräkning | [clinPK 0.13.0 · CRAN](https://github.com/cran/clinPK/blob/0.13.0/R/calc_egfr.R) |
| [MAP](https://subojhan8-rgb.github.io/MedCalc/#/map) | Kardiologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/mean_arterial_pressure.py), [Heval · 539b7e8 · teknisk jämförelse](https://github.com/radioxoma/heval/blob/539b7e8fb13bac5f64ae7bd550fc85d21d2a55d4/heval/human.py) |
| [McIsaac Score](https://subojhan8-rgb.github.io/MedCalc/#/mcisaac) | Infektionsmedicin | Screening | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/centor_score.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L2651) |
| [MELD](https://subojhan8-rgb.github.io/MedCalc/#/meld) | Gastroenterologi | Beräkning | [transplantr 0.2.0 · CRAN](https://github.com/cran/transplantr/blob/0.2.0/R/liver.R), [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/meldna.py) |
| [MELD 3.0](https://subojhan8-rgb.github.io/MedCalc/#/meld-3) | Gastroenterologi | Beräkning | [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L3261) |
| [MELD-Na](https://subojhan8-rgb.github.io/MedCalc/#/meld-na) | Gastroenterologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/meldna.py) |
| [Metabol kompensation](https://subojhan8-rgb.github.io/MedCalc/#/metabol-kompensation) | Blodgas | Algoritm | [Heval · 539b7e8 · teknisk jämförelse](https://github.com/radioxoma/heval/blob/539b7e8fb13bac5f64ae7bd550fc85d21d2a55d4/heval/abg.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L5369) |
| [MEWS](https://subojhan8-rgb.github.io/MedCalc/#/mews) | Akutmedicin | Screening | [Caliper · teknisk jämförelse · cff87f5](https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/mews.rs) |
| [Padua Prediction Score](https://subojhan8-rgb.github.io/MedCalc/#/padua) | Hematologi | Riskmodell | [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L4294), [Caliper · teknisk jämförelse · cff87f5](https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/padua_vte.rs) |
| [PaO₂/FiO₂-kvot](https://subojhan8-rgb.github.io/MedCalc/#/pf-kvot) | Lungmedicin | Beräkning | [Heval · 539b7e8 · teknisk jämförelse](https://github.com/radioxoma/heval/blob/539b7e8fb13bac5f64ae7bd550fc85d21d2a55d4/heval/abg.py), [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/sofa.py) |
| [PERC](https://subojhan8-rgb.github.io/MedCalc/#/perc) | Lungmedicin | Screening | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/perc_rule.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L3097) |
| [PEWS · Brighton](https://subojhan8-rgb.github.io/MedCalc/#/pews) | Pediatrik | Bedömningsskala | [Caliper · teknisk jämförelse · cff87f5](https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/pews.rs) |
| [Protein/kreatinin-kvot](https://subojhan8-rgb.github.io/MedCalc/#/upcr) | Njurmedicin | Beräkning | [nephro 1.5 · CRAN](https://github.com/cran/nephro/blob/1.5/R/nephro.R) |
| [PSI](https://subojhan8-rgb.github.io/MedCalc/#/psi) | Lungmedicin | Riskmodell | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/psi_score.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L4042) |
| [qSOFA](https://subojhan8-rgb.github.io/MedCalc/#/qsofa) | Akutmedicin | Screening | [SepsisScores · SOFAs](https://github.com/michaelwoodworth/SepsisScores/blob/5588161bec5f5e3a2e0a042d5b04151a22fab583/R/SOFAs.R#L109), [Caliper · teknisk jämförelse · cff87f5](https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/qsofa.rs) |
| [QTc enligt Bazett](https://subojhan8-rgb.github.io/MedCalc/#/qtc-bazett) | Kardiologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/qt_calculator_bazett.py) |
| [QTc enligt Framingham](https://subojhan8-rgb.github.io/MedCalc/#/qtc-framingham) | Kardiologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/qt_calculator_framingham.py) |
| [QTc enligt Fridericia](https://subojhan8-rgb.github.io/MedCalc/#/qtc-fridericia) | Kardiologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/qt_calculator_fredericia.py) |
| [QTc enligt Hodges](https://subojhan8-rgb.github.io/MedCalc/#/qtc-hodges) | Kardiologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/qt_calculator_hodges.py) |
| [QTc enligt Rautaharju](https://subojhan8-rgb.github.io/MedCalc/#/qtc-rautaharju) | Kardiologi | Beräkning | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/qt_calculator_rautaharju.py) |
| [Revised Cardiac Risk Index](https://subojhan8-rgb.github.io/MedCalc/#/rcri) | Kirurgi | Riskmodell | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/cardiac_risk_index.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L2079) |
| [Schwartz-formeln](https://subojhan8-rgb.github.io/MedCalc/#/schwartz) | Pediatrik | Beräkning | [nephro 1.5 · CRAN](https://github.com/cran/nephro/blob/1.5/R/nephro.R), [clinPK 0.13.0 · CRAN](https://github.com/cran/clinPK/blob/0.13.0/R/calc_egfr.R) |
| [SDAI](https://subojhan8-rgb.github.io/MedCalc/#/sdai) | Reumatologi | Beräkning | [Morton och Nijjar · rheumtools · e5d3fc3](https://github.com/fragla/rheumtools/blob/e5d3fc3a7d60ac50e7d9c3a0abbb6420fa697800/R/sdai.R) |
| [Sepsis-3](https://subojhan8-rgb.github.io/MedCalc/#/sepsis-3) | Akutmedicin | Diagnostiska kriterier | [MIT-LCP · MIMIC-IV · e3e0310](https://github.com/MIT-LCP/mimic-code/blob/e3e0310d9ad49dfba7947f630a55e4c7fdfa68f2/mimic-iv/concepts/sepsis/sepsis3.sql) |
| [SIRS](https://subojhan8-rgb.github.io/MedCalc/#/sirs) | Akutmedicin | Screening | [MIT-LCP · MIMIC-IV · e3e0310](https://github.com/MIT-LCP/mimic-code/blob/e3e0310d9ad49dfba7947f630a55e4c7fdfa68f2/mimic-iv/concepts/score/sirs.sql), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L3595) |
| [SOFA](https://subojhan8-rgb.github.io/MedCalc/#/sofa) | Akutmedicin | Bedömningsskala | [MIT-LCP · MIMIC-IV · e3e0310](https://github.com/MIT-LCP/mimic-code/blob/e3e0310d9ad49dfba7947f630a55e4c7fdfa68f2/mimic-iv/concepts/score/sofa.sql), [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/sofa.py) |
| [TIMI · NSTEMI](https://subojhan8-rgb.github.io/MedCalc/#/timi-nstemi) | Kardiologi | Riskmodell | [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L5214), [RiskScorescvd 0.2.0 · CRAN](https://github.com/cran/RiskScorescvd/blob/0.2.0/R/07_TIMIUAN_func.R) |
| [TIMI · STEMI](https://subojhan8-rgb.github.io/MedCalc/#/timi-stemi) | Kardiologi | Riskmodell | [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L5152) |
| [Wells · DVT](https://subojhan8-rgb.github.io/MedCalc/#/wells-dvt) | Lungmedicin | Riskmodell | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/wells_criteria_dvt.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L4423) |
| [Wells · Lungemboli](https://subojhan8-rgb.github.io/MedCalc/#/wells-le) | Lungmedicin | Riskmodell | [MedCalc-Bench Verified · 8015921](https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/wells_criteria_pe.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L1601) |
| [Westley Croup Score](https://subojhan8-rgb.github.io/MedCalc/#/westley) | Pediatrik | Bedömningsskala | [Caliper · teknisk jämförelse · cff87f5](https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/westley_croup.rs) |
| [Winters formel](https://subojhan8-rgb.github.io/MedCalc/#/winter) | Blodgas | Algoritm | [Heval · 539b7e8 · teknisk jämförelse](https://github.com/radioxoma/heval/blob/539b7e8fb13bac5f64ae7bd550fc85d21d2a55d4/heval/abg.py), [VitalDB · teknisk jämförelse · bed17b9](https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L5369) |

## Tillkommande verktyg

[Absolut GFR](https://subojhan8-rgb.github.io/MedCalc/#/absolut-gfr), [ARISCAT](https://subojhan8-rgb.github.io/MedCalc/#/ariscat), [CDAI vid RA](https://subojhan8-rgb.github.io/MedCalc/#/cdai-ra), [eGFR · Kreatinin och cystatin C](https://subojhan8-rgb.github.io/MedCalc/#/ckd-epi-kombinerad), [QTc enligt Hodges](https://subojhan8-rgb.github.io/MedCalc/#/qtc-hodges), [QTc enligt Rautaharju](https://subojhan8-rgb.github.io/MedCalc/#/qtc-rautaharju), [SDAI](https://subojhan8-rgb.github.io/MedCalc/#/sdai)

## Kardiologi

- [x] CHA₂DS₂-VASc — [CHA₂DS₂-VASc](https://subojhan8-rgb.github.io/MedCalc/#/cha2ds2-vasc)
- [ ] CHA₂DS₂-VA — Källkontroll, rättighetsbedömning och implementation återstår
- [x] HAS-BLED — [HAS-BLED](https://subojhan8-rgb.github.io/MedCalc/#/has-bled)
- [x] HEART Score — [HEART Score](https://subojhan8-rgb.github.io/MedCalc/#/heart)
- [ ] EDACS — Delvis. Poängdelen, ej fullständigt protokoll. [EDACS](https://subojhan8-rgb.github.io/MedCalc/#/edacs)
- [x] TIMI Risk Score för NSTEMI och STEMI — [TIMI · STEMI](https://subojhan8-rgb.github.io/MedCalc/#/timi-stemi) och [TIMI · NSTEMI](https://subojhan8-rgb.github.io/MedCalc/#/timi-nstemi)
- [x] GRACE Score — [GRACE Score](https://subojhan8-rgb.github.io/MedCalc/#/grace)
- [x] Killip-klassifikation — [Killip-klassifikation](https://subojhan8-rgb.github.io/MedCalc/#/killip)
- [ ] NYHA-klassifikation — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Canadian Cardiovascular Society (CCS) — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Duke-kriterier för endokardit — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] HFA-PEFF — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] H₂FPEF — Källkontroll, rättighetsbedömning och implementation återstår
- [x] QTc enligt Bazett — [QTc enligt Bazett](https://subojhan8-rgb.github.io/MedCalc/#/qtc-bazett)
- [x] QTc enligt Fridericia — [QTc enligt Fridericia](https://subojhan8-rgb.github.io/MedCalc/#/qtc-fridericia)
- [x] QTc enligt Framingham — [QTc enligt Framingham](https://subojhan8-rgb.github.io/MedCalc/#/qtc-framingham)
- [x] MAP – medelartärtryck — [MAP](https://subojhan8-rgb.github.io/MedCalc/#/map)
- [ ] Shock Index — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] SCORE2 — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] SCORE2-OP — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för akut perikardit — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Sgarbossa-kriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Modifierade Sgarbossa-kriterier — Källkontroll, rättighetsbedömning och implementation återstår

## Lungmedicin och tromboembolism

- [x] CURB-65 — [CURB-65](https://subojhan8-rgb.github.io/MedCalc/#/curb-65)
- [x] CRB-65 — [CRB-65](https://subojhan8-rgb.github.io/MedCalc/#/crb-65)
- [ ] DS-CRB65 — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Pneumonia Severity Index (PSI) — Delvis. Numerisk del, klass I-urval saknas. [PSI](https://subojhan8-rgb.github.io/MedCalc/#/psi)
- [x] Wells Score för lungemboli — [Wells · Lungemboli](https://subojhan8-rgb.github.io/MedCalc/#/wells-le)
- [x] Wells Score för DVT — [Wells · DVT](https://subojhan8-rgb.github.io/MedCalc/#/wells-dvt)
- [ ] Revised Geneva Score — Källkontroll, rättighetsbedömning och implementation återstår
- [x] PERC Rule — [PERC](https://subojhan8-rgb.github.io/MedCalc/#/perc)
- [ ] YEARS-algoritmen — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] PESI — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] sPESI — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Åldersjusterad D-dimer — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] BODE Index — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] GOLD-klassifikation — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] mMRC — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Light's kriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [x] A–a-gradient — [A–a-gradient](https://subojhan8-rgb.github.io/MedCalc/#/aa-gradient)
- [x] PaO₂/FiO₂-kvot — [PaO₂/FiO₂-kvot](https://subojhan8-rgb.github.io/MedCalc/#/pf-kvot)
- [ ] ROX Index — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Berlin-kriterier för ARDS — Källkontroll, rättighetsbedömning och implementation återstår

## Akutmedicin och intensivvård

- [ ] NEWS2 — Rättighets- och källkontroll återstår
- [x] SOFA — [SOFA](https://subojhan8-rgb.github.io/MedCalc/#/sofa)
- [x] qSOFA — [qSOFA](https://subojhan8-rgb.github.io/MedCalc/#/qsofa)
- [x] SIRS — [SIRS](https://subojhan8-rgb.github.io/MedCalc/#/sirs)
- [x] Sepsis-3 — [Sepsis-3](https://subojhan8-rgb.github.io/MedCalc/#/sepsis-3)
- [x] APACHE II — [APACHE II](https://subojhan8-rgb.github.io/MedCalc/#/apache-ii)
- [x] Glasgow Coma Scale — [Glasgow Coma Scale](https://subojhan8-rgb.github.io/MedCalc/#/gcs)
- [ ] RLS-85 — Källkontroll, rättighetsbedömning och implementation återstår
- [x] AVPU — [AVPU](https://subojhan8-rgb.github.io/MedCalc/#/avpu)
- [x] MEWS — [MEWS](https://subojhan8-rgb.github.io/MedCalc/#/mews)
- [ ] ABCDE-bedömning — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Anaphylaxikriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för septisk chock — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för DIC — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] FOUR Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Revised Trauma Score — Källkontroll, rättighetsbedömning och implementation återstår

## Gastroenterologi och hepatologi

- [x] Child-Pugh — [Child–Pugh](https://subojhan8-rgb.github.io/MedCalc/#/child-pugh)
- [x] MELD — [MELD](https://subojhan8-rgb.github.io/MedCalc/#/meld)
- [x] MELD-Na — [MELD-Na](https://subojhan8-rgb.github.io/MedCalc/#/meld-na)
- [x] MELD 3.0 — [MELD 3.0](https://subojhan8-rgb.github.io/MedCalc/#/meld-3)
- [ ] Maddrey's Discriminant Function — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Lille Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Glasgow Alcoholic Hepatitis Score — Källkontroll, rättighetsbedömning och implementation återstår
- [x] FIB-4 — [FIB-4](https://subojhan8-rgb.github.io/MedCalc/#/fib-4)
- [x] APRI Score — [APRI](https://subojhan8-rgb.github.io/MedCalc/#/apri)
- [ ] SAAG — Källkontroll, rättighetsbedömning och implementation återstår
- [x] Glasgow-Blatchford Score — [Glasgow–Blatchford](https://subojhan8-rgb.github.io/MedCalc/#/gbs)
- [ ] Rockall Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] AIMS65 — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Oakland Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] BISAP — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Ranson-kriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Glasgow-Imrie Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Revised Atlanta Classification — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Tokyo Guidelines för kolangit — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Tokyo Guidelines för kolecystit — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Mayo Score vid ulcerös kolit — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Truelove and Witts — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Harvey-Bradshaw Index — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Crohn's Disease Activity Index — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] West Haven-kriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för spontan bakteriell peritonit — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för hepatorenalt syndrom — Källkontroll, rättighetsbedömning och implementation återstår

## Njurmedicin och elektrolyter

- [x] eGFR enligt CKD-EPI — [eGFR (CKD-EPI)](https://subojhan8-rgb.github.io/MedCalc/#/ckd-epi)
- [x] Lund–Malmö reviderad — [Lund–Malmö reviderad](https://subojhan8-rgb.github.io/MedCalc/#/lund-malmo)
- [x] Cockcroft-Gault — [Cockcroft–Gault](https://subojhan8-rgb.github.io/MedCalc/#/cockcroft-gault)
- [ ] Kreatininclearance — Källkontroll, rättighetsbedömning och implementation återstår
- [x] KDIGO-kriterier för akut njurskada — [KDIGO · Akut njurskada](https://subojhan8-rgb.github.io/MedCalc/#/kdigo-aki)
- [ ] Stadieindelning av kronisk njursjukdom — Delvis. G-stadium. Fullständig CGA-bedömning återstår. [Kronisk njursjukdom · G-stadium](https://subojhan8-rgb.github.io/MedCalc/#/ckd)
- [x] FENa — [FENa](https://subojhan8-rgb.github.io/MedCalc/#/fena)
- [ ] FEUrea — Källkontroll, rättighetsbedömning och implementation återstår
- [x] Anjongap — [Anjongap](https://subojhan8-rgb.github.io/MedCalc/#/anjongap)
- [x] Albuminkorrigerat anjongap — [Albuminkorrigerat anjongap](https://subojhan8-rgb.github.io/MedCalc/#/anjongap-albumin)
- [x] Korrigerat natrium vid hyperglykemi — [Korrigerat natrium](https://subojhan8-rgb.github.io/MedCalc/#/natrium)
- [x] Beräknad plasmaosmolalitet — [Beräknad plasmaosmolalitet](https://subojhan8-rgb.github.io/MedCalc/#/osmolalitet)
- [ ] Osmolalitetsgap — Källkontroll, rättighetsbedömning och implementation återstår
- [x] Fritt vattenunderskott — [Fritt vattenunderskott](https://subojhan8-rgb.github.io/MedCalc/#/vatten)
- [x] Adrogué–Madias-formeln — [Adrogué–Madias](https://subojhan8-rgb.github.io/MedCalc/#/adrogue)
- [x] Korrigerat kalcium — [Korrigerat kalcium](https://subojhan8-rgb.github.io/MedCalc/#/kalcium)
- [ ] Proteinuri- och albuminuriklassifikation — Delvis. Kvoterna beräknas. Klassifikation återstår. [Albumin/kreatinin-kvot](https://subojhan8-rgb.github.io/MedCalc/#/uacr) och [Protein/kreatinin-kvot](https://subojhan8-rgb.github.io/MedCalc/#/upcr)

## Blodgas och syra–bas

- [ ] Interaktiv arteriell blodgastolkning — Delvis. Del av stegvis tolkning, inga separata diagnossidor. [Arteriell blodgastolkning](https://subojhan8-rgb.github.io/MedCalc/#/blodgas)
- [ ] Metabol acidos — Delvis. Del av stegvis tolkning, inga separata diagnossidor. [Arteriell blodgastolkning](https://subojhan8-rgb.github.io/MedCalc/#/blodgas)
- [ ] Metabol alkalos — Delvis. Del av stegvis tolkning, inga separata diagnossidor. [Arteriell blodgastolkning](https://subojhan8-rgb.github.io/MedCalc/#/blodgas)
- [ ] Respiratorisk acidos — Delvis. Del av stegvis tolkning, inga separata diagnossidor. [Arteriell blodgastolkning](https://subojhan8-rgb.github.io/MedCalc/#/blodgas)
- [ ] Respiratorisk alkalos — Delvis. Del av stegvis tolkning, inga separata diagnossidor. [Arteriell blodgastolkning](https://subojhan8-rgb.github.io/MedCalc/#/blodgas)
- [x] Winter's formel — [Winters formel](https://subojhan8-rgb.github.io/MedCalc/#/winter)
- [ ] Förväntad respiratorisk kompensation — Delvis. Del av stegvis tolkning, inga separata diagnossidor. [Arteriell blodgastolkning](https://subojhan8-rgb.github.io/MedCalc/#/blodgas)
- [x] Förväntad metabol kompensation — [Metabol kompensation](https://subojhan8-rgb.github.io/MedCalc/#/metabol-kompensation)
- [x] Delta Gap — [Delta Gap](https://subojhan8-rgb.github.io/MedCalc/#/delta-gap)
- [x] Delta Ratio — [Delta Ratio](https://subojhan8-rgb.github.io/MedCalc/#/delta-ratio)
- [ ] Blandade syra–basrubbningar — Delvis. Del av stegvis tolkning, inga separata diagnossidor. [Arteriell blodgastolkning](https://subojhan8-rgb.github.io/MedCalc/#/blodgas)

## Endokrinologi och diabetes

- [ ] Diagnostiska kriterier för diabetes — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] DKA-kriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] HHS-kriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Effektiv osmolalitet — Delvis. Beräknad osmolaritet som approximation. [Effektiv osmolalitet](https://subojhan8-rgb.github.io/MedCalc/#/tonicitet)
- [ ] HbA1c-konvertering — Källkontroll, rättighetsbedömning och implementation återstår
- [x] HOMA-IR — [HOMA-IR](https://subojhan8-rgb.github.io/MedCalc/#/homa-ir)
- [x] BMI — [BMI](https://subojhan8-rgb.github.io/MedCalc/#/bmi)
- [x] Ideal kroppsvikt — [Ideal kroppsvikt](https://subojhan8-rgb.github.io/MedCalc/#/ibw)
- [x] Justerad kroppsvikt — [Justerad kroppsvikt](https://subojhan8-rgb.github.io/MedCalc/#/abw)
- [x] BSA — [BSA](https://subojhan8-rgb.github.io/MedCalc/#/bsa)
- [ ] BMR — Delvis. Vilometabolism som approximation. [BMR · Mifflin–St Jeor](https://subojhan8-rgb.github.io/MedCalc/#/bmr)
- [ ] Burch-Wartofsky Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för metabolt syndrom — Källkontroll, rättighetsbedömning och implementation återstår

## Neurologi

- [ ] NIHSS — Rättighets- och källkontroll återstår
- [ ] ABCD² Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Modified Rankin Scale — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] ICH Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Hunt and Hess — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Modified Fisher Scale — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Canadian CT Head Rule — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] NEXUS — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Canadian C-Spine Rule — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Ottawa SAH Rule — Källkontroll, rättighetsbedömning och implementation återstår
- [x] CHA₂DS₂-VASc vid strokerisk — [CHA₂DS₂-VASc](https://subojhan8-rgb.github.io/MedCalc/#/cha2ds2-vasc)
- [ ] Kriterier för migrän — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för spänningshuvudvärk — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för klusterhuvudvärk — Källkontroll, rättighetsbedömning och implementation återstår

## Infektionsmedicin

- [ ] Centor-kriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [x] McIsaac Score — [McIsaac Score](https://subojhan8-rgb.github.io/MedCalc/#/mcisaac)
- [x] FeverPAIN — [FeverPAIN](https://subojhan8-rgb.github.io/MedCalc/#/feverpain)
- [ ] Duke-ISCVID-kriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för bakteriell meningit — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för toxisk chock — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] MASCC Risk Index — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] CISNE Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] LRINEC Score — Källkontroll, rättighetsbedömning och implementation återstår

## Hematologi och koagulation

- [ ] 4Ts Score för HIT — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] ISTH DIC Score — Källkontroll, rättighetsbedömning och implementation återstår
- [x] Padua Prediction Score — [Padua Prediction Score](https://subojhan8-rgb.github.io/MedCalc/#/padua)
- [ ] Caprini Score — Rättighets- och källkontroll återstår
- [ ] IMPROVE VTE — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] IMPROVE Bleeding Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Retikulocytproduktionsindex — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Mentzer Index — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Transferrinmättnad — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Absolut neutrofilantal — Källkontroll, rättighetsbedömning och implementation återstår

## Psykiatri och beroendemedicin

- [ ] MADRS — Rättighets- och källkontroll återstår
- [ ] MADRS-S — Rättighets- och källkontroll återstår
- [ ] PHQ-9 — Rättighets- och källkontroll återstår
- [ ] GAD-7 — Rättighets- och källkontroll återstår
- [ ] AUDIT — Rättighets- och källkontroll återstår
- [ ] AUDIT-C — Rättighets- och källkontroll återstår
- [ ] DUDIT — Rättighets- och källkontroll återstår
- [ ] CIWA-Ar — Rättighets- och källkontroll återstår
- [ ] COWS — Rättighets- och källkontroll återstår
- [ ] YMRS — Rättighets- och källkontroll återstår
- [ ] PANSS — Rättighets- och källkontroll återstår
- [ ] 4AT — Rättighets- och källkontroll återstår
- [ ] CAM — Rättighets- och källkontroll återstår
- [ ] MMSE — Rättighets- och källkontroll återstår
- [ ] MoCA — Rättighets- och källkontroll återstår
- [ ] DSM- och ICD-baserade diagnostiska översikter — Rättighets- och källkontroll återstår

## Kirurgi och ortopedi

- [ ] Alvarado Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] AIR Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] RIPASA Score — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Ottawa Ankle Rules — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Ottawa Knee Rules — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kocher-kriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Garden-klassifikation — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Gustilo-Anderson — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] ASA-klassifikation — Källkontroll, rättighetsbedömning och implementation återstår
- [x] Revised Cardiac Risk Index — [Revised Cardiac Risk Index](https://subojhan8-rgb.github.io/MedCalc/#/rcri)
- [ ] Parkland-formeln — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Brännskadeyta enligt nioregeln — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för akut appendicit — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för akut pankreatit — Källkontroll, rättighetsbedömning och implementation återstår

## Reumatologi

- [ ] ACR/EULAR-kriterier för reumatoid artrit — Källkontroll, rättighetsbedömning och implementation återstår
- [x] DAS28-CRP — [DAS28-CRP](https://subojhan8-rgb.github.io/MedCalc/#/das28-crp)
- [x] DAS28-SR — [DAS28-SR](https://subojhan8-rgb.github.io/MedCalc/#/das28-sr)
- [ ] SLE-klassifikationskriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] SLEDAI — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Giktklassifikation — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Polymyalgia rheumatica-kriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för jättecellsarterit — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] ASAS-kriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] BASDAI — Rättighets- och källkontroll återstår

## Geriatrik och nutrition

- [ ] Clinical Frailty Scale — Rättighets- och källkontroll återstår
- [ ] MUST — Rättighets- och källkontroll återstår
- [ ] NRS-2002 — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] MNA — Rättighets- och källkontroll återstår
- [ ] Barthel Index — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Katz ADL — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Riskbedömning för refeeding syndrome — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Fallriskbedömning — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Trycksårsrisk — Källkontroll, rättighetsbedömning och implementation återstår

## Gynekologi och obstetrik

- [x] Beräknat förlossningsdatum — [Beräknat förlossningsdatum](https://subojhan8-rgb.github.io/MedCalc/#/bf)
- [x] Graviditetslängd — [Graviditetslängd](https://subojhan8-rgb.github.io/MedCalc/#/graviditetslangd)
- [ ] Bishop Score — Källkontroll, rättighetsbedömning och implementation återstår
- [x] Apgar Score — [Apgar Score](https://subojhan8-rgb.github.io/MedCalc/#/apgar)
- [ ] Preeklampsikriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] HELLP-kriterier — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Kriterier för graviditetsdiabetes — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Pregnancy-Adapted YEARS — Källkontroll, rättighetsbedömning och implementation återstår

## Pediatrik

- [ ] Pediatric Glasgow Coma Scale — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] PEWS — Delvis. Brighton, förbedömda delpoäng. [PEWS · Brighton](https://subojhan8-rgb.github.io/MedCalc/#/pews)
- [ ] PECARN — Källkontroll, rättighetsbedömning och implementation återstår
- [x] Westley Croup Score — [Westley Croup Score](https://subojhan8-rgb.github.io/MedCalc/#/westley)
- [ ] Pediatric Appendicitis Score — Källkontroll, rättighetsbedömning och implementation återstår
- [x] Vätskebehov enligt Holliday-Segar — [Holliday–Segar](https://subojhan8-rgb.github.io/MedCalc/#/holliday-segar)
- [x] Schwartz-formeln — [Schwartz-formeln](https://subojhan8-rgb.github.io/MedCalc/#/schwartz)
- [ ] Tillväxtbedömning — Källkontroll, rättighetsbedömning och implementation återstår
- [ ] Pediatrisk dehydrering — Källkontroll, rättighetsbedömning och implementation återstår
