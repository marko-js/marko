// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	let target = "#a";
	let count = 0;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><div id=a></div><div id=b></div><button class=move>move</button>${_el_mark($scope0_id, "a")}`);
	const $portal_target = target;
	_portal_class($portal_target, "active");
	_portal_attr($portal_target, "data-slot", "yes");
	_portal_resume($scope0_id, 0, 1, { "S0": $portal_target }, 1, "S0");
	_portal_body($portal_target, () => {
		const $scope1_id = _scope_id();
		_html(`<button class=inc>${_text_mark($scope1_id, "b", count)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a0");
		_subscribe($count__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1");
	}, $scope0_id, "c", 1);
	_trailers("</body></html>");
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		d: target,
		e: count,
		f: $count__closures
	});
}, 1);
