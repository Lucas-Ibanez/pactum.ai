"""Pactum — modelo de negócio: mercado 2035, unit economics, trajetória 2027–2035 e funil.
US$ constantes de 2026. Premissas sem fonte são HIPÓTESES do case (não validadas com clientes).
Fontes das premissas com dado: ver comentários.
"""
from math import isclose

# =====================================================================
# 1. MERCADO EM 2035
# =====================================================================
# Capacidade instalada de data centers em 2035 (GW)
US_GW = {"baixo": 106, "base": 194, "alto": 230}  # BNEF dez/2025 = 106; BNEF jul/2026 = 194; alto = hipótese
EMEA_GW = 53.1      # BNEF, EMEA Data Center Outlook (2035, caso-base)
BR_GW = 5.0         # hipótese (EPE ~30 TWh em 2036 => ~3,4 GW médios)
US_SHARE_GLOBAL = 0.55  # Synergy: EUA ~54–55% da capacidade hyperscale global (aprox. para escalar EUA -> mundo)

P = {  # premissas por cenário (HIPÓTESES)
    "share_large":    {"baixo": 0.65, "base": 0.75, "alto": 0.85},  # parcela da capacidade em campi >=150 MW
    "avg_mw":         {"baixo": 500,  "base": 400,  "alto": 300},   # porte médio desses campi (MW)
    "agr_per_campus": {"baixo": 1.0,  "base": 1.25, "alto": 1.5},   # acordos materiais por campus (fases/jurisdições)
    "material":       {"baixo": 0.40, "base": 0.60, "alto": 0.80},  # acordos com obrigações de operação monitoráveis
    "monitor":        {"baixo": 0.40, "base": 0.55, "alto": 0.70},  # parcela que contrata acompanhamento independente
    "acv":            {"baixo": 190e3, "base": 239.5e3, "alto": 300e3},  # ACV médio do mercado (mix de pacotes)
}

# Pacotes (ACV anual e implantação) — HIPÓTESE; Essencial = cenário da tese v4 (120k + 60k)
TIERS = {
    "Essencial": dict(acv=120e3, setup=60e3,  obl=3,  mix_sam=0.30, mix_pactum=0.35),
    "Ampliado":  dict(acv=230e3, setup=90e3,  obl=7,  mix_sam=0.45, mix_pactum=0.45),
    "Gigawatt":  dict(acv=400e3, setup=140e3, obl=12, mix_sam=0.25, mix_pactum=0.20),
}
acv_sam = sum(t["acv"] * t["mix_sam"] for t in TIERS.values())
acv_pactum = sum(t["acv"] * t["mix_pactum"] for t in TIERS.values())
setup_pactum = sum(t["setup"] * t["mix_pactum"] for t in TIERS.values())
assert isclose(acv_sam, P["acv"]["base"]), acv_sam

EVENT_FEE = 50e3      # dossiê de continuidade por transação (HIPÓTESE)
EVENT_RATE = 0.07     # fração dos acordos acompanhados com venda/refinanciamento no ano (HIPÓTESE)


def us_campuses(s):
    return US_GW[s] * 1000 * P["share_large"][s] / P["avg_mw"][s]


def sam(s="base", over=None):
    """SAM em nº de acordos e ARR (EUA + EMEA + Brasil)."""
    p = {k: v[s] for k, v in P.items()}
    gw = US_GW[s]
    if over:
        for k, v in over.items():
            if k == "us_gw":
                gw = v
            else:
                p[k] = v
    us = gw * 1000 * p["share_large"] / p["avg_mw"] * p["agr_per_campus"] * p["material"] * p["monitor"]
    emea = EMEA_GW * 1000 * 0.60 / 300 * 1.0 * 0.35 * 0.45   # HIPÓTESE: menos cultura de CBA, mais regulação
    br = BR_GW * 1000 * 0.70 / 300 * 1.0 * 0.50 * 0.50       # HIPÓTESE
    n = us + emea + br
    return dict(us=us, emea=emea, br=br, n=n, arr=n * p["acv"])


print("=" * 72)
print("1) MERCADO 2035")
for s in ("baixo", "base", "alto"):
    print(f"  campi >=150 MW nos EUA ({s}): {us_campuses(s):.0f}")

# TAM: todos os campi grandes do mundo, escopo completo, sem filtros de adoção
us_agr = us_campuses("base") * P["agr_per_campus"]["base"]
tam_agr = us_agr / US_SHARE_GLOBAL
tam_arr = tam_agr * acv_sam
tam_setup = tam_agr * 0.7 / 10 * 90e3        # ~70% do estoque é novo em 10 anos; implantação média 90k
tam_events = 150 * 0.5 * EVENT_FEE           # ~150 transações/ano (Synergy 2015–24) x 50% com acordo
tam_total = tam_arr + tam_setup + tam_events
print(f"  TAM: {tam_agr:.0f} acordos | ARR {tam_arr/1e6:.0f} mi + implantação {tam_setup/1e6:.1f} + eventos {tam_events/1e6:.1f} = {tam_total/1e6:.0f} mi/ano")

