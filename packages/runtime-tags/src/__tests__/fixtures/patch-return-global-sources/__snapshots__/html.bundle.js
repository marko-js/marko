// name.marko
_shells({ a: "a," });
var name_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = $global().name;
	_fill_global_subscribe("a0", $scope0_id);
	return $return;
});

// value.marko
_shells({ c: "c," });
var value_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	return input.p;
});

// template.marko
_shells({ b: "b !b3;b1b1b1b D%c%c%;<!><!><!><!><button><!>: <!> (<!>)</button>" });
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cr__input_on = _client_renders($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const $inputonName_scope = _peek_scope_id();
	let name = _dynamic_tag($scope0_id, "a", $cr__input_on ? 0 : input.on && name_default, {}, 2, 0, 0, 1, $scope0_reason, 0);
	_var($scope0_id, "b", $inputonName_scope, "b0");
	const $globalvisibleValue_scope = _peek_scope_id();
	let value = _dynamic_tag($scope0_id, "c", $global$1.visible && value_default, { p: $global$1.city }, 9);
	_var($scope0_id, "d", $globalvisibleValue_scope, "b1");
	let n = 0;
	const $inputonValue_scope = _peek_scope_id();
	let count = _dynamic_tag($scope0_id, "e", $cr__input_on ? 0 : input.on && value_default, { p: n }, 16);
	_var($scope0_id, "f", $inputonValue_scope, "b2");
	_html(`<button>${_text_mark($scope0_id, "h", name, 1, (2 | _updates_from($scope0_reason, 0)) << 1, 0)}: ${_text_mark($scope0_id, "i", value, 2, 4, 0)} (${_text_mark($scope0_id, "j", count, 2)})</button>${_el_mark($scope0_id, "g")}`);
	_fill_global_subscribe("b4", $scope0_id);
	_script($scope0_id, "b3");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b6", $fg__input_on && "m");
	_patch_let($scope0_id, "b5", n);
	_scope($scope0_id, {
		m: input.on,
		p: n
	}) || $fg__input_on && _patch_write($scope0_id, "xm", input.on, !_server_guard($scope0_reason, 0));
}, 1);
