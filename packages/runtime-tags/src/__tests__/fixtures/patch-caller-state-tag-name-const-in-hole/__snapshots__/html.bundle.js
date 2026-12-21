// tags/pick.marko
const $template = "<!><!><p> </p>";
const $walks = "b%bD l";
const $setup$1 = [[]];
_shells({
	b0: "b0; ; ",
	b: "b;b%bD ;<!><!><p> </p>"
});
var pick_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 2), $wg__input_title = _write_guard($scope0_reason, 2), $wg__input_n = _write_guard($scope0_reason, 1), $ui__input_n = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	const Tag = input.n % 2 ? "b" : "i";
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : Tag, {}, 2, _content("b0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(_text_mark($scope1_id, "a", input.title, $wg__input_title * 2, $scope0_reason, 2));
		$cg__input_title && _patch_render($scope1_id, "b1");
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_title && "b1", $wg__input_title);
		$wg__input_title || _resume_branch($scope1_id);
	}, $scope0_id, 0), 0, $wg__input_n, $scope0_reason, 1);
	_html(`<p>${_text_mark($scope0_id, "b", Tag.toUpperCase(), $wg__input_n, $scope0_reason, 1)}</p>`);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && ($ui__input_n || _unfilled_if($scope0_reason, 2)) && input.title,
		h: _write_if($scope0_reason, 2) && $input_title__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_n && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "b2", "f");
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&`)($walks)};${((_w0) => `<button class=inc>inc</button>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = input.n;
	_html(`<button class=inc>inc</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	pick_default({
		n,
		title: input.title
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a1", n);
	_scope($scope0_id, {
		g: n,
		b: _existing_scope($childScope)
	});
}, 1);