S = sam("base")
sam_setup = S["n"] * 0.7 / 9 * 90e3
sam_events = S["n"] * EVENT_RATE * EVENT_FEE
sam_total = S["arr"] + sam_setup + sam_events
print(f"  SAM base: EUA {S['us']:.0f} + EMEA {S['emea']:.0f} + BR {S['br']:.0f} = {S['n']:.0f} acordos | ARR {S['arr']/1e6:.1f} mi | total {sam_total/1e6:.1f} mi/ano")
for s in ("baixo", "alto"):
    x = sam(s)
    print(f"  SAM {s}: {x['n']:.0f} acordos | ARR {x['arr']/1e6:.1f} mi")

SOM_SHARE = 0.40
som_n = S["n"] * SOM_SHARE
som_arr = som_n * acv_pactum
print(f"  SOM 2035 ({SOM_SHARE:.0%} do SAM): {som_n:.0f} acordos x ACV {acv_pactum/1e3:.1f}k = ARR {som_arr/1e6:.1f} mi")
print(f"  ACV médio SAM {acv_sam/1e3:.1f}k | ACV médio Pactum {acv_pactum/1e3:.1f}k | implantação média {setup_pactum/1e3:.0f}k")

# Sensibilidade (tornado) do ARR do SAM: um fator por vez, demais no caso-base
print("\n  Tornado (ARR do SAM, US$ mi) — baixo / alto:")
tornado = []
labels = {
    "us_gw": "Capacidade dos EUA em 2035 (106 / 230 GW)",
    "avg_mw": "Porte médio do campus (500 / 300 MW)",
    "share_large": "Parcela em campi >=150 MW (65% / 85%)",
    "agr_per_campus": "Acordos por campus (1,0 / 1,5)",
    "material": "Acordos com obrigação monitorável (40% / 80%)",
    "monitor": "Contratam acompanhamento independente (40% / 70%)",
    "acv": "ACV médio (US$ 190k / 300k)",
}
for k in labels:
    if k == "us_gw":
        lo, hi = sam(over={"us_gw": US_GW["baixo"]})["arr"], sam(over={"us_gw": US_GW["alto"]})["arr"]
    else:
        lo, hi = sam(over={k: P[k]["baixo"]})["arr"], sam(over={k: P[k]["alto"]})["arr"]
    tornado.append((labels[k], lo / 1e6, hi / 1e6))
tornado.sort(key=lambda r: abs(r[2] - r[1]), reverse=True)
for name, lo, hi in tornado:
    print(f"    {name:52s} {lo:6.1f} / {hi:6.1f}  (amplitude {hi-lo:5.1f})")

# Alavancas de expansão (HIPÓTESES) — não somadas ao SAM
lev_wallet = som_n * (380e3 - acv_pactum)                  # escopo completo do campus
lev_adj_sam = 6700 * 0.40 * 0.30 * 45e3                    # renováveis/armazenamento EUA
lev_adj_som = lev_adj_sam * 0.30
lev_requester = 40 * 120e3                                 # financiadores/compradores assinantes
print(f"\n  Alavancas: escopo completo +{lev_wallet/1e6:.1f} mi | adjacente SAM {lev_adj_sam/1e6:.0f} mi, SOM +{lev_adj_som/1e6:.1f} mi | requisitantes +{lev_requester/1e6:.1f} mi")
print(f"  SOM com alavancas: {(som_arr+lev_wallet+lev_adj_som+lev_requester)/1e6:.1f} mi ARR")

# =====================================================================
# 2. UNIT ECONOMICS
# =====================================================================
RATE = 75  # US$/h custo interno carregado (BLS: cientista ambiental US$ 39,53/h; eng. ambiental US$ 50,08/h; x1,4 + mix jurídico)

