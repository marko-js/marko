// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	let color = "red";
	let cls = "extra";
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	const $portal_mask = _portal_class_item("html", "dark", open) | _portal_style_item("html", "--brand", color) << 1 | _portal_attr("html", "data-mode", open && "on") << 2;
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#4/portal", $portal_mask, { "Portal:0": $portal_mask }, 1);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_portal_class("body", "modal-open");
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#0/portal", 1);
			const $portal_class = _portal_class("body", cls);
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#1/portal", $portal_class, { "Portal:0": $portal_class }, 1);
			_scope($scope1_id, {}, "__tests__/template.marko", "9:8");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}<button class=color>color</button>${_el_mark($scope0_id, "#button/2")}<button class=cls>cls</button>${_el_mark($scope0_id, "#button/3")}</main>`), _trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		open,
		color,
		cls
	}, "__tests__/template.marko", 0, {
		open: "1:6",
		color: "2:6",
		cls: "3:6"
	});
}, 1);
