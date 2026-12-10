// tags/wrap.marko
const $template$1 = "<div></div><!><!>";
const $walks$1 = " b%c";
const $setup$2 = [[], ["c2"]];
_shells({
	c: "c !c2; b%;<div></div><!><!>",
	c1: "c1;b%;<!><!><!>"
});
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 2), $fg__input_content = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html("<div");
	_attrs_content(input, "a", $scope0_id, "div", 1, 0, 0, $scope0_reason, 1);
	_html(`</div>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 10, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "c0");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["c1"], $scope0_reason, 2);
	_script($scope0_id, "c2");
	$fg__input_content && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "c0", "f");
	_scope($scope0_id, { f: _write_if($scope0_reason, 2) && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.content }) || $fg__input_content && $ui__input_show && _patch_write($scope0_id, "xf", input.content, !_server_guard($scope0_reason, 3));
});

// tags/outer.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({
	b1: "b1",
	b: [$setup$1, `;${((_w0) => `/${_w0}&b`)($walks$1)};${((_w0) => `${_w0}<!>`)($template$1)}`]
});
var outer_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_value = _client_guard($scope0_reason, 2), $wg__input_value = _write_guard($scope0_reason, 2), $uf__input_show = _updates_from($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_value__closures = /* @__PURE__ */ new Set();
	_set_scope_reason($uf__input_show << 1 | $uf__input_show << 3 | $uf__input_show << 5 | $uf__input_show << 7);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		show: input.show,
		content: _content_resume("b1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(_text_mark($scope1_id, "a", input.value, $wg__input_value, $scope0_reason, 2));
			$cg__input_value && _patch_render($scope1_id, "b0");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_value__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_value && "b0", $wg__input_value);
			$wg__input_value || _resume_branch($scope1_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.value,
		f: _write_if($scope0_reason, 2) && $input_value__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xe", input.value, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "b2", "e");
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}& b`)($walks)};${((_w0) => `${_w0}<button>inc</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_value = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let x = 1;
	_set_scope_reason(102 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	outer_default({
		value: input.value + x,
		show: input.show
	});
	_patch_child_end();
	_html(`<button>inc</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", $fg__input_value && "e");
	_patch_let($scope0_id, "a2", x);
	_scope($scope0_id, {
		e: input.value,
		g: x,
		a: _existing_scope($childScope)
	}) || $fg__input_value && _patch_write($scope0_id, "xe", input.value, !_server_guard($scope0_reason, 0));
}, 1);
