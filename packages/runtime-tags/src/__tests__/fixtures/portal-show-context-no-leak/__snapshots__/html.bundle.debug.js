// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	let dark = true;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body>`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html(`<button id=close>close</button>${_el_mark($scope1_id, "#button/0")}`);
			_script($scope1_id, "__tests__/template.marko_1");
			_scope($scope1_id, {}, "__tests__/template.marko", "6:6");
			return 0;
		}
	}, $scope0_id, "#text/0");
	const $portal_mask = _portal_class_item("body", "dark", dark);
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#1/portal", $portal_mask, { "Portal:0": $portal_mask });
	_trailers("</body></html>");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
