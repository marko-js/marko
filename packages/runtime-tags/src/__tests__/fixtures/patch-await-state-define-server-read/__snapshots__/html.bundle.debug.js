// template.marko
const $Row_content__walks = "D%c%l";
const $Row_content__template = "<em><!>:<!></em>";
const $template = "<button class=open>inc</button><!><!>";
const $walks = " b%c";
const $setup = [[["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#4"]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#4": `__tests__/template.marko/shell#4 >#childScope/0>;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks)};${$Row_content__template}`,
	"__tests__/template.marko": [$setup, "; b%;<button class=open>inc</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	let n = 0;
	_html(`<button class=open>inc</button>${_el_mark($scope0_id, "#button/0")}`);
	const Row = { content: _content("__tests__/template.marko/content#1", (r) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__r_v = _write_guard($scope1_reason, 0);
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 0)}:${_text_mark($scope1_id, "#text/1", r.v, $wg__r_v * 2, $scope1_reason, 0)}</em>`);
		$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_label#2");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: $wi__input_label && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#2", $wg__input_label || $wg__r_v);
		$wg__input_label || $wg__r_v || _resume_branch($scope1_id);
	}, $scope0_id) };
	_await($scope0_id, "#text/1", Promise.resolve(n), (x) => {
		const $scope2_id = _scope_id();
		_set_scope_reason(2);
		const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0, 0, $scope0_id);
		Row.content({ v: x });
		_patch_child_end($childScope, $scope0_id);
		_scope($scope2_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "6:2");
	}, 1, 1, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#3", n);
	_scope($scope0_id, {
		n,
		"ClosureScopes:input_label/6": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
