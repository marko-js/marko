// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_item = _write_guard($scope0_reason, 0), $wi__input_item = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_item__closures = new Set();
	let target = "#a";
	_html("<div id=a></div><div id=b></div>");
	const $portal_target = target;
	_portal_body($portal_target, () => {
		const $scope1_id = _scope_id();
		_html(`<span>Content: ${_text_mark($scope1_id, "#text/0", input.item.toString(), $wg__input_item * 2)}</span>`);
		$wi__input_item && _subscribe($input_item__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), "__tests__/template.marko_1_input_item#0:4/subscribe", $wg__input_item);
	}, $scope0_id, "#portal/1", 1);
	_html(`<button>Move</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		target,
		"ClosureScopes:input_item/6": $wi__input_item && $input_item__closures
	}, "__tests__/template.marko", 0, { target: "1:6" });
}, 1);
