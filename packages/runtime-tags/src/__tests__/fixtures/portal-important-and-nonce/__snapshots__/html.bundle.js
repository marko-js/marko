// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let important = true;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><div class=target-box></div>`);
	_portal_style_item(".target-box", "--x", "10px");
	const $portal_mask = _portal_style_item(".target-box", "color", "red !important");
	_portal_resume($scope0_id, 0, 1, {
		"S1": ".target-box",
		"S0": $portal_mask
	}, 1, "S1");
	_html(`<button id=toggle>Toggle</button>${_el_mark($scope0_id, "a")}`), _trailers("</body></html>");
	_script($scope0_id, "a0");
	_scope($scope0_id, { c: important });
}, 1);
