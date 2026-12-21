// tags/first.marko
_shells({ b: "b," });
var first_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xc", input.title, !_server_guard($scope0_reason, 0));
	const $return = _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "b0", $scope0_id);
	_scope($scope0_id, { c: input.title });
	return $return;
});

// tags/second.marko
_shells({ c: "c," });
var second_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xc", input.title, !_server_guard($scope0_reason, 0));
	const $return = _bind_resume(() => {
		document.getElementById("out").textContent = "w:" + input.title;
	}, "c0", $scope0_id);
	_scope($scope0_id, { c: input.title });
	return $return;
});

// template.marko
_shells({ a: "a !a1;b1b ;<output id=out></output><!><button class=call>call</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_which__OR__input_title = _unfilled_if($scope0_reason, 0), $fg__input_which = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const $inputwhichFirstSecond_scope = _peek_scope_id();
	let fn = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.which ? first_default : second_default, { title: input.title }, 1, 0, 0, 1, $scope0_reason, 0);
	_var($scope0_id, "b", $inputwhichFirstSecond_scope, "a0");
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a1");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "a2", (($fg__input_which ? " f" : "") + ($fg__input_title ? " g" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 2) && $ui__input_which__OR__input_title && input.which,
		g: _write_if($scope0_reason, 1) && $ui__input_which__OR__input_title && input.title,
		i: fn
	}) || ($fg__input_which && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.which, !_server_guard($scope0_reason, 1)), $fg__input_title && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.title, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xi", fn, !_server_guard($scope0_reason, 0)));
}, 1);
