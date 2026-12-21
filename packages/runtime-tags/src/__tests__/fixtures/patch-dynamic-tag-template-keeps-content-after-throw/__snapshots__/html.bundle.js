// tags/panel.marko
const $setup = [[[
	"Ta",
	"b4",
	"b2"
]], ["b0"]];
_shells({
	b2: "b2",
	b4: "b4;b%;<!><!><!>",
	b: [$setup, ";b%b b%;<!><!><button>open</button><!><!>"]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_broken = _client_guard($scope0_reason, 0), $wg__input_broken = _write_guard($scope0_reason, 0), $fg__input_kept = _filled_guard($scope0_reason, 1), $wi__input_broken = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_broken__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", input.broken, {}, 2, 0, 0, $wg__input_broken, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b1", $cg__input_broken);
		$wi__input_broken && _subscribe(_unfilled_if($scope0_reason, 0) && $input_broken__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_broken && "b1", $wg__input_broken);
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("failed");
	}, 0, "b2", "b4");
	let open = false;
	_html(`<button>open</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {}, $scope0_id, "c");
	_script($scope0_id, "b0");
	$fg__input_kept && _patch_render($scope0_id, "b5", "g");
	_patch_let($scope0_id, "b3", open);
	_scope($scope0_id, {
		g: input.kept,
		h: open,
		i: $wi__input_broken && _unfilled_if($scope0_reason, 0) && $input_broken__closures
	}) || $fg__input_kept && _patch_write($scope0_id, "xg", input.kept, !_server_guard($scope0_reason, 1));
});

// tags/plain.marko
_shells({ c: "c,<p>none</p>" });
var plain_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<p>none</p>");
});

// template.marko
function fail(message) {
	throw new Error(message);
}
_shells({
	a2: "a2",
	a0: "a0",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_broken = _client_guard($scope0_reason, 3), $wg__input_broken = _write_guard($scope0_reason, 3), $cg__input_kept = _client_guard($scope0_reason, 4), $wg__input_kept = _write_guard($scope0_reason, 4), $ui__input_on = _unfilled_if($scope0_reason, 5), $wi__input_on = _write_if($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_broken__closures = /* @__PURE__ */ new Set();
	const $input_kept__closures = /* @__PURE__ */ new Set();
	const Broken = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<i>${_text_mark($scope1_id, "a", fail(input.broken), $wg__input_broken, $scope0_reason, 3)}</i>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a1", $cg__input_broken);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_broken__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_broken && "a1", $wg__input_broken);
		$wg__input_broken || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xd", input.broken) && _patch_subscribers($scope0_id, "a5", "d"), { d: input.broken })]) };
	const Kept = { content: _content_resume("a2", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope2_id, "a", input.kept, $wg__input_kept, $scope0_reason, 4)}</b>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a3", $cg__input_kept);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_kept__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_kept && "a3", $wg__input_kept);
		$wg__input_kept || _resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xe", input.kept) && _patch_subscribers($scope0_id, "a6", "e"), { e: input.kept })]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 5) ? 0 : input.on ? panel_default : plain_default, {
		broken: Broken,
		kept: Kept
	}, 1, 0, 0, _write_guard($scope0_reason, 5), $scope0_reason, 5);
	$ui__input_on && _patch_write($scope0_id, "wg", Broken, 1);
	$ui__input_on && _patch_write($scope0_id, "wh", Kept, 1);
	_client_guard($scope0_reason, 5) && _patch_render($scope0_id, "a4");
	_scope($scope0_id, {
		d: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.broken,
		e: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 4)) && input.kept,
		g: $ui__input_on && Broken,
		h: $ui__input_on && Kept,
		j: _write_if($scope0_reason, 3) && $input_broken__closures,
		k: _write_if($scope0_reason, 4) && $input_kept__closures
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "xd", input.broken, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a5", "d"), _filled_guard($scope0_reason, 4) && $ui__input_on && _patch_write($scope0_id, "xe", input.kept, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a6", "e"));
}, 1);
