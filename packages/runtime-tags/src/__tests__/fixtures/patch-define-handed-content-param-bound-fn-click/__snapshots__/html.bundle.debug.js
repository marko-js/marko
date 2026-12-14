// template.marko
const $Wrap_content__walks = "b%c";
const $Wrap_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($Wrap_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Wrap_content__walks);
const $setup = [["#childScope/0>"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content; b ;<button class=call>call</button><pre></pre>",
	"__tests__/template.marko": `__tests__/template.marko #childScope/0>;${((_w0) => `b/${_w0}&b`)($Wrap_content__walks)};${((_w0) => `<output id=out></output>${_w0}<!>`)($Wrap_content__template)}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0), $cg__input_title = _client_guard($scope0_reason, 0), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
	_html("<output id=out></output>");
	const Show = { content: _content("__tests__/template.marko_2*content", ({ fn }) => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_patch_write($scope2_id, "PatchMarkedWrite:fn", fn);
		_html(`<button class=call>call</button>${_el_mark($scope2_id, "#button/0")}<pre></pre>${_el_mark($scope2_id, "#pre/1")}`);
		_script($scope2_id, "__tests__/template.marko_2_fn#4", 1, 1);
		_scope($scope2_id, { fn }, "__tests__/template.marko", "2:2", { fn: "2:16" });
	}, $scope0_id, 0) };
	const Wrap = { content: _content("__tests__/template.marko_1*content", ({ content }) => {
		const $scope1_id = _scope_id(), $ui__input_title = _unfilled_if($scope0_reason, 0);
		const $scope1_reason = _scope_reason(), $fg__content = _filled_guard($scope1_reason, 0);
		_dynamic_tag($scope1_id, "#text/0", content, { fn: _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + input.title;
		}, "__tests__/template.marko_1/fn", $scope1_id) }, 1, 0, 0, $wg__input_title, $uf__input_title << 1, 0, 0, 0, $scope1_reason);
		_unfilled_if($scope0_reason, 0) && $cg__input_title && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_title#0:3/subscribe");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_title#0:3_content#3/setup", ((_filled_guard($scope0_reason, 0) ? " ^input_title" : "") + ($fg__content ? " content" : "")).slice(1), $uf__input_title << 1, 0);
		_subscribe($ui__input_title && $input_title__closures, _scope($scope1_id, {
			content: $wi__input_title && $ui__input_title && content,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "11:2", { content: "11:16" }), $cg__input_title && "__tests__/template.marko_1_input_title#0:3/subscribe", $wg__input_title) || $fg__content && $ui__input_title && _patch_write($scope1_id, "PatchMarkedWrite:content", content, 1);
		$wg__input_title || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 1);
	Wrap.content({ content: Show });
	_patch_child_end();
	_scope($scope0_id, {
		input_title: input.title,
		"ClosureScopes:input_title/5": $wi__input_title && $input_title__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_title: ["input.title"] });
}, 1);
