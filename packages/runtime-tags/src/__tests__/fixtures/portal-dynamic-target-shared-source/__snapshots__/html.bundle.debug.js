// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $mode__closures = new Set();
	const $target__closures = new Set();
	let mode = "a";
	let target = "#a";
	_html(`<div id=a></div><div id=b></div><button id=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	const $portal_target = `#${mode}`;
	const $portal_mask = _portal_attr($portal_target, "data-mode", mode);
	const $portal_class = _portal_class($portal_target, `in-${mode}`);
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#1/portal", $portal_mask || $portal_class, {
		"Portal:2": $portal_target,
		"Portal:1": $portal_mask,
		"Portal:0": $portal_class
	}, 1);
	_portal_body($portal_target, () => {
		const $scope1_id = _scope_id();
		_html(`<span class=tpl-body>${_text_mark($scope1_id, "#text/0", mode)}</span>`);
		_subscribe($mode__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "9:2"), "__tests__/template.marko_1_mode#0:5/subscribe");
	}, $scope0_id, "#portal/2", 1);
	const $portal_target2 = target;
	const $portal_mask2 = _portal_attr($portal_target2, "data-t", target);
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#3/portal", $portal_mask2, {
		"Portal:4": $portal_target2,
		"Portal:3": $portal_mask2
	}, 1);
	_portal_body($portal_target2, () => {
		const $scope2_id = _scope_id();
		_html(`<span class=ident-body>${_text_mark($scope2_id, "#text/0", target)}</span>`);
		_subscribe($target__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "12:2"), "__tests__/template.marko_2_target#0:6/subscribe");
	}, $scope0_id, "#portal/4", 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		mode,
		target,
		"ClosureScopes:mode/8": $mode__closures,
		"ClosureScopes:target/9": $target__closures
	}, "__tests__/template.marko", 0, {
		mode: "1:6",
		target: "2:6"
	});
}, 1);
