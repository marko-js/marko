// tags/child.marko
_shells({ b: "b; ;<pre></pre>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fn = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<pre></pre>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0", 1, $fg__input_fn);
	_scope($scope0_id, { d: input.fn }) || $fg__input_fn && _patch_write($scope0_id, "xd", input.fn, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a3: "a3;b%;<!><!><!>"
});
function $fn2() {
	return "b";
}
_resume("a1", $fn2);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "xf", item?.x, !_server_guard($scope0_reason, 0));
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 0) ? 0 : item.show ? child_default : null, { fn: item.y > 0 ? _bind_resume(() => "a:" + item.x, "a0", $scope1_id) : $fn2 }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a2");
		_scope($scope1_id, { f: item?.x });
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a3", $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
