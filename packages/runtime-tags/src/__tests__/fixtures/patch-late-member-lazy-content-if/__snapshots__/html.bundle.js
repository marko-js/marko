// child.marko
const $template = "<div><!></div>";
const $setup$1 = [[]];
_shells({ a: "a;D%;<div><!></div>" });
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush, "_a");
const $setup = [
	[],
	["b3"],
	["c>", $setup$1]
];
_shells({
	b2: "b2 b1;b%;<!><!><!>",
	b: [$setup, `;${((_w0) => ` b%b/${_w0}&b`)("D%l")};${((_w0) => `<button>t</button><!>${_w0}<!>`)($template)}`]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $open__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	$Child_withLoadAssets({ content: _content("b2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "a", input.label, $wg__input_label)}</span>`);
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "b0");
				_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {}), "b0", $wg__input_label);
				return 0;
			}
		}, $scope1_id, "a", 1, 1, 0, 0, 1);
		_subscribe($open__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "b1");
	}, $scope0_id, 0) });
	_patch_child_end();
	_script($scope0_id, "b3");
	_patch_let($scope0_id, "b5", open);
	_scope($scope0_id, {
		f: input.label,
		g: open,
		h: $wi__input_label && $input_label__closures,
		i: $open__closures,
		c: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "b4", "f");
}, 1);
