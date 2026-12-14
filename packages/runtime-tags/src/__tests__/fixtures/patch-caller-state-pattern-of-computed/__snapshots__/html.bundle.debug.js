// tags/lazy.marko
const $template$2 = "<i>lazy</i>";
const $walks$2 = "b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/lazy.marko": "__tests__/tags/lazy.marko,<i>lazy</i>" });
var lazy_default = _template("__tests__/tags/lazy.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<i>lazy</i>");
});

// tags/pick.marko
const $template$1 = "<!><!><p> </p>";
const $walks$1 = "b%bD l";
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "__tests__/tags/lazy.marko", flush, "ready:__tests__/tags/lazy.marko");
const $setup$1 = [[]];
_shells({
	"__tests__/tags/pick.marko_1*content": "__tests__/tags/pick.marko_1*content; ; ",
	"__tests__/tags/pick.marko": "__tests__/tags/pick.marko;b%bD ;<!><!><p> </p>"
});
var pick_default = _template("__tests__/tags/pick.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_n = _client_guard($scope0_reason, 0), $wg__input_n = _write_guard($scope0_reason, 0), $wi__input_n = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $label__closures = new Set();
	const { tag, label } = {
		tag: input.n % 2 ? "b" : $Lazy_withLoadAssets,
		label: "n" + input.n
	};
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : tag, {}, 2, _content_resume("__tests__/tags/pick.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(_text_mark($scope1_id, "#text/0", label.toUpperCase(), $wg__input_n * 2, $scope0_reason, 0));
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/pick.marko_1_label#0:8/subscribe", $cg__input_n);
		_subscribe(_unfilled_if($scope0_reason, 0) && $label__closures, _scope($scope1_id, { _: $wi__input_n && _scope_with_id($scope0_id) }, "__tests__/tags/pick.marko", "4:4"), $cg__input_n && "__tests__/tags/pick.marko_1_label#0:8/subscribe", $wg__input_n);
		$wg__input_n || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => $scope0_page ? [{ label }] : []), 0, $wg__input_n, $scope0_reason, 0, 0, void 0, 0, 0, "__tests__/tags/pick.marko_1*content");
	_html(`<p>${_text_mark($scope0_id, "#text/1", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
	_scope($scope0_id, { "ClosureScopes:label/9": $wi__input_n && $label__closures }, "__tests__/tags/pick.marko", 0) || _filled_guard($scope0_reason, 0) && _client_branch_if("__tests__/tags/pick.marko_1*content", $scope0_id) && _patch_write($scope0_id, "PatchMarkedWrite:label", label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/pick.marko_0_label#8/subscribers", "label");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=inc>inc</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)($walks$1)};${((_w0) => `<button class=inc>inc</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = input.n;
	_html(`<button class=inc>inc</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	pick_default({
		n,
		title: input.title
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_n#6/fill", n);
	_scope($scope0_id, {
		n,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
