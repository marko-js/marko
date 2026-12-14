// template.marko
_shells({ a: "a;0&b b ;<output id=out></output><button class=call>call</button><pre></pre>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title = _unfilled_if($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Make = { content: _content("a1", ({ title }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_filled_guard($scope1_reason, 0) && _patch_write($scope1_id, "xc", title, !_server_guard($scope1_reason, 0));
		const $return = _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + title;
		}, "a0", $scope1_id);
		_scope($scope1_id, { c: title });
		return $return;
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0, $ui__input_title && 1);
	let fn = Make.content({ title: input.title });
	$ui__input_title && _var($scope0_id, "b", $childScope, "a2");
	_patch_child_end();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "c")}<pre></pre>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a3", 1, $fg__input_title);
	_scope($scope0_id, {
		h: fn,
		a: _existing_scope($childScope)
	}) || $fg__input_title && _patch_write($scope0_id, "xh", fn, !_server_guard($scope0_reason, 0));
}, 1);
