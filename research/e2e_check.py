from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = "http://127.0.0.1:5173"
OUT = Path("/home/user/research/screens")
OUT.mkdir(parents=True, exist_ok=True)
issues = []
checks = []

def ok(name, condition=True, detail=""):
    if not condition:
        raise AssertionError(f"{name}: {detail}")
    checks.append(name)
    print(f"PASS {name} {detail}")

def wire(page, label):
    page.on("pageerror", lambda err: issues.append(f"{label} pageerror: {err}"))
    def on_console(msg):
        if msg.type == "error":
            loc = msg.location
            issues.append(f"{label} console: {msg.text} @ {loc.get('url','')}:{loc.get('lineNumber','')}")
    page.on("console", on_console)
    page.on("requestfailed", lambda req: issues.append(f"{label} requestfailed: {req.url} {req.failure}"))
    page.on("response", lambda res: issues.append(f"{label} HTTP {res.status}: {res.url}") if res.status >= 400 else None)

def no_overflow(page, label):
    dims = page.evaluate("({vw:innerWidth, sw:document.documentElement.scrollWidth, bw:document.body.scrollWidth})")
    ok(f"no overflow {label}", dims["sw"] <= dims["vw"] and dims["bw"] <= dims["vw"], str(dims))

def close_dialog(page, selector):
    page.locator(f"{selector} [data-close-dialog]").first.click()
    expect(page.locator(selector)).not_to_be_visible()

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(viewport={"width":1440,"height":1000}, reduced_motion="reduce")
    page = context.new_page()
    wire(page, "desktop")
    page.goto(BASE, wait_until="networkidle")
    expect(page.locator("#service-list .service-row")).to_have_count(6)
    expect(page.locator("#works-scroller .work-card")).to_have_count(15)
    expect(page.locator("#reviews-scroller .review-card")).to_have_count(5)
    no_overflow(page, "1440")

    # Services: expand/collapse, keyboard tabs, details, handoff.
    page.locator("#services-more").click()
    expect(page.locator("#service-list .service-row")).to_have_count(12)
    expect(page.locator("#services-more")).to_have_attribute("aria-expanded", "true")
    page.locator("#services-more").click()
    expect(page.locator("#service-list .service-row")).to_have_count(6)
    ok("services show more and collapse")
    page.locator("#tab-detailing").focus()
    page.keyboard.press("ArrowRight")
    expect(page.locator("#tab-wash")).to_have_attribute("aria-selected", "true")
    expect(page.locator("#service-list .service-row")).to_have_count(6)
    expect(page.locator("#services-more")).to_be_hidden()
    page.keyboard.press("ArrowRight")
    expect(page.locator("#tab-tires")).to_have_attribute("aria-selected", "true")
    expect(page.locator("#service-list .service-row")).to_have_count(4)
    page.keyboard.press("End")
    expect(page.locator("#tab-tires")).to_be_focused()
    page.keyboard.press("Home")
    expect(page.locator("#tab-detailing")).to_have_attribute("aria-selected", "true")
    ok("service category keyboard navigation")

    first_service = page.locator("#service-list .service-row").first
    first_service.click()
    expect(page.locator("#service-dialog")).to_be_visible()
    expect(page.locator("#service-dialog-title")).to_contain_text("Полная оклейка")
    page.keyboard.press("Escape")
    expect(page.locator("#service-dialog")).not_to_be_visible()
    ok("service dialog Escape close")
    first_service.click()
    page.locator("#service-dialog-book").click()
    expect(page.locator("#booking-dialog")).to_be_visible()
    expect(page.locator("#service-dialog")).not_to_be_visible()
    expect(page.locator("#booking-service")).to_be_visible()
    expected_yclients = {
        "pilyugin": "https://n1064246.yclients.com/company/984691/personal/select-services?o=m-1",
        "izhorsky": "https://n1086407.yclients.com/company/1004256/personal/select-services?o=m-1",
        "michurinsky": "https://n1951327.yclients.com/company/1718131/personal/select-services?o=",
    }
    for bid, url in expected_yclients.items():
        page.locator(f'input[name="booking-branch"][value="{bid}"]').check()
        ok(f"booking YClients {bid}", page.locator("#booking-continue").get_attribute("href") == url)
    page.locator("#booking-service-clear").click()
    expect(page.locator("#booking-service")).to_be_hidden()
    close_dialog(page, "#booking-dialog")
    ok("service to booking handoff and clear")

    # Winter package and branch restrictions.
    page.locator('[data-winter-class="large"]').click()
    expect(page.locator("#winter-price")).to_have_text("8 500")
    page.locator("#winter-book").click()
    expect(page.locator("#booking-branches input")).to_have_count(2)
    expect(page.locator("#booking-service-name")).to_contain_text("8 500 ₽")
    expect(page.locator("#booking-branches input[value=izhorsky]")).to_have_count(0)
    close_dialog(page, "#booking-dialog")
    page.locator('[data-winter-class="small"]').click()
    expect(page.locator("#winter-price")).to_have_text("7 500")
    ok("winter class prices and allowed branches")

    # Every estimator result (12 outcomes), back/restart and custom booking.
    expected_results = {
        ("protect",0): "Полная оклейка кузова полиуретановой плёнкой",
        ("protect",1): "Оклейка зон риска полиуретановой плёнкой",
        ("protect",2): "Защитное керамическое покрытие кузова",
        ("shine",0): "Лёгкая эстетическая полировка",
        ("shine",1): "Абразивная восстановительная полировка",
        ("shine",2): "Детейлинг-полировка кузова",
        ("interior",0): "Полная химчистка салона",
        ("interior",1): "Локальная химчистка салона",
        ("interior",2): "Химчистка кожаного салона",
        ("wash",0): "2-фазная евромойка",
        ("wash",1): "Еврокомплекс",
        ("wash",2): "Премиум-комплекс (4-фазный)",
    }
    for (goal, idx), expected in expected_results.items():
        page.locator(".hero [data-estimate]").click()
        page.locator(f'[data-goal="{goal}"]').click()
        expect(page.locator("#estimate-step-label")).to_have_text("2 / 2")
        page.locator(f'[data-option="{idx}"]').click()
        expect(page.locator("#estimate-title")).to_have_text(expected)
        expect(page.locator("#estimate-step-label")).to_have_text("Готово")
        if goal == "interior" and idx == 1:
            page.locator("[data-estimate-book]").click()
            expect(page.locator("#booking-dialog")).to_be_visible()
            expect(page.locator("#booking-service-name")).to_have_text("Локальная химчистка салона")
            close_dialog(page, "#booking-dialog")
        else:
            page.locator("[data-estimate-restart]").click()
            expect(page.locator("#estimate-step-label")).to_have_text("1 / 2")
            close_dialog(page, "#estimate-dialog")
    page.locator(".hero [data-estimate]").click()
    page.locator('[data-goal="shine"]').click()
    page.locator("[data-estimate-back]").click()
    expect(page.locator("#estimate-step-label")).to_have_text("1 / 2")
    close_dialog(page, "#estimate-dialog")
    ok("all 12 estimator outcomes, restart, back, custom booking")

    # Portfolio filters and lightbox keyboard wrap.
    filter_counts = {}
    for filt in ["body", "interior", "studio", "all"]:
        page.locator(f'[data-work-filter="{filt}"]').click()
        count = page.locator("#works-scroller .work-card").count()
        filter_counts[filt] = count
        ok(f"portfolio filter {filt}", count > 0, str(count))
    ok("portfolio category total", sum(filter_counts[k] for k in ["body","interior","studio"]) == filter_counts["all"] == 15, str(filter_counts))
    page.locator("#works-scroller [data-work-index='0']").click()
    expect(page.locator("#lightbox-dialog")).to_be_visible()
    total = filter_counts["all"]
    expect(page.locator("#lightbox-count")).to_have_text(f"1 / {total}")
    page.keyboard.press("ArrowRight")
    expect(page.locator("#lightbox-count")).to_have_text(f"2 / {total}")
    page.keyboard.press("ArrowLeft")
    expect(page.locator("#lightbox-count")).to_have_text(f"1 / {total}")
    page.keyboard.press("ArrowLeft")
    expect(page.locator("#lightbox-count")).to_have_text(f"{total} / {total}")
    page.locator("#lightbox-next").click()
    expect(page.locator("#lightbox-count")).to_have_text(f"1 / {total}")
    page.keyboard.press("Escape")
    expect(page.locator("#lightbox-dialog")).not_to_be_visible()
    ok("lightbox buttons, arrows, wrap, Escape")

    # Carousels.
    for name in ["works", "reviews"]:
        scroller = page.locator(f"#{name}-scroller")
        scroller.scroll_into_view_if_needed()
        before = scroller.evaluate("el => el.scrollLeft")
        page.locator(f"#{name}-next").click()
        page.wait_for_timeout(900)
        after = scroller.evaluate("el => el.scrollLeft")
        ok(f"{name} next arrow", after > before, f"{before}->{after}")
        page.locator(f"#{name}-prev").click()
        page.wait_for_timeout(900)
        back = scroller.evaluate("el => el.scrollLeft")
        ok(f"{name} prev arrow", back < after, f"{after}->{back}")
        scroller.focus()
        page.keyboard.press("ArrowRight")
        page.wait_for_timeout(900)
        ok(f"{name} keyboard scroll", scroller.evaluate("el => el.scrollLeft") > back)

    # Branches, map handoff, route URLs and booking defaults.
    branch_info = {
        "pilyugin": ("55.668971", "37.540614", "ул. Академика Пилюгина, 8А"),
        "izhorsky": ("55.889987", "37.520778", "Ижорский проезд, 15А"),
        "michurinsky": ("55.699217", "37.513069", "Мичуринский просп., 13А, стр. 1"),
    }
    for bid, (lat, lon, address) in branch_info.items():
        page.locator(f"[data-branch-id='{bid}']").click()
        expect(page.locator("#map-address")).to_have_text(address)
        expect(page.locator("#branch-map-image")).to_have_attribute("src", f"/assets/images/map-{bid}.webp")
        route = page.locator("#map-route").get_attribute("href")
        map_href = page.locator("#branch-map-link").get_attribute("href")
        ok(f"route {bid}", f"rtext=~{lat}%2C{lon}" in route and f"{lon}%2C{lat}" in map_href)
        page.locator("#map-book").click()
        expect(page.locator(f'input[name="booking-branch"][value="{bid}"]')).to_be_checked()
        ok(f"map booking {bid}", page.locator("#booking-continue").get_attribute("href") == expected_yclients[bid])
        close_dialog(page, "#booking-dialog")
    page.locator("#contacts").scroll_into_view_if_needed()
    page.wait_for_timeout(250)
    page.screenshot(path=str(OUT / "contacts-final.png"))
    page.locator("#about").scroll_into_view_if_needed()
    page.wait_for_timeout(250)
    page.screenshot(path=str(OUT / "about-final.png"))
    no_overflow(page, "1440 after interactions")

    # Mobile and responsive checks.
    for width, height in [(320,700),(360,740),(390,844),(430,932),(760,900),(768,1024),(1024,800),(1920,1080)]:
        ctx = browser.new_context(viewport={"width":width,"height":height}, reduced_motion="reduce", is_mobile=width<=760, has_touch=width<=760)
        pg = ctx.new_page()
        wire(pg, f"{width}x{height}")
        pg.goto(BASE, wait_until="networkidle")
        no_overflow(pg, f"{width}x{height}")
        if width <= 760:
            stats = pg.locator(".hero-stats").bounding_box()
            dock = pg.locator(".mobile-dock").bounding_box()
            dock_opacity = float(pg.locator(".mobile-dock").evaluate("el => getComputedStyle(el).opacity"))
            if dock_opacity < 0.1:
                ok(f"hero stats fit compact screen {width}x{height}", stats["y"] + stats["height"] <= height + 1, f"stats={stats}")
            else:
                ok(f"hero stats clear dock {width}x{height}", stats["y"] + stats["height"] <= dock["y"] + 1, f"stats={stats} dock={dock}")
            pg.locator("#menu-toggle").click()
            expect(pg.locator("#mobile-menu")).to_be_visible()
            pg.keyboard.press("Escape")
            expect(pg.locator("#mobile-menu")).to_be_hidden()
            pg.locator("#menu-toggle").click()
            pg.locator('#mobile-menu a[href="#services"]').click()
            expect(pg.locator("#mobile-menu")).to_be_hidden()
            pg.wait_for_timeout(250)
            no_overflow(pg, f"{width}x{height} after menu")
        if width == 390:
            pg.evaluate("scrollTo(0,0)")
            pg.screenshot(path=str(OUT / "mobile-hero-final.png"))
            pg.locator("#services").scroll_into_view_if_needed()
            pg.locator("#service-list .service-row").first.click()
            expect(pg.locator("#service-dialog")).to_be_visible()
            box = pg.locator("#service-dialog").bounding_box()
            ok("mobile service dialog bounds", box["x"] >= -1 and box["x"] + box["width"] <= width + 1 and box["height"] <= height)
            pg.screenshot(path=str(OUT / "mobile-service-dialog.png"))
            close_dialog(pg, "#service-dialog")
            pg.locator(".section-head [data-estimate]").click()
            pg.locator('[data-goal="protect"]').click()
            pg.locator('[data-option="0"]').click()
            pg.screenshot(path=str(OUT / "mobile-estimate-result.png"))
            pg.locator("[data-estimate-book]").click()
            pg.screenshot(path=str(OUT / "mobile-booking-final.png"))
            close_dialog(pg, "#booking-dialog")
            pg.locator("#works").scroll_into_view_if_needed()
            pg.locator("#works-scroller [data-work-index='0']").click()
            pg.screenshot(path=str(OUT / "mobile-lightbox.png"))
            close_dialog(pg, "#lightbox-dialog")
            pg.locator("#contacts").scroll_into_view_if_needed()
            pg.wait_for_timeout(200)
            pg.screenshot(path=str(OUT / "mobile-contacts.png"))
        ctx.close()

    browser.close()

print(f"\n{len(checks)} checks passed")
if issues:
    print("ISSUES:")
    for issue in issues:
        print(issue)
    raise SystemExit(2)
print("No console errors, page errors, failed requests, or HTTP >=400 responses.")
