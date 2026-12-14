// tags/lazy.marko
_shells({ b: "b,<i>lazy</i>" });
var lazy_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	_html("<i>lazy</i>");
});

// tags/pick.marko
const $template = "<!><!><p> </p>";
const $walks = "b%bD l";
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "b", flush, "_b");
const $setup$1 = [[]];
_shells({
	c0: "c0; ; ",
	c: "c;b%bD ;<!><!><p> </p>"
});
var pick_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_n = _client_guard($scope0_reason, 0), $wg__input_n = _write_guard($scope0_reason, 0), $wi__input_n = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $label__closures = /* @__PURE__ */ new Set();
	const { tag, label } = {
		tag: input.n % 2 ? "b" : $Lazy_withLoadAssets,
		label: "n" + input.n
	};
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : tag, {}, 2, _content_resume("c0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(_text_mark($scope1_id, "a", label.toUpperCase(), $wg__input_n * 2, $scope0_reason, 0));
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "c1", $cg__input_n);
		_subscribe(_unfilled_if($scope0_reason, 0) && $label__closures, _scope($scope1_id, { _: $wi__input_n && _scope_with_id($scope0_id) }), $cg__input_n && "c1", $wg__input_n);
		$wg__input_n || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => $scope0_page ? [{ i: label }] : []), 0, $wg__input_n, $scope0_reason, 0, 0, void 0, 0, 0, "c0");
	_html(`<p>${_text_mark($scope0_id, "b", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
	_scope($scope0_id, { j: $wi__input_n && $label__closures }) || _filled_guard($scope0_reason, 0) && _client_branch_if("c0", $scope0_id) && _patch_write($scope0_id, "xi", label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "c2", "i");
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
	_set_scope_reason(2 | _updates_from($scope0_reason, 1) << 3);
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
