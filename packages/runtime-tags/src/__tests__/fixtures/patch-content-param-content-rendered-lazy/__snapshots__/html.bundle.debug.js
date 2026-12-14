// lazy.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/lazy.marko": "__tests__/lazy.marko;b%;<!><!><!>" });
var lazy_default = _template("__tests__/lazy.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_content__OR__input_body = _unfilled_if($scope0_reason, 0), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_body = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.content, { body: input.body }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/lazy.marko_0_input_content#3_input_body#4/setup", (($fg__input_content ? " input_content" : "") + ($fg__input_body ? " input_body" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_content: _write_if($scope0_reason, 2) && $ui__input_content__OR__input_body && input.content,
		input_body: _write_if($scope0_reason, 1) && $ui__input_content__OR__input_body && input.body
	}, "__tests__/lazy.marko", 0, {
		input_content: ["input.content"],
		input_body: ["input.body"]
	}) || ($fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1)), $fg__input_body && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_body", input.body, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)("b%c");
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "__tests__/lazy.marko", flush, "ready:__tests__/lazy.marko");
const $setup = [
	[],
	[],
	["#childScope/1>", $setup$1]
];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content !__tests__/template.marko_1",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b%b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output><!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $uf__input_title = _updates_from($scope0_reason, 0), $ui__input_title = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	_html("<output id=out></output>");
	const Shown = { content: _content_resume("__tests__/template.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<button class=call>${_text_mark($scope1_id, "#text/1", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko_1");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_title#0:4/subscribe", $cg__input_title);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), $cg__input_title && "__tests__/template.marko_1_input_title#0:4/subscribe");
	}, $scope0_id) };
	const Hidden = { content: _content_resume("__tests__/template.marko_2*content", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html("<p>hidden</p>");
	}, $scope0_id) };
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 1);
	$Lazy_withLoadAssets({
		body: input.title === "b" ? Hidden : Shown,
		content: _content_resume("__tests__/template.marko_3*content", ({ body }) => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_dynamic_tag($scope3_id, "#text/0", body, {}, 2, 0, 0, _write_guard($scope3_reason, 0));
			_write_if($scope3_reason, 0) && _scope($scope3_id, {}, "__tests__/template.marko", "11:2");
		}, $scope0_id)
	});
	_patch_child_end();
	$ui__input_title && _patch_write($scope0_id, "PatchWrite:Shown", Shown, 1);
	$ui__input_title && _patch_write($scope0_id, "PatchWrite:Hidden", Hidden, 1);
	$cg__input_title && _patch_render($scope0_id, "__tests__/template.marko_0_input_title#4_Shown#5_Hidden#6/setup");
	_scope($scope0_id, {
		input_title: input.title,
		Shown: $ui__input_title && Shown,
		Hidden: $ui__input_title && Hidden,
		"ClosureScopes:input_title/8": _write_if($scope0_reason, 0) && $input_title__closures,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		Shown: "3:9",
		Hidden: "8:9"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_title#4/subscribers", "input_title");
}, 1);
