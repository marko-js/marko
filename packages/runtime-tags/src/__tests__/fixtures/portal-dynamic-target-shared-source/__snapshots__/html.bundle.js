// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $mode__closures = /* @__PURE__ */ new Set();
	const $target__closures = /* @__PURE__ */ new Set();
	let mode = "a";
	let target = "#a";
	_html(`<div id=a></div><div id=b></div><button id=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	const $portal_target = `#${mode}`;
	const $portal_mask = _portal_attr($portal_target, "data-mode", mode);
	const $portal_class = _portal_class($portal_target, `in-${mode}`);
	_portal_resume($scope0_id, 0, $portal_mask || $portal_class, {
		"S2": $portal_target,
		"S1": $portal_mask,
		"S0": $portal_class
	}, 1, "S2");
	_portal_body($portal_target, () => {
		const $scope1_id = _scope_id();
		_html(`<span class=tpl-body>${_text_mark($scope1_id, "a", mode)}</span>`);
		_subscribe($mode__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a0");
	}, $scope0_id, "c", 1);
	const $portal_target2 = target;
	const $portal_mask2 = _portal_attr($portal_target2, "data-t", target);
	_portal_resume($scope0_id, 0, $portal_mask2, {
		"S4": $portal_target2,
		"S3": $portal_mask2
	}, 1, "S4");
	_portal_body($portal_target2, () => {
		const $scope2_id = _scope_id();
		_html(`<span class=ident-body>${_text_mark($scope2_id, "a", target)}</span>`);
		_subscribe($target__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), "a1");
	}, $scope0_id, "e", 1);
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		f: mode,
		g: target,
		i: $mode__closures,
		j: $target__closures
	});
}, 1);
