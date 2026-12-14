// inner.marko
const $template$1 = "<button class=inner><!>:<!>:<!></button>";
const $walks$1 = " D%c%c%l";
const $setup$1 = [[], ["a0"]];
_shells({ a: "a !a0; D%c%c%;<button class=inner><!>:<!>:<!></button>" });
var inner_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button class=inner>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "c", input.n, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}:${_text_mark($scope0_id, "d", count, 2)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, { i: count });
});

// outer.marko
const $template = /*@__PURE__*/ ((_w0) => `<section><button class=outer> </button><!>${_w0}</section>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D D l%b/${_w0}&l`)($walks$1);
const $Inner_withLoadAssets$1 = withLoadAssets(() => inner_default, "a", flush, "_a");
const $setup = [
	[],
	["b0"],
	["d>", $setup$1]
];
_shells({ b: [$setup, `;${((_w0) => `D D l%b/${_w0}&l`)($walks$1)};${((_w0) => `<section><button class=outer> </button><!>${_w0}</section>`)($template$1)}`] });
var outer_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<section><button class=outer>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(8 | _updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "d", 0);
	$Inner_withLoadAssets$1({
		label: input.label,
		n
	});
	_patch_child_end();
	_html("</section>");
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", n);
	_scope($scope0_id, {
		h: n,
		d: _existing_scope($childScope)
	});
});

// template.marko
const $Outer_withLoadAssets = withLoadAssets(() => outer_default, "b", flush, "_b");
const $Inner_withLoadAssets = withLoadAssets(() => inner_default, "a", flush, "_a");
_shells({
	c: "c;D%b%;<main><!><!></main>",
	c1: [[
		[],
		[],
		["b>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`],
	c2: [[
		[],
		[],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template)}`]
});
var template_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 2), $ui__input_inner__OR__input_outer = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (input.inner) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_label << 1);
			const $childScope = _peek_scope_id($scope1_id, "b", 0);
			$Inner_withLoadAssets({
				label: input.label,
				n: 9
			});
			_patch_child_end();
			$cg__input_label && _patch_render($scope1_id, "c0");
			_scope($scope1_id, {
				_: $wi__input_label && _scope_with_id($scope0_id),
				b: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["c1"], $scope0_reason, 1);
	_if(() => {
		if (input.outer) {
			const $scope2_id = _scope_id();
			_set_scope_reason($uf__input_label << 1);
			const $childScope2 = _peek_scope_id($scope2_id, "b", 1);
			$Outer_withLoadAssets({ label: input.label });
			_patch_child_end();
			$cg__input_label && _patch_render($scope2_id, "c3");
			_scope($scope2_id, {
				_: $wi__input_label && _scope_with_id($scope0_id),
				b: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["c2"], $scope0_reason, 3);
	_html("</main>");
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "c0", "f");
	$fg__input_label && _client_guard($scope0_reason, 3) && _patch_render($scope0_id, "c3", "f");
	_scope($scope0_id, { f: _write_if($scope0_reason, 0) && ($ui__input_inner__OR__input_outer || _unfilled_if($scope0_reason, 2)) && input.label }) || $fg__input_label && $ui__input_inner__OR__input_outer && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 2));
}, 1);
