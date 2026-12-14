// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let important = true;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><div class=target-box></div>`);
	_portal_style_item(".target-box", "--x", "10px");
	const $portal_mask = _portal_style_item(".target-box", "color", important ? "red !important" : "blue");
	_portal_resume($scope0_id, 0, 1, {
		"Portal:1": ".target-box",
		"Portal:0": $portal_mask
	}, 1, "Portal:1");
	_html(`<button id=toggle>Toggle</button>${_el_mark($scope0_id, "#button/0")}`), _trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { important }, "__tests__/template.marko", 0, { important: "1:6" });
}, 1);
