// child.marko
const $template$1 = "<b> </b>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/child.marko": "__tests__/child.marko;D ;<b> </b>" });
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
	_scope($scope0_id, {}, "__tests__/child.marko", 0);
});

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush$1, "ready:__tests__/child.marko");
const $setup = [[["PatchAwaitBody:#text/1", "__tests__/template.marko_1*content"]]];
_shells({
	"__tests__/template.marko_1*content": [[
		[],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)("D l")};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`],
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	let n = 0;
	let p = resolveAfter("x");
	_dynamic_tag($scope0_id, "#text/0", n ? null : $Child_withLoadAssets, { label: "static" });
	_await($scope0_id, "#text/1", p, (v) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 1);
		$Child_withLoadAssets({ label: input.label });
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", "7:2"), $cg__input_label && "__tests__/template.marko_1_input_label#0:4/subscribe", 0);
		_resume_branch($scope1_id);
	}, 1, 1, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_n#5/fill", n);
	_patch_let($scope0_id, "__tests__/template.marko_0_p#6/fill", p);
	_scope($scope0_id, { "ClosureScopes:input_label/7": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_label__closures }, "__tests__/template.marko", 0);
}, 1);
