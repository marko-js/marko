// tags/panel.marko
const $Inner_content__walks = "D l";
const $Inner_content__template = "<i> </i>";
const $template$1 = "<button class=n>+</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/panel.marko_0"]];
_shells({
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko !__tests__/tags/panel.marko_0; b%;<button class=n>+</button><!><!>",
	"__tests__/tags/panel.marko_1*shell": `__tests__/tags/panel.marko_1*shell #childScope/0> __tests__/tags/panel.marko_1_n#0:6/setup;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Inner_content__walks)};${$Inner_content__template}`
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_x = _updates_from($scope0_reason, 1), $wi__input_x = _write_if($scope0_reason, 1), $wg__input_x = _write_guard($scope0_reason, 1), $cg__input_x = _client_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $sg__input_x = _server_guard($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $if_content__c__closures = new Set();
			const c = `${input.x}:`;
			_filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "PatchMarkedWrite:c", c, !$sg__input_x);
			const Inner = { content: _content("__tests__/tags/panel.marko_2*content", ({ k }) => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason(), $wg__k = _write_guard($scope2_reason, 0);
				_html(`<i>${_text_mark($scope2_id, "#text/0", c + k, $wg__input_x || $wg__k, (1 | $uf__input_x) << 1, 0)}</i>`);
				_unfilled_if((1 | $uf__input_x) << 1, 0) && $cg__input_x && _patch_subscribe($scope2_id, "__tests__/tags/panel.marko_2_c#1:1/subscribe");
				_patch_render($scope2_id, "__tests__/tags/panel.marko_2_c#1:1_k#3/setup", _filled_guard($scope0_reason, 1) && "^c", (1 | $uf__input_x) << 1, 0);
				_subscribe(_unfilled_if((1 | $uf__input_x) << 1, 0) && $wi__input_x && $if_content__c__closures, _scope($scope2_id, {
					k: $wi__input_x && k,
					_: ($wi__input_x || _write_if($scope2_reason, 0)) && _scope_with_id($scope1_id)
				}, "__tests__/tags/panel.marko", "5:4", { k: "5:19" }), _client_guard((1 | $uf__input_x) << 1, 0) && "__tests__/tags/panel.marko_2_c#1:1/subscribe", $wg__input_x || $wg__k);
			}, $scope1_id) };
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			Inner.content({ k: n });
			_patch_child_end();
			$cg__input_x && _patch_render($scope1_id, "__tests__/tags/panel.marko_1_input_x#0:5/setup");
			_scope($scope1_id, {
				c,
				_: _scope_with_id($scope0_id),
				"ClosureScopes:c/9": $wi__input_x && $if_content__c__closures,
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/tags/panel.marko", "3:2", { c: "4:10" });
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/panel.marko_1*shell"], $scope0_reason, 0);
	_script($scope0_id, "__tests__/tags/panel.marko_0");
	$fg__input_x && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/panel.marko_1_input_x#0:5/setup", "input_x");
	_patch_let($scope0_id, "__tests__/tags/panel.marko_0_n#6/fill", n);
	_scope($scope0_id, {
		input_x: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.x,
		n
	}, "__tests__/tags/panel.marko", 0, {
		input_x: ["input.x"],
		n: "1:6"
	}) || $fg__input_x && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !$sg__input_x);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=x>x</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)($walks$1)};${((_w0) => `<button class=x>x</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let x = "a";
	_html(`<button class=x>x</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(8 | _updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({
		x,
		show: input.show
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_x#5/fill", x);
	_scope($scope0_id, {
		x,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { x: "1:6" });
}, 1);
