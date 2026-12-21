// tags/keep.marko
_shells({ b: "b !b0; b%;<button>toggle</button><!><!>" });
var keep_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	_write_guard($scope0_reason, 1);
	_write_guard($scope0_reason, 2);
	const $fg__input_items = _filled_guard($scope0_reason, 1), $fg__input_later = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_items && _patch_render($scope0_id, "b2", "e");
	$fg__input_later && _patch_render($scope0_id, "b3", "f");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.items,
		f: input.later,
		g: open
	}) || ($fg__input_items && _patch_write($scope0_id, "xe", input.items, !_server_guard($scope0_reason, 1)), $fg__input_later && _patch_write($scope0_id, "xf", input.later, !_server_guard($scope0_reason, 2)));
});

// tags/plain.marko
_shells({ c: "c,<p>plain</p>" });
var plain_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<p>plain</p>");
});

// template.marko
async function* yields(content) {
	yield content;
}
_shells({
	a2: "a2",
	a0: "a0",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_yielded = _client_guard($scope0_reason, 3), $wg__input_yielded = _write_guard($scope0_reason, 3), $cg__input_later = _client_guard($scope0_reason, 4), $wg__input_later = _write_guard($scope0_reason, 4), $ui__input_keep = _unfilled_if($scope0_reason, 5), $wi__input_keep = _write_if($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_yielded__closures = /* @__PURE__ */ new Set();
	const $input_later__closures = /* @__PURE__ */ new Set();
	const Yielded = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.yielded, $wg__input_yielded, $scope0_reason, 3)}</b>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a1", $cg__input_yielded);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_yielded__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_yielded && "a1", $wg__input_yielded);
		$wg__input_yielded || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xd", input.yielded) && _patch_subscribers($scope0_id, "a5", "d"), { d: input.yielded })]) };
	const Later = { content: _content_resume("a2", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope2_id, "a", input.later, $wg__input_later, $scope0_reason, 4)}</b>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a3", $cg__input_later);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_later__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_later && "a3", $wg__input_later);
		$wg__input_later || _resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xe", input.later) && _patch_subscribers($scope0_id, "a6", "e"), { e: input.later })]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 5) ? 0 : input.keep ? keep_default : plain_default, {
		items: yields(Yielded),
		later: input.keep && resolveAfter(Later, 1)
	}, 1, 0, 0, _write_guard($scope0_reason, 5), $scope0_reason, 5);
	$ui__input_keep && _patch_write($scope0_id, "wg", Yielded, 1);
	$ui__input_keep && _patch_write($scope0_id, "wh", Later, 1);
	_client_guard($scope0_reason, 5) && _patch_render($scope0_id, "a4");
	_scope($scope0_id, {
		d: $wi__input_keep && ($ui__input_keep || _unfilled_if($scope0_reason, 3)) && input.yielded,
		e: $wi__input_keep && ($ui__input_keep || _unfilled_if($scope0_reason, 4)) && input.later,
		g: $ui__input_keep && Yielded,
		h: $ui__input_keep && Later,
		j: _write_if($scope0_reason, 3) && $input_yielded__closures,
		k: _write_if($scope0_reason, 4) && $input_later__closures
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_keep && _patch_write($scope0_id, "xd", input.yielded, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a5", "d"), _filled_guard($scope0_reason, 4) && $ui__input_keep && _patch_write($scope0_id, "xe", input.later, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a6", "e"));
}, 1);
