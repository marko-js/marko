// template.marko
_shells({
	a1: "a1",
	a: "a;b%;<output id=out></output><!><!>",
	a4: "a4;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items__OR__input_on = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Show = { content: _content_resume("a1", ({ fn }) => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_patch_write($scope2_id, "xe", fn);
		_html(`<button class=call>call</button>${_el_mark($scope2_id, "a")}<pre></pre>${_el_mark($scope2_id, "b")}`);
		_script($scope2_id, "a2", 1, 1);
		_scope($scope2_id, { e: fn });
	}, $scope0_id) };
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 1);
		$fg__input_items && _patch_write($scope1_id, "xc", item, !_server_guard($scope0_reason, 1));
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.on ? Show : null, { fn: _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + item;
		}, "a0", $scope1_id) }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "wf", Show);
		_patch_render($scope1_id, "a3", ((_filled_guard($scope0_reason, 2) ? " ^e" : "") + ($fg__input_items ? " c" : "")).slice(1), $scope0_reason, 0);
		_scope($scope1_id, {
			c: item,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a4", $scope0_reason, 1);
	$ui__input_items__OR__input_on && _patch_write($scope0_id, "wf", Show, 1);
	$fg__input_on && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a5", "e");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && $ui__input_items__OR__input_on && input.on,
		f: $ui__input_items__OR__input_on && Show
	}) || $fg__input_on && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.on, !_server_guard($scope0_reason, 2));
}, 1);
