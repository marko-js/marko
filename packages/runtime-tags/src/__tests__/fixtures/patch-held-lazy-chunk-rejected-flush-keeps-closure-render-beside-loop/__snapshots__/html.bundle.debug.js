// child.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/child.marko": "__tests__/child.marko;D%;<div><!></div>" });
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/child.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>+</button><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b%b/${_w0}&b`)("D%l");
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/2>", $setup$1]
];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content __tests__/template.marko_1_count#0:6/subscribe;D lD ;<b> </b><i> </i>",
	"__tests__/template.marko": [$setup, `;${((_w0) => ` b%b/${_w0}&b`)("D%l")};${((_w0) => `<button>+</button><!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $count__closures = new Set();
	let count = 0;
	let tick = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/2", 0);
	$Child_withLoadAssets({ content: _content("__tests__/template.marko_1*content", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "#text/0", count)}</b><i>${_text_mark($scope1_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
		$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:5/subscribe");
		_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), $cg__input_label && "__tests__/template.marko_1_input_label#0:5/subscribe"), "__tests__/template.marko_1_count#0:6/subscribe");
	}, $scope0_id, 0) });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_tick#7");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#6/fill", count);
	_patch_let($scope0_id, "__tests__/template.marko_0_tick#7/fill", tick);
	_scope($scope0_id, {
		count,
		tick,
		"ClosureScopes:input_label/8": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_label__closures,
		"ClosureScopes:count/9": $count__closures,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		count: "3:6",
		tick: "4:6"
	});
}, 1);
