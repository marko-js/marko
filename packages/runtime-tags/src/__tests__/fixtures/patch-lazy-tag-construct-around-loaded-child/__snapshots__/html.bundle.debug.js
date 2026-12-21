// inner.marko
const $template$2 = "<button class=inner><!>:<!>:<!></button>";
const $walks$2 = " D%c%c%l";
const $setup$2 = [[], ["__tests__/inner.marko/effect#0"]];
_shells({ "__tests__/inner.marko": "__tests__/inner.marko !__tests__/inner.marko/effect#0; D%c%c%;<button class=inner><!>:<!>:<!></button>" });
var inner_default = _template("__tests__/inner.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button class=inner>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "#text/2", input.n, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}:${_text_mark($scope0_id, "#text/3", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/inner.marko/effect#0");
	_patch_let($scope0_id, "__tests__/inner.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/inner.marko", 0, { count: "1:6" });
});

// outer.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<section><button class=outer> </button><!>${_w0}</section>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D D l%b/${_w0}&l`)($walks$2);
const $Inner_withLoadAssets$1 = withLoadAssets(() => inner_default, "__tests__/inner.marko", flush, "ready:__tests__/inner.marko");
const $setup$1 = [
	[],
	["__tests__/outer.marko/effect#0"],
	["#childScope/3>", $setup$2]
];
_shells({ "__tests__/outer.marko": [$setup$1, `;${((_w0) => `D D l%b/${_w0}&l`)($walks$2)};${((_w0) => `<section><button class=outer> </button><!>${_w0}</section>`)($template$2)}`] });
var outer_default = _template("__tests__/outer.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<section><button class=outer>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(8 | _updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/3", 0);
	$Inner_withLoadAssets$1({
		label: input.label,
		n
	});
	_patch_child_end();
	_html("</section>");
	_script($scope0_id, "__tests__/outer.marko/effect#0");
	_patch_let($scope0_id, "__tests__/outer.marko/fill/n#1", n);
	_scope($scope0_id, {
		n,
		"#childScope/3": _existing_scope($childScope)
	}, "__tests__/outer.marko", 0, { n: "3:6" });
});

// template.marko
const $template = "<main><!><!></main>";
const $walks = "D%b%l";
const $Outer_withLoadAssets = withLoadAssets(() => outer_default, "__tests__/outer.marko", flush, "ready:__tests__/outer.marko");
const $Inner_withLoadAssets = withLoadAssets(() => inner_default, "__tests__/inner.marko", flush, "ready:__tests__/inner.marko");
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;D%b%;<main><!><!></main>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/1>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$2)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$2)}`],
	"__tests__/template.marko/shell#2": [[
		[],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 2), $ui__input_inner__OR__input_outer = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (input.inner) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_label << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
			$Inner_withLoadAssets({
				label: input.label,
				n: 9
			});
			_patch_child_end();
			$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#1");
			_scope($scope1_id, {
				_: $wi__input_label && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope)
			}, "__tests__/template.marko", "5:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#0"], $scope0_reason, 1);
	_if(() => {
		if (input.outer) {
			const $scope2_id = _scope_id();
			_set_scope_reason($uf__input_label << 1);
			const $childScope2 = _peek_scope_id($scope2_id, "#childScope/1", 1);
			$Outer_withLoadAssets({ label: input.label });
			_patch_child_end();
			$cg__input_label && _patch_render($scope2_id, "__tests__/template.marko/setup/input_label#3");
			_scope($scope2_id, {
				_: $wi__input_label && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope2)
			}, "__tests__/template.marko", "8:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 3);
	_html("</main>");
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#1", "input_label");
	$fg__input_label && _client_guard($scope0_reason, 3) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#3", "input_label");
	_scope($scope0_id, { input_label: _write_if($scope0_reason, 0) && ($ui__input_inner__OR__input_outer || _unfilled_if($scope0_reason, 2)) && input.label }, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || $fg__input_label && $ui__input_inner__OR__input_outer && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2));
}, 1);
