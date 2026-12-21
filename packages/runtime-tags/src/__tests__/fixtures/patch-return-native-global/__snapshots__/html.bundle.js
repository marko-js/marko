// named.marko
_shells({ a: "a," });
var named_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	return input.p;
});

// template.marko
_shells({
	b3: "b3,x",
	b: "b;b1b%bD l%;<!><!><!><p> </p><!><!>",
	b5: "b5 !b2;b1b ;<!><!><button class=check>Click</button>"
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_on = _write_guard($scope0_reason, 0), $ui__input_on = _unfilled_if($scope0_reason, 0), $uf__input_on = _updates_from($scope0_reason, 0), $fg__input_show = _filled_guard($scope0_reason, 1), $cg__input_on = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const $inputonNamedNamed_scope = _peek_scope_id();
	let name = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.on ? named_default : named_default, { p: input.on ? "b" : "i" }, 1, 0, 0, 1, $scope0_reason, 0);
	_var($scope0_id, "b", $inputonNamedNamed_scope, "b0");
	_dynamic_tag($scope0_id, "c", name, {}, 10, 0, 0, $wg__input_on, $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "d", name + $global$1.g, 1, (2 | $uf__input_on) << 1, 0)}</p>`);
	_if(() => {
		if (input.on) {
			const $scope1_id = _scope_id();
			const $inputshowbutton_scope = _peek_scope_id();
			let el = _dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.show && "button", {}, 18, _content("b3", () => {
				_scope_id();
				_scope_reason();
				_html("x");
			}, $scope1_id, 1), 0, 1, $scope0_reason, 1, 0, void 0, 0, "b1");
			_var($scope1_id, "b", $inputshowbutton_scope, "b1");
			_html(`<button class=check>Click</button>${_el_mark($scope1_id, "c")}`);
			_script($scope1_id, "b2");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b6");
			_scope($scope1_id, {
				d: el,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "e", 1, $wg__input_on, 1, 0, 0, ["b5"], $scope0_reason, 0);
	_fill_global_subscribe("b4", $scope0_id, $cg__input_on);
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_on) << 1, 0) && _patch_write($scope0_id, "wj", name, 1);
	$fg__input_show && $cg__input_on && _patch_render($scope0_id, "b6", "i");
	_scope($scope0_id, {
		i: _write_if($scope0_reason, 0) && ($ui__input_on || _unfilled_if($scope0_reason, 1)) && input.show,
		j: ($ui__input_on || _unfilled_if()) && name
	}) || $fg__input_show && $ui__input_on && _patch_write($scope0_id, "xi", input.show, !_server_guard($scope0_reason, 1));
}, 1);
