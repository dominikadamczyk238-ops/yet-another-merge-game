class ContentElements {
    constructor() {
        this.amount = new Decimal(0);      // Dostępny Wodór (H) do wydania
        this.totalAmount = new Decimal(0); // Całkowity zdobyty Wodór (do bonusu %)

        this.upgrades = {
            headstart: new ElementUpgrade(
                "Atomic Headstart",
                "Start with 18^n Matter (Points) on reset.",
                level => new Decimal(100).mul(Decimal.pow(10, level)), // Kosztuje 100 H na 1. poziomie (skaluje się x10, usuń .mul(...) jeśli ma być zawsze 100 H)
                level => level === 0 ? new Decimal(0) : Decimal.pow(18, level),
                {
                    getEffectDisplay: effectDisplayTemplates.numberStandard("+", " Matter")
                }
            )
        };
    }

    // Wywołuj tę funkcję, gdy gracz zdobywa Wodór (H)
    addHydrogen(amount) {
        let gain = new Decimal(amount);
        this.amount = this.amount.add(gain);
        this.totalAmount = this.totalAmount.add(gain);
    }

    // Procent bonusu: całkowity Wodór / 100
    getBoostPercent() {
        return this.totalAmount.div(100);
    }

    // Mnożnik punktów (np. +50,000% -> 501x)
    getPointMultiplier() {
        return Decimal.add(1, this.getBoostPercent().div(100));
    }
}
