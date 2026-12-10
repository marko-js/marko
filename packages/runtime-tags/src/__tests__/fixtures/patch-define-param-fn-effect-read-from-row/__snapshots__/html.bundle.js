// template.marko
const $Show_content__walks = " b b";
const $Show_content__template = "<button class=call>call</button><pre></pre>";
_shells({
	a: "a;b%;<output id=out></output><!><!>",
	a4: "a4;b%;<!><!><!>",
	a3: `a3;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Show_content__walks)};${$Show_content__template}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $sg__input_items = _server_guard($scope0_reason, 1), $fg__input_items = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Show = { content: _content("a1", ({ fn }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $fg__fn = _filled_guard($scope2_reason, 0);
		_html(`<button class=call>call</button>${_el_mark($scope2_id, "a")}<pre></pre>${_el_mark($scope2_id, "b")}`);
		_script($scope2_id, "a2", 1, $fg__fn);
		_scope($scope2_id, { e: fn }) || $fg__fn && _patch_write($scope2_id, "xe", fn, !_server_guard($scope2_reason, 0));
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_for_of(input.items, (item) => {
				const $scope3_id = _scope_id();
				_filled_guard($scope0_reason, 1) && _patch_write($scope3_id, "xc", item, !$sg__input_items);
				_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
				const $childScope = _peek_scope_id($scope3_id, "a", 0);
				Show.content({ fn: _bind_resume(() => {
					document.getElementById("out").textContent = "v:" + item;
				}, "a0", $scope3_id) });
				_patch_child_end();
				_scope($scope3_id, {
					c: item,
					a: _existing_scope($childScope)
				});
			}, 0, $scope1_id, "a", 1, 1, 1, 0, 0, "a3", $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a5");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a4"], $scope0_reason, 0);
	$fg__input_items && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a5", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.items }) || $fg__input_items && $ui__input_show && _patch_write($scope0_id, "xe", input.items, !$sg__input_items);
}, 1);
