// tags/wrap.marko
const $template$1 = "<section><!></section>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<section><!></section>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 !__tests__/template.marko/effect#2;D bD l ;<div><button class=n>n</button><p class=j> </p><div class=e></div></div>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&`)("D%l")};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({ content: _content("__tests__/template.marko/content#0", () => {
		_scope_reason();
		const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 0);
		let n = 0;
		_html(`<div><button class=n>n</button>${_el_mark($scope1_id, "#button/0")}<p class=j>${_text_mark($scope1_id, "#text/1", input.a + n)}</p><div class=e></div>${_el_mark($scope1_id, "#div/2")}</div>`);
		_script($scope1_id, "__tests__/template.marko/effect/input_a#1", 1, $fg__input_a);
		_script($scope1_id, "__tests__/template.marko/effect#2");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_a#3", $cg__input_a);
		!$cg__input_a && _patch_render($scope1_id, "__tests__/template.marko/setup/input_a+n#5", $fg__input_a && "^input_a");
		_patch_let($scope1_id, "__tests__/template.marko/fill/n#4", n);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_a__closures, _scope($scope1_id, {
			n,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "1:2", { n: "3:6" }), $cg__input_a && "__tests__/template.marko/subscribe/input_a#3");
	}, $scope0_id, 0) });
	_patch_child_end();
	_scope($scope0_id, {
		input_a: input.a,
		"ClosureScopes:input_a/4": _write_if($scope0_reason, 0) && $input_a__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_a: ["input.a"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 0));
}, 1);
