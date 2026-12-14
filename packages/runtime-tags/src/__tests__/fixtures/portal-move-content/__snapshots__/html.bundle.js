// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_item = _write_guard($scope0_reason, 0), $wi__input_item = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_item__closures = /* @__PURE__ */ new Set();
	let target = "#a";
	_html("<div id=a></div><div id=b></div>");
	_portal_body(target, () => {
		const $scope1_id = _scope_id();
		_html(`<span>Content: ${_text_mark($scope1_id, "a", input.item.toString(), $wg__input_item * 2)}</span>`);
		$wi__input_item && _subscribe($input_item__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a0", $wg__input_item);
	}, $scope0_id, "b", 1);
	_html(`<button>Move</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		f: target,
		g: $wi__input_item && $input_item__closures
	});
}, 1);
