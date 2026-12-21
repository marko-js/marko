// tags/child.marko
_shells({ b: "b !b0;E l ;<main><h1> </h1><button>read</button></main>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1><button>read</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { e: input.title }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({ a: "a;b%;<!><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_on = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.on && child_default, { title: $global$1.title }, 1, 0, 0, $scope0_page || _write_guard($scope0_reason, 0), (2 | $uf__input_on) << 1, 0);
	_fill_global_subscribe("a0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_on) << 1, 0) && _patch_write($scope0_id, "wd", input.on, 1);
	_scope($scope0_id, { d: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.on });
}, 1);
