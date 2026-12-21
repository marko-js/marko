// tags/pick.marko
const $template$1 = "<!><!><p> </p>";
const $walks$1 = "b%bD l";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/pick.marko/content#0": "__tests__/tags/pick.marko/content#0; ; ",
	"__tests__/tags/pick.marko": "__tests__/tags/pick.marko;b%bD ;<!><!><p> </p>"
});
var pick_default = _template("__tests__/tags/pick.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 2), $wg__input_title = _write_guard($scope0_reason, 2), $wg__input_n = _write_guard($scope0_reason, 1), $ui__input_n = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	const Tag = input.n % 2 ? "b" : "i";
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : Tag, {}, 2, _content("__tests__/tags/pick.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(_text_mark($scope1_id, "#text/0", input.title, $wg__input_title * 2, $scope0_reason, 2));
		$cg__input_title && _patch_render($scope1_id, "__tests__/tags/pick.marko/subscribe/input_title#1");
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/pick.marko", "2:4"), $cg__input_title && "__tests__/tags/pick.marko/subscribe/input_title#1", $wg__input_title);
		$wg__input_title || _resume_branch($scope1_id);
	}, $scope0_id, 0), 0, $wg__input_n, $scope0_reason, 1);
	_html(`<p>${_text_mark($scope0_id, "#text/1", Tag.toUpperCase(), $wg__input_n, $scope0_reason, 1)}</p>`);
	_scope($scope0_id, {
		input_title: _write_if($scope0_reason, 1) && ($ui__input_n || _unfilled_if($scope0_reason, 2)) && input.title,
		"ClosureScopes:input_title/7": _write_if($scope0_reason, 2) && $input_title__closures
	}, "__tests__/tags/pick.marko", 0, { input_title: ["input.title"] }) || _filled_guard($scope0_reason, 2) && $ui__input_n && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/tags/pick.marko/subscribers/input_title#2", "input_title");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=inc>inc</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)($walks$1)};${((_w0) => `<button class=inc>inc</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = input.n;
	_html(`<button class=inc>inc</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	pick_default({
		n,
		title: input.title
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, {
		n,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