COST = {  # por ano-coorte (HIPÓTESES); 2028 calibrado para ~US$ 90k no Essencial (tese v4)
    2028: dict(h_obl=80, h_fixed={"Essencial": 260, "Ampliado": 300, "Gigawatt": 360},
               spec={"Essencial": 12e3, "Ampliado": 25e3, "Gigawatt": 40e3},
               visits={"Essencial": 3, "Ampliado": 4, "Gigawatt": 6}, visit_cost=6e3,
               plat={"Essencial": 15e3, "Ampliado": 20e3, "Gigawatt": 25e3}),
    2031: dict(h_obl=55, h_fixed={"Essencial": 180, "Ampliado": 220, "Gigawatt": 260},
               spec={"Essencial": 10e3, "Ampliado": 20e3, "Gigawatt": 32e3},
               visits={"Essencial": 2, "Ampliado": 3, "Gigawatt": 5}, visit_cost=5.5e3,
               plat={"Essencial": 11e3, "Ampliado": 14e3, "Gigawatt": 18e3}),
    2035: dict(h_obl=35, h_fixed={"Essencial": 120, "Ampliado": 150, "Gigawatt": 180},
               spec={"Essencial": 8e3, "Ampliado": 15e3, "Gigawatt": 25e3},
               visits={"Essencial": 2, "Ampliado": 3, "Gigawatt": 4}, visit_cost=5e3,
               plat={"Essencial": 8e3, "Ampliado": 10e3, "Gigawatt": 14e3}),
}
INSURANCE = 0.04  # seguro de responsabilidade profissional + reserva jurídica, % do ACV (HIPÓTESE)


def cost_to_serve(year, tier):
    c, t = COST[year], TIERS[tier]
    hours = t["obl"] * c["h_obl"] + c["h_fixed"][tier]
    return (hours * RATE + c["spec"][tier] + c["visits"][tier] * c["visit_cost"]
            + c["plat"][tier] + INSURANCE * t["acv"]), hours


print("\n" + "=" * 72)
print("2) CUSTO DE SERVIR E MARGEM BRUTA POR PACOTE")
gm_blend = {}
for y in COST:
    rev = cost = 0
    for tier, t in TIERS.items():
        c, h = cost_to_serve(y, tier)
        print(f"  {y} {tier:9s} ACV {t['acv']/1e3:5.0f}k  horas {h:5.0f}  custo {c/1e3:6.1f}k  margem {1-c/t['acv']:5.1%}")
        rev += t["acv"] * t["mix_pactum"]
        cost += c * t["mix_pactum"]
    gm_blend[y] = 1 - cost / rev
    print(f"  {y} mix Pactum: margem bruta {gm_blend[y]:.1%}")

# Implantação
IMPL_COST = {2028: (450, 15e3, 10e3), 2031: (300, 11e3, 7e3), 2035: (200, 8e3, 5e3)}  # horas, jurídico externo, integrações
print("  Implantação Essencial (fee 60k):", {y: f"{(60e3-(h*RATE+j+i))/1e3:.1f}k margem" for y, (h, j, i) in IMPL_COST.items()})

CHURN = 0.05   # perda anual de contratos (Procore GRR 95%; SaaS enterprise ~5%)
DISC = 0.12    # taxa de desconto
LIFE = 12      # anos (prazo remanescente médio do acordo)


def ltv(gp):
    return sum(gp * (1 - CHURN) ** (t - 1) / (1 + DISC) ** t for t in range(1, LIFE + 1))

# =====================================================================
# 3. TRAJETÓRIA 2027–2035 (caso-base)
# =====================================================================
print("\n" + "=" * 72)
print("3) TRAJETÓRIA")
years = list(range(2027, 2036))
new = {2027: 0, 2028: 3, 2029: 5, 2030: 8, 2031: 10, 2032: 12, 2033: 13, 2034: 14, 2035: 15}
pilots = {2027: 2}  # pilotos pagos com desconto (concierge)
# mix de pacotes da base ativa por ano (Essencial, Ampliado, Gigawatt) — HIPÓTESE
MIX = {2027: (1, 0, 0), 2028: (1, 0, 0), 2029: (.9, .1, 0), 2030: (.8, .17, .03), 2031: (.7, .25, .05),
       2032: (.55, .35, .10), 2033: (.45, .40, .15), 2034: (.40, .43, .17), 2035: (.35, .45, .20)}


def interp_cost(y, tier):
    """custo de servir interpolado entre os anos-âncora 2028, 2031 e 2035"""
    y = max(y, 2028)
    anchors = sorted(COST)
    for a, b in zip(anchors, anchors[1:]):
        if a <= y <= b:
            ca, cb = cost_to_serve(a, tier)[0], cost_to_serve(b, tier)[0]
            return ca + (cb - ca) * (y - a) / (b - a)
    return cost_to_serve(2035, tier)[0]


acv_y, gm_y, setup_y = {}, {}, {}
for y in years:
    m = dict(zip(TIERS, MIX[y]))
    acv_y[y] = sum(TIERS[t]["acv"] * w for t, w in m.items())
    gm_y[y] = 1 - sum(interp_cost(y, t) * w for t, w in m.items()) / acv_y[y]
    setup_y[y] = sum(TIERS[t]["setup"] * w for t, w in m.items())
