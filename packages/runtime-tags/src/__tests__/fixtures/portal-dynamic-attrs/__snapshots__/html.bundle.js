// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	let color = "red";
	let cls = "extra";
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	const $portal_mask = _portal_class_item("html", "dark", open) | _portal_style_item("html", "--brand", color) << 1 | _portal_attr("html", "data-mode", "on") << 2;
	_portal_resume($scope0_id, "a0", $portal_mask, { "S0": $portal_mask }, 1);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_portal_class("body", "modal-open");
			_portal_resume($scope1_id, "a1", 1);
			const $portal_class = _portal_class("body", cls);
			_portal_resume($scope1_id, "a2", $portal_class, { "S0": $portal_class }, 1);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}<button class=color>color</button>${_el_mark($scope0_id, "c")}<button class=cls>cls</button>${_el_mark($scope0_id, "d")}</main>`), _trailers("</body></html>");
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		f: open,
		g: color,
		h: cls
	});
}, 1);
