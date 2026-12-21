// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_content__OR__input_opts = _unfilled_if($scope0_reason, 0), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_opts = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.content, { opts: input.opts }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_content+input_opts#0", (($fg__input_content ? " input_content" : "") + ($fg__input_opts ? " input_opts" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_content: _write_if($scope0_reason, 2) && $ui__input_content__OR__input_opts && input.content,
		input_opts: _write_if($scope0_reason, 1) && $ui__input_content__OR__input_opts && input.opts
	}, "__tests__/tags/wrap.marko", 0, {
		input_content: ["input.content"],
		input_opts: ["input.opts"]
	}) || ($fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1)), $fg__input_opts && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_opts", input.opts, !_server_guard($scope0_reason, 2)));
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
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3;b%;<!><!><!>",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 !__tests__/template.marko/effect#1; D ;<button class=call> </button>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	_html("<output id=out></output>");
	const Shown = { content: _content("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<button class=call>${_text_mark($scope1_id, "#text/1", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		$cg__input_title && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_title#2");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), $cg__input_title && "__tests__/template.marko/subscribe/input_title#2");
	}, $scope0_id, 0) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 1);
	wrap_default({
		opts: { body: Shown },
		content: _content("__tests__/template.marko/content#3", ({ opts }) => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "#text/0", opts.body, {}, 2, 0, 0, _write_guard($scope2_reason, 0));
			_write_if($scope2_reason, 0) && _scope($scope2_id, {}, "__tests__/template.marko", "3:2");
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_scope($scope0_id, {
		input_title: input.title,
		"ClosureScopes:input_title/5": _write_if($scope0_reason, 0) && $input_title__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_title: ["input.title"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
}, 1);
