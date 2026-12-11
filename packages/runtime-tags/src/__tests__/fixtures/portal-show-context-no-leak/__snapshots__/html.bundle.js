// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let dark = true;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body>`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<button id=close>close</button>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "a0");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	const $portal_mask = _portal_class_item("body", "dark", dark);
	_portal_resume($scope0_id, "a1", $portal_mask, { "S0": $portal_mask });
	_trailers("</body></html>");
	_scope($scope0_id, {});
}, 1);