acv_y[2027] = 0
opex = {  # R&D, S&M, G&A em US$ mi (HIPÓTESES)
    2027: (0.5, 0.25, 0.30), 2028: (1.2, 0.45, 0.60), 2029: (1.8, 0.70, 0.90), 2030: (2.5, 1.40, 1.20),
    2031: (3.0, 2.10, 1.50), 2032: (3.4, 2.50, 1.80), 2033: (3.7, 2.80, 2.00), 2034: (4.0, 3.00, 2.20), 2035: (4.2, 3.20, 2.40),
}
active = 0.0
cum_cash = 0.0
traj = []
for y in years:
    active = active * (1 - CHURN) + new[y]
    arr = active * acv_y[y]
    pilot_rev = pilots.get(y, 0) * 60e3
    setup_rev = new[y] * setup_y[y]
    events = active * EVENT_RATE * EVENT_FEE
    revenue = arr + setup_rev + events + pilot_rev
    gp = arr * gm_y[y] + setup_rev * 0.35 + events * 0.6 + pilot_rev * 0.1
    rd, sm, ga = opex[y]
    ebitda = gp - (rd + sm + ga) * 1e6
    cum_cash += min(ebitda, 0)
    traj.append(dict(ano=y, novos=new[y], ativos=round(active), arr=arr, receita=revenue, mb=gp / revenue if revenue else 0,
                     ebitda=ebitda, caixa_acum=cum_cash))
    print(f"  {y}: novos {new[y]:2d} | ativos {active:5.1f} | ARR {arr/1e6:5.2f} mi | receita {revenue/1e6:5.2f} mi | MB {gp/revenue if revenue else 0:5.1%} | EBITDA {ebitda/1e6:6.2f} mi | queima acumulada {cum_cash/1e6:6.1f} mi")
print(f"  Participação do SAM em 2035: {traj[-1]['ativos']/S['n']:.0%}")

# =====================================================================
# 4. FUNIL 2035 (anual, caso-base)
# =====================================================================
print("\n" + "=" * 72)
print("4) FUNIL 2035")
new_cap_us = (194 - 118) / 5          # GW/ano 2031–35 (BNEF: 118 GW em 2030 -> 194 GW em 2035)
new_campus = new_cap_us * 1000 * 0.75 / 400 + 6 + 1   # EUA + EMEA + BR (HIPÓTESE)
new_agr = new_campus * 1.25
transactions = 20                     # vendas/refinanciamentos de campi grandes com acordo (HIPÓTESE)
retenders = 25                        # mandatos de terceiros que voltam a concorrência no ano (HIPÓTESE)
trig = new_agr + transactions + retenders
qual = new_agr * 0.60 * 0.55 + transactions * 0.5 + retenders
prop = qual * 0.70
win = 15
print(f"  novos campi/ano {new_campus:.0f} -> acordos {new_agr:.0f}")
print(f"  gatilhos {trig:.0f} -> qualificados {qual:.0f} -> propostas {prop:.0f} -> ganhos {win}")
print(f"  conversão gatilho->ganho {win/trig:.0%} | proposta->ganho {win/prop:.0%}")

# =====================================================================
# 5. UNIT ECONOMICS POR COORTE (coerente com a trajetória)
# =====================================================================
print("\n" + "=" * 72)
print("5) UNIT ECONOMICS POR COORTE")
for y in (2028, 2031, 2035):
    acv, gm = acv_y[y], gm_y[y]
    sm = opex[y][1] * 1e6
    cac = sm / new[y]
    gp = acv * gm
    a = min(IMPL_COST, key=lambda k: abs(k - y))
    h, j, i = IMPL_COST[a]
    impl_cost = (h * RATE + j + i) * (setup_y[y] / 60e3)
    impl_margin = setup_y[y] - impl_cost
    payback = (cac - max(impl_margin, 0)) / gp * 12
    L = ltv(gp)
    print(f"  {y}: ACV {acv/1e3:.0f}k | implantação {setup_y[y]/1e3:.0f}k (margem {impl_margin/1e3:.0f}k) | MB {gm:.0%} | lucro bruto/ano {gp/1e3:.0f}k | "
          f"CAC {cac/1e3:.0f}k | payback {payback:.0f} meses | LTV {L/1e3:.0f}k | LTV/CAC {L/cac:.1f}x | S&M/US$ ARR novo {sm/(new[y]*acv):.2f}")
cac_bm = 1.63 * acv_y[2035]
gp35 = acv_y[2035] * gm_y[2035]
print(f"  2035 com eficiência mediana (US$1,63 por US$1 de ARR novo): CAC {cac_bm/1e3:.0f}k | payback {cac_bm/gp35*12:.0f} meses | LTV/CAC {ltv(gp35)/cac_bm:.1f}x")
print("  ACV/GM por ano:", {y: (round(acv_y[y]/1e3), round(gm_y[y]*100)) for y in years})
