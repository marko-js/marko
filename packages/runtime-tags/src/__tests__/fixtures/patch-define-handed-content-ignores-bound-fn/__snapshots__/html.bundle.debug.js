// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 2));
	_dynamic_tag($scope0_id, "#text/0", input.content, { fn: _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "__tests__/tags/wrap.marko_0/fn", $scope0_id) }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/wrap.marko_0_input_content#3_input_title#4/setup", (($fg__input_content ? " input_content" : "") + ($fg__input_title ? " input_title" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_content: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && input.content,
		input_title: input.title
	}, "__tests__/tags/wrap.marko", 0, {
		input_content: ["input.content"],
		input_title: ["input.title"]
	}) || $fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $uf__input_title = _updates_from($scope0_reason, 2), $ui__input_title = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	_html("<output id=out></output>");
	const Body = { content: _content_resume("__tests__/template.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<pre>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}</pre>`);
		$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:3/subscribe");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), $cg__input_label && "__tests__/template.marko_1_input_label#0:3/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({
		content: Body,
		title: input.title
	});
	_patch_child_end();
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 2) && ($ui__input_title || _unfilled_if($scope0_reason, 1)) && input.label,
		"ClosureScopes:input_label/6": _write_if($scope0_reason, 1) && $input_label__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 1) && $ui__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _client_guard($scope0_reason, 2) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#3/subscribers", "input_label");
}, 1);
